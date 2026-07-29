import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './jwt'
import { JwtPayload } from '@/lib/types'

export interface AuthenticatedRequest extends NextRequest {
  user?: JwtPayload
}

export function withAuth(handler: (req: AuthenticatedRequest) => Promise<NextResponse>) {
  return async (req: NextRequest) => {
    const token = extractToken(req)

    if (!token) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const user = verifyToken(token)

    if (!user) {
      return NextResponse.json({ success: false, error: 'Invalid token' }, { status: 401 })
    }

    const authReq = req as AuthenticatedRequest
    authReq.user = user

    return handler(authReq)
  }
}

export function extractToken(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization')

  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7)
  }

  const cookies = req.cookies.get('token')
  return cookies?.value || null
}

export function requireDeveloper(handler: (req: AuthenticatedRequest) => Promise<NextResponse>) {
  return withAuth(async (req: AuthenticatedRequest) => {
    if (req.user?.role !== 'developer' && req.user?.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Developer access required' }, { status: 403 })
    }

    return handler(req)
  })
}

export function requireAdmin(handler: (req: AuthenticatedRequest) => Promise<NextResponse>) {
  return withAuth(async (req: AuthenticatedRequest) => {
    if (req.user?.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Admin access required' }, { status: 403 })
    }

    return handler(req)
  })
}
