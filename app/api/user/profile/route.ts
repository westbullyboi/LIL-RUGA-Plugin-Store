import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'

export const dynamic = 'force-dynamic'

async function handler(req: AuthenticatedRequest) {
  if (req.method !== 'GET') {
    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  }

  try {
    // Get user profile
    const userResult = await query('SELECT id, email, role FROM users WHERE id = $1', [req.user?.userId])

    if (userResult.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    const user = userResult.rows[0]

    // Get developer profile if applicable
    let developer = null
    if (user.role === 'developer') {
      const devResult = await query('SELECT id, company_name, website, bio, verified FROM developers WHERE user_id = $1', [
        req.user?.userId,
      ])

      if (devResult.rowCount > 0) {
        developer = devResult.rows[0]
      }
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          user,
          developer,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Profile fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch profile' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(handler as any)
