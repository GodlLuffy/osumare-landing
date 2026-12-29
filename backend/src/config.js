import crypto from 'node:crypto'

const env = process.env.NODE_ENV || 'development'
const port = Number.parseInt(process.env.PORT || '3000', 10)
const tokenTtlSeconds = Number.parseInt(process.env.TOKEN_TTL_SECONDS || '3600', 10)

if (Number.isNaN(port) || port <= 0 || port > 65535) {
  throw new Error('PORT must be a valid TCP port between 1 and 65535.')
}

if (Number.isNaN(tokenTtlSeconds) || tokenTtlSeconds <= 0) {
  throw new Error('TOKEN_TTL_SECONDS must be a positive integer.')
}

const jwtSecret = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex')
const usingEphemeralSecret = !process.env.JWT_SECRET

export const config = {
  env,
  port,
  jwtSecret,
  usingEphemeralSecret,
  tokenTtlSeconds,
}
