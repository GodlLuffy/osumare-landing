import { findUserById, sanitizeUser } from '../data/store.js'
import { ApiError } from '../utils/errors.js'
import { verifyToken } from '../utils/security.js'

export function authenticate(req, _res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Authentication required. Provide a Bearer token.'))
  }

  const token = authHeader.slice('Bearer '.length).trim()
  const payload = verifyToken(token)
  if (!payload || typeof payload.sub !== 'string') {
    return next(new ApiError(401, 'Invalid or expired token.'))
  }

  const user = findUserById(payload.sub)
  if (!user) {
    return next(new ApiError(401, 'Authenticated user no longer exists.'))
  }

  req.user = sanitizeUser(user)
  return next()
}

export function authorizeRoles(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Authentication required.'))
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, 'You do not have permission to perform this action.'))
    }
    return next()
  }
}

export function canModifyTask(user, task) {
  return Boolean(user && (user.role === 'admin' || user.id === task.ownerId))
}
