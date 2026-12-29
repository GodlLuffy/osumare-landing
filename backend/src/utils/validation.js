export const VALID_STATUSES = ['pending', 'in-progress', 'completed']
export const VALID_PRIORITIES = ['low', 'medium', 'high']
export const VALID_SORT_FIELDS = ['createdAt', 'updatedAt', 'title', 'status', 'priority']
export const VALID_SORT_ORDERS = ['asc', 'desc']

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function validateCreateTask(body) {
  if (!isPlainObject(body)) {
    return { errors: ['Request body must be a JSON object.'], data: null }
  }

  const errors = []
  const title = typeof body.title === 'string' ? body.title.trim() : ''
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  const status = body.status === undefined ? 'pending' : body.status
  const priority = body.priority === undefined ? 'medium' : body.priority

  if (!title) {
    errors.push('title is required and must be a non-empty string.')
  } else if (title.length > 120) {
    errors.push('title must be at most 120 characters.')
  }

  if (!description) {
    errors.push('description is required and must be a non-empty string.')
  } else if (description.length > 1000) {
    errors.push('description must be at most 1000 characters.')
  }

  if (!VALID_STATUSES.includes(status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}.`)
  }

  if (!VALID_PRIORITIES.includes(priority)) {
    errors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}.`)
  }

  if (errors.length > 0) {
    return { errors, data: null }
  }

  return {
    errors: [],
    data: { title, description, status, priority },
  }
}

export function validateUpdateTask(body) {
  if (!isPlainObject(body)) {
    return { errors: ['Request body must be a JSON object.'], data: null }
  }

  const errors = []
  const updates = {}

  if ('title' in body) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('title must be a non-empty string.')
    } else if (body.title.trim().length > 120) {
      errors.push('title must be at most 120 characters.')
    } else {
      updates.title = body.title.trim()
    }
  }

  if ('description' in body) {
    if (typeof body.description !== 'string' || !body.description.trim()) {
      errors.push('description must be a non-empty string.')
    } else if (body.description.trim().length > 1000) {
      errors.push('description must be at most 1000 characters.')
    } else {
      updates.description = body.description.trim()
    }
  }

  if ('status' in body) {
    if (!VALID_STATUSES.includes(body.status)) {
      errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}.`)
    } else {
      updates.status = body.status
    }
  }

  if ('priority' in body) {
    if (!VALID_PRIORITIES.includes(body.priority)) {
      errors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}.`)
    } else {
      updates.priority = body.priority
    }
  }

  if (Object.keys(updates).length === 0 && errors.length === 0) {
    errors.push('Provide at least one updatable field: title, description, status, priority.')
  }

  if (errors.length > 0) {
    return { errors, data: null }
  }

  return { errors: [], data: updates }
}

export function validateRegister(body) {
  if (!isPlainObject(body)) {
    return { errors: ['Request body must be a JSON object.'], data: null }
  }

  const errors = []
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''

  if (!name || name.length < 2) {
    errors.push('name is required and must be at least 2 characters.')
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.push('email is required and must be a valid email address.')
  }
  if (!password || password.length < 8) {
    errors.push('password is required and must be at least 8 characters.')
  }

  if (errors.length > 0) {
    return { errors, data: null }
  }

  return { errors: [], data: { name, email, password } }
}

export function validateLogin(body) {
  if (!isPlainObject(body)) {
    return { errors: ['Request body must be a JSON object.'], data: null }
  }

  const errors = []
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.push('A valid email is required.')
  }
  if (!password) {
    errors.push('password is required.')
  }

  if (errors.length > 0) {
    return { errors, data: null }
  }

  return { errors: [], data: { email, password } }
}
