import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'

export const dynamic = 'force-dynamic'

async function handler(
  req: AuthenticatedRequest,
  { params }: { params: { id: string } }
) {
  const pluginId = params.id

  try {
    if (req.method === 'GET') {
      return handleGet(pluginId)
    } else if (req.method === 'PUT') {
      return handlePut(req, pluginId)
    } else if (req.method === 'DELETE') {
      return handleDelete(req, pluginId)
    }

    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  } catch (error) {
    console.error('Plugin endpoint error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function handleGet(pluginId: string) {
  const result = await query(
    `SELECT p.*, d.company_name
     FROM plugins p
     LEFT JOIN developers d ON p.developer_id = d.id
     WHERE p.id = $1`,
    [pluginId]
  )

  if (result.rowCount === 0) {
    return NextResponse.json(
      { success: false, error: 'Plugin not found' },
      { status: 404 }
    )
  }

  return NextResponse.json(
    {
      success: true,
      data: result.rows[0],
    },
    { status: 200 }
  )
}

async function handlePut(req: AuthenticatedRequest, pluginId: string) {
  const body = await req.json()

  // Verify ownership
  const pluginResult = await query(
    `SELECT p.developer_id, d.user_id
     FROM plugins p
     JOIN developers d ON p.developer_id = d.id
     WHERE p.id = $1`,
    [pluginId]
  )

  if (pluginResult.rowCount === 0) {
    return NextResponse.json(
      { success: false, error: 'Plugin not found' },
      { status: 404 }
    )
  }

  const plugin = pluginResult.rows[0]

  if (plugin.user_id !== req.user?.userId && req.user?.role !== 'admin') {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 403 }
    )
  }

  // Update plugin
  const updateResult = await query(
    `UPDATE plugins
     SET name = COALESCE($1, name),
         description = COALESCE($2, description),
         version = COALESCE($3, version),
         price = COALESCE($4, price),
         demo_url = COALESCE($5, demo_url),
         published = COALESCE($6, published),
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $7
     RETURNING *`,
    [
      body.name,
      body.description,
      body.version,
      body.price,
      body.demoUrl,
      body.published,
      pluginId,
    ]
  )

  return NextResponse.json(
    {
      success: true,
      data: updateResult.rows[0],
    },
    { status: 200 }
  )
}

async function handleDelete(req: AuthenticatedRequest, pluginId: string) {
  // Verify ownership
  const pluginResult = await query(
    `SELECT p.developer_id, d.user_id
     FROM plugins p
     JOIN developers d ON p.developer_id = d.id
     WHERE p.id = $1`,
    [pluginId]
  )

  if (pluginResult.rowCount === 0) {
    return NextResponse.json(
      { success: false, error: 'Plugin not found' },
      { status: 404 }
    )
  }

  const plugin = pluginResult.rows[0]

  if (plugin.user_id !== req.user?.userId && req.user?.role !== 'admin') {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 403 }
    )
  }

  // Delete plugin
  await query('DELETE FROM plugins WHERE id = $1', [pluginId])

  return NextResponse.json(
    { success: true, message: 'Plugin deleted' },
    { status: 200 }
  )
}

export const GET = handler as any
export const PUT = withAuth(handler as any)
export const DELETE = withAuth(handler as any)
