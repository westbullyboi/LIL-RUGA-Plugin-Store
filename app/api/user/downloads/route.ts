import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'

export const dynamic = 'force-dynamic'

async function handler(req: AuthenticatedRequest) {
  if (req.method !== 'GET') {
    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  }

  try {
    // Get purchased plugins for user
    const downloadsResult = await query(
      `SELECT DISTINCT p.id, p.name, p.description, p.format, p.version, p.price, p.free, p.downloads, p.average_rating
       FROM plugins p
       JOIN payments pm ON p.id = pm.plugin_id
       WHERE pm.user_id = $1 AND pm.status = 'completed'
       ORDER BY pm.created_at DESC`,
      [req.user?.userId]
    )

    // Get free plugins user has downloaded
    const freePluginsResult = await query(
      `SELECT p.id, p.name, p.description, p.format, p.version, p.price, p.free, p.downloads, p.average_rating
       FROM plugins p
       WHERE p.free = true AND p.published = true
       ORDER BY p.created_at DESC
       LIMIT 100`
    )

    // Combine results (in production, track free downloads too)
    const allDownloads = [...downloadsResult.rows]

    return NextResponse.json(
      {
        success: true,
        data: {
          downloads: allDownloads,
          total: allDownloads.length,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Downloads fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch downloads' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(handler as any)
