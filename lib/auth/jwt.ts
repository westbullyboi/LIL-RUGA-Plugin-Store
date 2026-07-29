import jwt from 'jsonwebtoken'
import { JwtPayload } from '@/lib/types'

const SECRET = process.env.JWT_SECRET || 'dev-secret-key'
const EXPIRES_IN = '7d'

export function generateToken(payload: Omit<JwtPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN })
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, SECRET) as JwtPayload
    return decoded
  } catch (error) {
    console.error('Token verification failed:', error)
    return null
  }
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.decode(token) as JwtPayload
    return decoded
  } catch (error) {
    console.error('Token decode failed:', error)
    return null
  }
}
