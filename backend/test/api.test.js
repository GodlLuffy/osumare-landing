import { after, before, beforeEach, describe, it } from 'node:test'
import assert from 'node:assert/strict'
import app from '../src/app.js'
import { resetStore } from '../src/data/store.js'

let server
let baseUrl

async function request(path, { method = 'GET', token, body, rawBody } = {}) {
  const headers = {}
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  if (body !== undefined || rawBody !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: rawBody !== undefined ? rawBody : body !== undefined ? JSON.stringify(body) : undefined,
  })
  const text = await response.text()
  const json = text ? JSON.parse(text) : null
  return { status: response.status, json }
}

async function loginAs(email, password) {
  const res = await request('/auth/login', {
    method: 'POST',
    body: { email, password },
  })
  assert.equal(res.status, 200)
  return res.json.token
}

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve)
  })
  const addr = server.address()
  baseUrl = `http://127.0.0.1:${addr.port}`
})

after(async () => {
  await new Promise((resolve) => server.close(resolve))
})

beforeEach(() => {
  resetStore()
})

describe('Health and error handling', () => {
  it('returns 200 on GET /health', async () => {
    const res = await request('/health')
    assert.equal(res.status, 200)
    assert.equal(res.json.status, 'ok')
  })

  it('returns 404 on unknown routes', async () => {
    const res = await request('/does-not-exist')
    assert.equal(res.status, 404)
    assert.match(res.json.error, /Route not found/)
  })

  it('returns 400 on malformed JSON', async () => {
    const token = await loginAs('user@osumare.local', 'User@123')
    const res = await request('/tasks', {
      method: 'POST',
      token,
      rawBody: '{ bad json',
    })
    assert.equal(res.status, 400)
    assert.match(res.json.error, /Invalid JSON/)
  })
})

describe('Authentication endpoints', () => {
  it('registers a new user, rejects duplicates, and returns /auth/me', async () => {
    const reg = await request('/auth/register', {
      method: 'POST',
      body: {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        password: 'Password@123',
      },
    })
    assert.equal(reg.status, 201)
    assert.equal(reg.json.user.role, 'user')
    assert.ok(reg.json.token)

    const dup = await request('/auth/register', {
      method: 'POST',
      body: {
        name: 'Priya Duplicate',
        email: 'priya@example.com',
        password: 'Password@123',
      },
    })
    assert.equal(dup.status, 409)

    const me = await request('/auth/me', { token: reg.json.token })
    assert.equal(me.status, 200)
    assert.equal(me.json.user.email, 'priya@example.com')
  })

  it('rejects invalid credentials and missing tokens', async () => {
    const badLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'user@osumare.local', password: 'wrong' },
    })
    assert.equal(badLogin.status, 401)

    const noToken = await request('/auth/me')
    assert.equal(noToken.status, 401)

    const fakeToken = await request('/auth/me', { token: 'invalid.token.value' })
    assert.equal(fakeToken.status, 401)
  })
})

describe('Tasks CRUD, filtering, sorting, pagination, and authorization', () => {
  it('lists seeded tasks with pagination metadata', async () => {
    const res = await request('/tasks?page=1&limit=2&sortBy=createdAt&order=asc')
    assert.equal(res.status, 200)
    assert.equal(res.json.data.length, 2)
    assert.equal(res.json.pagination.total, 5)
    assert.equal(res.json.pagination.totalPages, 3)
    assert.equal(res.json.pagination.hasNextPage, true)
    assert.equal(res.json.pagination.hasPrevPage, false)
    assert.equal(res.json.data[0].id, 'task-101')
  })

  it('filters by status, priority, and search query', async () => {
    const byStatus = await request('/tasks?status=completed')
    assert.equal(byStatus.status, 200)
    assert.equal(byStatus.json.pagination.total, 2)
    assert.ok(byStatus.json.data.every((t) => t.status === 'completed'))

    const byPriority = await request('/tasks?priority=high&sortBy=title&order=asc')
    assert.equal(byPriority.status, 200)
    assert.equal(byPriority.json.pagination.total, 2)
    assert.equal(byPriority.json.data[0].title, 'Audit landing page hero assets')

    const bySearch = await request('/tasks?search=pagination')
    assert.equal(bySearch.status, 200)
    assert.equal(bySearch.json.pagination.total, 1)
    assert.equal(bySearch.json.data[0].id, 'task-104')
  })

  it('validates bad query parameters', async () => {
    const res = await request('/tasks?status=unknown&limit=500&page=0')
    assert.equal(res.status, 400)
    assert.ok(res.json.details.length >= 3)
  })

  it('fetches single task and returns 404 when missing', async () => {
    const found = await request('/tasks/task-101')
    assert.equal(found.status, 200)
    assert.equal(found.json.data.id, 'task-101')

    const missing = await request('/tasks/task-999')
    assert.equal(missing.status, 404)
  })

  it('requires authentication and validates POST /tasks', async () => {
    const unauth = await request('/tasks', {
      method: 'POST',
      body: { title: 'Test', description: 'Needs token' },
    })
    assert.equal(unauth.status, 401)

    const token = await loginAs('user@osumare.local', 'User@123')
    const invalid = await request('/tasks', {
      method: 'POST',
      token,
      body: { title: '  ' },
    })
    assert.equal(invalid.status, 400)
    assert.ok(invalid.json.details.length >= 2)
  })

  it('enforces ownership and admin authorization on PUT and DELETE', async () => {
    const userToken = await loginAs('user@osumare.local', 'User@123')
    const adminToken = await loginAs('admin@osumare.local', 'Admin@123')

    // User creates their own task
    const created = await request('/tasks', {
      method: 'POST',
      token: userToken,
      body: {
        title: 'Write smoke tests',
        description: 'Cover auth, CRUD, and error status codes.',
        priority: 'high',
      },
    })
    assert.equal(created.status, 201)
    const createdId = created.json.data.id
    assert.equal(created.json.data.ownerId, 'user-demo')

    // User cannot update or delete admin's task (task-101)
    const forbiddenUpdate = await request('/tasks/task-101', {
      method: 'PUT',
      token: userToken,
      body: { status: 'pending' },
    })
    assert.equal(forbiddenUpdate.status, 403)

    const forbiddenDelete = await request('/tasks/task-101', {
      method: 'DELETE',
      token: userToken,
    })
    assert.equal(forbiddenDelete.status, 403)

    // User can update their own task
    const ownUpdate = await request(`/tasks/${createdId}`, {
      method: 'PUT',
      token: userToken,
      body: { status: 'in-progress' },
    })
    assert.equal(ownUpdate.status, 200)
    assert.equal(ownUpdate.json.data.status, 'in-progress')

    // Admin can delete any task (including user-created)
    const adminDelete = await request(`/tasks/${createdId}`, {
      method: 'DELETE',
      token: adminToken,
    })
    assert.equal(adminDelete.status, 200)

    const confirmGone = await request(`/tasks/${createdId}`)
    assert.equal(confirmGone.status, 404)
  })
})
