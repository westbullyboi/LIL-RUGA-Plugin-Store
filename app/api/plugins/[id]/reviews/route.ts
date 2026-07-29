import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'

export const dynamic = 'force-dynamic'

async function handleGet(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pluginId = params.id
    const page = parseInt(new URL(req.url).searchParams.get('page') || '1')
    const limit = 10
    const offset = (page - 1) * limit

    // Get reviews
    const reviewsResult = await query(
      `SELECT r.id, r.rating, r.comment, r.helpful_count, r.created_at, u.email
       FROM reviews r
       JOIN users u ON r.user_id = u.id
       WHERE r.plugin_id = $1
       ORDER BY r.created_at DESC
       LIMIT $2 OFFSET $3`,
      [pluginId, limit, offset]
    )

    // Get total count
    const countResult = await query(
      'SELECT COUNT(*) as count FROM reviews WHERE plugin_id = $1',
      [pluginId]
    )

    return NextResponse.json(
      {
        success: true,
        data: {
          reviews: reviewsResult.rows,
          total: countResult.rows[0].count,
          page,
          limit,
          pages: Math.ceil(countResult.rows[0].count / limit),
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get reviews error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reviews' },
      { status: 500 }
    )
  }
}

async function handlePost(
  req: AuthenticatedRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pluginId = params.id
    const body = await req.json()

    if (!body.rating || !Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    // Check if plugin exists
    const pluginResult = await query('SELECT id FROM plugins WHERE id = $1', [pluginId])
    if (pluginResult.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Plugin not found' },
        { status: 404 }
      )
    }

    // Check if user already reviewed
    const existingReview = await query(
      'SELECT id FROM reviews WHERE plugin_id = $1 AND user_id = $2',
      [pluginId, req.user?.userId]
    )

    if (existingReview.rowCount > 0) {
      return NextResponse.json(
        { success: false, error: 'You have already reviewed this plugin' },
        { status: 409 }
      )
    }

    // Create review
    const reviewResult = await query(
      `INSERT INTO reviews (plugin_id, user_id, rating, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [pluginId, req.user?.userId, body.rating, body.comment || null]
    )

    // Update plugin average rating
    const avgResult = await query(
      `UPDATE plugins
       SET average_rating = (SELECT AVG(rating) FROM reviews WHERE plugin_id = $1)
       WHERE id = $1
       RETURNING average_rating`,
      [pluginId]
    )

    return NextResponse.json(
      {
        success: true,
        data: reviewResult.rows[0],
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Create review error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create review' },
      { status: 500 }
    )
  }
}

export const GET = handleGet as any
export const POST = withAuth(handlePost as any)
