import { NextRequest, NextResponse } from 'next/server'
import { getSessionDetails } from '@/lib/payment/stripe'
import { query } from '@/lib/db/client'

export const dynamic = 'force-dynamic'


export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get('session_id')

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: 'Session ID is required' },
        { status: 400 }
      )
    }

    // Get session from Stripe
    const session = await getSessionDetails(sessionId)

    // Get payment record
    const paymentResult = await query(
      `SELECT p.*, pl.name as plugin_name
       FROM payments p
       JOIN plugins pl ON p.plugin_id = pl.id
       WHERE p.stripe_payment_id = $1`,
      [session.payment_intent]
    )

    if (paymentResult.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Payment not found' },
        { status: 404 }
      )
    }

    const payment = paymentResult.rows[0]

    return NextResponse.json(
      {
        success: true,
        data: {
          status: payment.status,
          amount: payment.amount,
          currency: payment.currency,
          pluginName: payment.plugin_name,
          createdAt: payment.created_at,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Status check error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to check payment status' },
      { status: 500 }
    )
  }
}
