import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db/client'
import { PluginFilterOptions, PaginatedResponse } from '@/lib/types'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  try {
    // Parse query parameters
    const searchParams = req.nextUrl.searchParams
    const search = searchParams.get('search') || ''
    const format = searchParams.get('format') || ''
    const priceMin = parseFloat(searchParams.get('priceMin') || '0')
    const priceMax = parseFloat(searchParams.get('priceMax') || '99999')
    const sort = searchParams.get('sort') || 'newest'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = Math.min(parseInt(searchParams.get('limit') || '12'), 100)

    // Build query
    let whereClause = 'WHERE published = true'
    const params: any[] = []
    let paramIndex = 1

    if (search) {
      whereClause += ` AND (name ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`
      params.push(`%${search}%`)
      paramIndex++
    }

    if (format) {
      whereClause += ` AND format = $${paramIndex}`
      params.push(format)
      paramIndex++
    }

    whereClause += ` AND price >= $${paramIndex} AND price <= $${paramIndex + 1}`
    params.push(priceMin)
    params.push(priceMax)
    paramIndex += 2

    // Build sort clause
    let sortClause = 'ORDER BY created_at DESC'
    if (sort === 'rating') {
      sortClause = 'ORDER BY average_rating DESC, created_at DESC'
    } else if (sort === 'downloads') {
      sortClause = 'ORDER BY downloads DESC, created_at DESC'
    } else if (sort === 'price') {
      sortClause = 'ORDER BY price ASC'
    }

    // Count total results
    const countResult = await query(
      `SELECT COUNT(*) as count FROM plugins ${whereClause}`,
      params
    )
    const total = countResult.rows[0].count

    // Fetch paginated results
    const offset = (page - 1) * limit
    const pluginsResult = await query(
      `SELECT id, name, description, version, format, price, free, downloads, average_rating, thumbnail_url, created_at
       FROM plugins
       ${whereClause}
       ${sortClause}
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...params, limit, offset]
    )

    const pages = Math.ceil(total / limit)

    const response: PaginatedResponse<any> = {
      data: pluginsResult.rows,
      total,
      page,
      limit,
      pages,
    }

    return NextResponse.json(
      {
        success: true,
        data: response,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Catalog search error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch plugins' },
      { status: 500 }
    )
  }
}
