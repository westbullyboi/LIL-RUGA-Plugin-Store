import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

const SESSION_COOKIE = 'admin_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7 // 7 days

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET is not set')
  }
  return secret
}

function sign(value: string) {
  return createHmac('sha256', getSecret()).update(value).digest('hex')
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

export function verifyPassword(candidate: string) {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) {
    throw new Error('ADMIN_PASSWORD is not set')
  }
  return safeEqual(candidate, expected)
}

function buildToken() {
  const expiresAt = Date.now() + SESSION_TTL_MS
  const payload = String(expiresAt)
  return `${payload}.${sign(payload)}`
}

function isValidToken(token: string) {
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return false
  if (!safeEqual(sign(payload), signature)) return false
  const expiresAt = Number(payload)
  return Number.isFinite(expiresAt) && expiresAt > Date.now()
}

export function createSession() {
  cookies().set(SESSION_COOKIE, buildToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_MS / 1000,
  })
}

export function destroySession() {
  cookies().delete(SESSION_COOKIE)
}

export function isAuthenticated() {
  const token = cookies().get(SESSION_COOKIE)?.value
  return !!token && isValidToken(token)
}
