import crypto from 'node:crypto'
import { hashPassword } from '../utils/security.js'

const users = new Map()
const usersByEmail = new Map()
const tasks = new Map()

function createSeedUser({ id, name, email, password, role }) {
  const user = {
    id,
    name,
    email: email.toLowerCase(),
    passwordHash: hashPassword(password),
    role,
    createdAt: new Date('2026-12-20T09:00:00.000Z').toISOString(),
  }
  users.set(user.id, user)
  usersByEmail.set(user.email, user)
  return user
}

function seedInitialData() {
  const admin = createSeedUser({
    id: 'user-admin',
    name: 'Admin User',
    email: 'admin@osumare.local',
    password: process.env.SEED_ADMIN_PASSWORD || 'Admin@123',
    role: 'admin',
  })

  const member = createSeedUser({
    id: 'user-demo',
    name: 'Demo Member',
    email: 'user@osumare.local',
    password: process.env.SEED_USER_PASSWORD || 'User@123',
    role: 'user',
  })

  const seedTasks = [
    {
      id: 'task-101',
      title: 'Audit landing page hero assets',
      description: 'Verify hero WebP compression, dimensions, and skyline contrast across viewports.',
      status: 'completed',
      priority: 'high',
      ownerId: admin.id,
      createdAt: '2026-12-21T08:30:00.000Z',
      updatedAt: '2026-12-21T12:15:00.000Z',
    },
    {
      id: 'task-102',
      title: 'Review mobile navigation spacing',
      description: 'Ensure header logo and Contact button align cleanly at 390px and 768px widths.',
      status: 'completed',
      priority: 'medium',
      ownerId: member.id,
      createdAt: '2026-12-22T09:10:00.000Z',
      updatedAt: '2026-12-22T11:40:00.000Z',
    },
    {
      id: 'task-103',
      title: 'Draft REST API documentation',
      description: 'Document every endpoint, request body schema, status code, and curl example.',
      status: 'in-progress',
      priority: 'high',
      ownerId: member.id,
      createdAt: '2026-12-23T10:00:00.000Z',
      updatedAt: '2026-12-23T14:20:00.000Z',
    },
    {
      id: 'task-104',
      title: 'Add pagination support to task listing',
      description: 'Implement page and limit query parameters with total count metadata.',
      status: 'pending',
      priority: 'medium',
      ownerId: admin.id,
      createdAt: '2026-12-24T07:45:00.000Z',
      updatedAt: '2026-12-24T07:45:00.000Z',
    },
    {
      id: 'task-105',
      title: 'Run cross-browser smoke checks',
      description: 'Validate layout and keyboard accessibility in Chrome, Firefox, Edge, and Safari.',
      status: 'pending',
      priority: 'low',
      ownerId: member.id,
      createdAt: '2026-12-25T15:00:00.000Z',
      updatedAt: '2026-12-25T15:00:00.000Z',
    },
  ]

  for (const task of seedTasks) {
    tasks.set(task.id, task)
  }
}

export function resetStore() {
  users.clear()
  usersByEmail.clear()
  tasks.clear()
  seedInitialData()
}

export function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  }
}

export function findUserByEmail(email) {
  return usersByEmail.get(email.toLowerCase()) || null
}

export function findUserById(id) {
  return users.get(id) || null
}

export function createUser({ name, email, password, role = 'user' }) {
  const normalizedEmail = email.toLowerCase()
  const user = {
    id: `user-${crypto.randomUUID()}`,
    name,
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    role,
    createdAt: new Date().toISOString(),
  }
  users.set(user.id, user)
  usersByEmail.set(normalizedEmail, user)
  return user
}

export function listTasks() {
  return Array.from(tasks.values())
}

export function findTaskById(id) {
  return tasks.get(id) || null
}

export function createTask({ title, description, status, priority, ownerId }) {
  const now = new Date().toISOString()
  const task = {
    id: `task-${crypto.randomUUID()}`,
    title,
    description,
    status,
    priority,
    ownerId,
    createdAt: now,
    updatedAt: now,
  }
  tasks.set(task.id, task)
  return task
}

export function updateTask(id, updates) {
  const existing = tasks.get(id)
  if (!existing) {
    return null
  }
  const updated = {
    ...existing,
    ...updates,
    id: existing.id,
    ownerId: existing.ownerId,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  }
  tasks.set(id, updated)
  return updated
}

export function deleteTask(id) {
  const existing = tasks.get(id)
  if (!existing) {
    return null
  }
  tasks.delete(id)
  return existing
}

seedInitialData()
