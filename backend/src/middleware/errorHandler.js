import { config } from '../config.js'
import { ApiError } from '../utils/errors.js'

export function notFoundHandler(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
}

export function errorHandler(err, _req, res, next) {
  if (res.headersSent) {
    return next(err)
  }

  // Handle malformed JSON bodies from express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Invalid JSON syntax in request body.',
    })
  }

  if (err instanceof ApiError) {
    const payload = { error: err.message }
    if (err.details) {
      payload.details = err.details
    }
    return res.status(err.statusCode).json(payload)
  }

  if (config.env !== 'test') {
    console.error('Unhandled error:', err)
  }

  return res.status(500).json({
    error: 'Internal server error.',
  })
}
