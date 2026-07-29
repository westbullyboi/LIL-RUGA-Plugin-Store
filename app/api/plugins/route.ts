import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'

export const dynamic = 'force-dynamic'

async function handler(req: AuthenticatedRequest) {
  if (req.method !== 'GET') {
    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  }

  try {
    // Verify user is developer
    if (req.user?.role !== 'developer') {
      return NextResponse.json(
        { success: false, error: 'Developer access required' },
        { status: 403 }
      )
    }

    // Get developer profile
    const devResult = await query('SELECT id FROM developers WHERE user_id = $1', [req.user.userId])

    if (devResult.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Developer profile not found' },
        { status: 404 }
      )
    }

    const developerId = devResult.rows[0].id

    // Get all plugins for this developer
    const pluginsResult = await query(
      `SELECT id, name, description, version, format, price, free, published, downloads, average_rating, created_at
       FROM plugins
       WHERE developer_id = $1
       ORDER BY created_at DESC`,
      [developerId]
    )

    return NextResponse.json(
      {
        success: true,
        data: pluginsResult.rows,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get plugins error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch plugins' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(handler)
