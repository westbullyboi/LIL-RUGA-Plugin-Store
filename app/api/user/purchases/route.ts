import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'

export const dynamic = 'force-dynamic'

async function handler(req: AuthenticatedRequest) {
  if (req.method !== 'GET') {
    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  }

  try {
    // Get purchase history
    const purchasesResult = await query(
      `SELECT p.id, p.amount, p.currency, p.status, p.created_at, pl.name, pl.format, pl.price
       FROM payments p
       JOIN plugins pl ON p.plugin_id = pl.id
       WHERE p.user_id = $1
       ORDER BY p.created_at DESC`,
      [req.user?.userId]
    )

    // Calculate stats
    const completed = purchasesResult.rows.filter((p) => p.status === 'completed')
    const totalSpent = completed.reduce((sum, p) => sum + parseFloat(p.amount), 0)

    return NextResponse.json(
      {
        success: true,
        data: {
          purchases: purchasesResult.rows,
          total: purchasesResult.rowCount,
          completed: completed.length,
          totalSpent,
          currency: 'USD',
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Purchases fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch purchases' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(handler as any)
