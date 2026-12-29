import { Router } from 'express'
import { config } from '../config.js'
import { createUser, findUserByEmail, sanitizeUser } from '../data/store.js'
import { authenticate } from '../middleware/auth.js'
import { ApiError } from '../utils/errors.js'
import { signToken, verifyPassword } from '../utils/security.js'
import { validateLogin, validateRegister } from '../utils/validation.js'

const router = Router()

router.post('/register', (req, res, next) => {
  const { errors, data } = validateRegister(req.body)
  if (errors.length > 0) {
    return next(new ApiError(400, 'Validation failed.', errors))
  }

  if (findUserByEmail(data.email)) {
    return next(new ApiError(409, 'An account with this email already exists.'))
  }

  const user = createUser({
    name: data.name,
    email: data.email,
    password: data.password,
    role: 'user',
  })

  const token = signToken({ sub: user.id, role: user.role })
  return res.status(201).json({
    token,
    expiresIn: config.tokenTtlSeconds,
    user: sanitizeUser(user),
  })
})

router.post('/login', (req, res, next) => {
  const { errors, data } = validateLogin(req.body)
  if (errors.length > 0) {
    return next(new ApiError(400, 'Validation failed.', errors))
  }

  const user = findUserByEmail(data.email)
  if (!user || !verifyPassword(data.password, user.passwordHash)) {
    return next(new ApiError(401, 'Invalid email or password.'))
  }

  const token = signToken({ sub: user.id, role: user.role })
  return res.status(200).json({
    token,
    expiresIn: config.tokenTtlSeconds,
    user: sanitizeUser(user),
  })
})

router.get('/me', authenticate, (req, res) => {
  res.status(200).json({ user: req.user })
})

export default router
