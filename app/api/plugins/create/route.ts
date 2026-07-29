import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'
import { PluginCreateRequest } from '@/lib/types'

export const dynamic = 'force-dynamic'

async function handler(req: AuthenticatedRequest) {
  if (req.method !== 'POST') {
    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  }

  try {
    const body: PluginCreateRequest = await req.json()

    // Verify user is developer
    if (req.user?.role !== 'developer') {
      return NextResponse.json(
        { success: false, error: 'Developer access required' },
        { status: 403 }
      )
    }

    // Validate input
    if (!body.name || !body.description || !body.format) {
      return NextResponse.json(
        { success: false, error: 'Name, description, and format are required' },
        { status: 400 }
      )
    }

    if (!['VST3', 'AU'].includes(body.format)) {
      return NextResponse.json(
        { success: false, error: 'Format must be VST3 or AU' },
        { status: 400 }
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

    // Create plugin
    const pluginResult = await query(
      `INSERT INTO plugins (developer_id, name, description, version, format, price, free, demo_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, name, description, format, version, price, free, created_at`,
      [
        developerId,
        body.name,
        body.description,
        body.version || '1.0.0',
        body.format,
        body.price || 0,
        (body.price || 0) === 0,
        body.demoUrl || null,
      ]
    )

    const plugin = pluginResult.rows[0]

    return NextResponse.json(
      {
        success: true,
        data: plugin,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create plugin error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create plugin' },
      { status: 500 }
    )
  }
}

export const POST = withAuth(handler)
