import crypto from 'node:crypto'
import { config } from '../config.js'

const SCRYPT_KEY_LENGTH = 64

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEY_LENGTH).toString('hex')
  return `${salt}:${derived}`
}

export function verifyPassword(password, storedHash) {
  if (typeof storedHash !== 'string' || !storedHash.includes(':')) {
    return false
  }
  const [salt, originalHex] = storedHash.split(':')
  if (!salt || !originalHex) {
    return false
  }
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEY_LENGTH)
  const original = Buffer.from(originalHex, 'hex')
  if (derived.length !== original.length) {
    return false
  }
  return crypto.timingSafeEqual(derived, original)
}

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')
}

function base64UrlDecode(input) {
  const padded = input.replaceAll('-', '+').replaceAll('_', '/')
  const padLength = (4 - (padded.length % 4)) % 4
  return Buffer.from(padded + '='.repeat(padLength), 'base64').toString('utf8')
}

function hmacSign(data) {
  return base64UrlEncode(
    crypto.createHmac('sha256', config.jwtSecret).update(data).digest(),
  )
}

export function signToken(payload, ttlSeconds = config.tokenTtlSeconds) {
  const now = Math.floor(Date.now() / 1000)
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const body = base64UrlEncode(
    JSON.stringify({
      ...payload,
      iat: now,
      exp: now + ttlSeconds,
    }),
  )
  const signature = hmacSign(`${header}.${body}`)
  return `${header}.${body}.${signature}`
}

export function verifyToken(token) {
  if (typeof token !== 'string') {
    return null
  }
  const parts = token.split('.')
  if (parts.length !== 3) {
    return null
  }
  const [headerPart, bodyPart, sigPart] = parts
  const expectedSig = hmacSign(`${headerPart}.${bodyPart}`)
  const sigBuf = Buffer.from(sigPart)
  const expectedBuf = Buffer.from(expectedSig)

  if (sigBuf.length !== expectedBuf.length) {
    return null
  }
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null
  }

  try {
    const header = JSON.parse(base64UrlDecode(headerPart))
    if (header.alg !== 'HS256' || header.typ !== 'JWT') {
      return null
    }
    const payload = JSON.parse(base64UrlDecode(bodyPart))
    const now = Math.floor(Date.now() / 1000)
    if (typeof payload.exp !== 'number' || payload.exp <= now) {
      return null
    }
    return payload
  } catch {
    return null
  }
}
