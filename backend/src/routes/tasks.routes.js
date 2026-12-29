import { Router } from 'express'
import {
  createTask,
  deleteTask,
  findTaskById,
  listTasks,
  updateTask,
} from '../data/store.js'
import { authenticate, canModifyTask } from '../middleware/auth.js'
import { ApiError } from '../utils/errors.js'
import {
  VALID_PRIORITIES,
  VALID_SORT_FIELDS,
  VALID_SORT_ORDERS,
  VALID_STATUSES,
  validateCreateTask,
  validateUpdateTask,
} from '../utils/validation.js'

const router = Router()

const PRIORITY_RANK = { low: 1, medium: 2, high: 3 }
const STATUS_RANK = { pending: 1, 'in-progress': 2, completed: 3 }

function parsePositiveInt(rawValue, fallback, name, max = Number.POSITIVE_INFINITY) {
  if (rawValue === undefined) {
    return { value: fallback, error: null }
  }
  const str = String(rawValue)
  if (!/^\d+$/.test(str)) {
    return { value: null, error: `${name} must be a positive integer.` }
  }
  const parsed = Number.parseInt(str, 10)
  if (parsed < 1 || parsed > max) {
    return {
      value: null,
      error:
        max === Number.POSITIVE_INFINITY
          ? `${name} must be at least 1.`
          : `${name} must be between 1 and ${max}.`,
    }
  }
  return { value: parsed, error: null }
}

function compareTasks(a, b, sortBy, order) {
  let result = 0
  if (sortBy === 'priority') {
    result = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  } else if (sortBy === 'status') {
    result = STATUS_RANK[a.status] - STATUS_RANK[b.status]
  } else if (sortBy === 'title') {
    result = a.title.localeCompare(b.title)
  } else {
    result = new Date(a[sortBy]).getTime() - new Date(b[sortBy]).getTime()
  }
  return order === 'desc' ? -result : result
}

// GET /tasks - Public read with optional filtering, search, sorting, and pagination
router.get('/', (req, res, next) => {
  const { status, priority, search, sortBy = 'createdAt', order = 'desc' } = req.query
  const validationErrors = []

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    validationErrors.push(`status must be one of: ${VALID_STATUSES.join(', ')}.`)
  }
  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    validationErrors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}.`)
  }
  if (!VALID_SORT_FIELDS.includes(sortBy)) {
    validationErrors.push(`sortBy must be one of: ${VALID_SORT_FIELDS.join(', ')}.`)
  }
  if (!VALID_SORT_ORDERS.includes(order)) {
    validationErrors.push(`order must be one of: ${VALID_SORT_ORDERS.join(', ')}.`)
  }

  const pageParsed = parsePositiveInt(req.query.page, 1, 'page')
  const limitParsed = parsePositiveInt(req.query.limit, 10, 'limit', 100)
  if (pageParsed.error) validationErrors.push(pageParsed.error)
  if (limitParsed.error) validationErrors.push(limitParsed.error)

  if (validationErrors.length > 0) {
    return next(new ApiError(400, 'Invalid query parameters.', validationErrors))
  }

  let items = listTasks()

  if (status) {
    items = items.filter((task) => task.status === status)
  }
  if (priority) {
    items = items.filter((task) => task.priority === priority)
  }
  if (typeof search === 'string' && search.trim()) {
    const query = search.trim().toLowerCase()
    items = items.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query),
    )
  }

  items.sort((a, b) => compareTasks(a, b, sortBy, order))

  const page = pageParsed.value
  const limit = limitParsed.value
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const startIndex = (page - 1) * limit
  const data = items.slice(startIndex, startIndex + limit)

  return res.status(200).json({
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
    sort: { sortBy, order },
  })
})

// GET /tasks/:id - Public read
router.get('/:id', (req, res, next) => {
  const task = findTaskById(req.params.id)
  if (!task) {
    return next(new ApiError(404, `Task not found with id: ${req.params.id}`))
  }
  return res.status(200).json({ data: task })
})

// POST /tasks - Protected (authenticated users)
router.post('/', authenticate, (req, res, next) => {
  const { errors, data } = validateCreateTask(req.body)
  if (errors.length > 0) {
    return next(new ApiError(400, 'Validation failed.', errors))
  }

  const task = createTask({
    ...data,
    ownerId: req.user.id,
  })
  return res.status(201).json({ data: task })
})

// PUT /tasks/:id - Protected (task owner or admin)
router.put('/:id', authenticate, (req, res, next) => {
  const existing = findTaskById(req.params.id)
  if (!existing) {
    return next(new ApiError(404, `Task not found with id: ${req.params.id}`))
  }
  if (!canModifyTask(req.user, existing)) {
    return next(
      new ApiError(403, 'You can only update tasks that you own unless you are an admin.'),
    )
  }

  const { errors, data } = validateUpdateTask(req.body)
  if (errors.length > 0) {
    return next(new ApiError(400, 'Validation failed.', errors))
  }

  const updated = updateTask(req.params.id, data)
  return res.status(200).json({ data: updated })
})

// DELETE /tasks/:id - Protected (task owner or admin)
router.delete('/:id', authenticate, (req, res, next) => {
  const existing = findTaskById(req.params.id)
  if (!existing) {
    return next(new ApiError(404, `Task not found with id: ${req.params.id}`))
  }
  if (!canModifyTask(req.user, existing)) {
    return next(
      new ApiError(403, 'You can only delete tasks that you own unless you are an admin.'),
    )
  }

  const deleted = deleteTask(req.params.id)
  return res.status(200).json({
    message: 'Task deleted successfully.',
    data: deleted,
  })
})

export default router
