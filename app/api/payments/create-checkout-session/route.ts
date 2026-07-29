import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'
import { createCheckoutSession } from '@/lib/payment/stripe'

export const dynamic = 'force-dynamic'

async function handler(req: AuthenticatedRequest) {
  if (req.method !== 'POST') {
    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  }

  try {
    const body = await req.json()
    const { pluginId } = body

    if (!pluginId) {
      return NextResponse.json(
        { success: false, error: 'Plugin ID is required' },
        { status: 400 }
      )
    }

    // Get plugin details
    const pluginResult = await query(
      'SELECT id, name, price, free FROM plugins WHERE id = $1 AND published = true',
      [pluginId]
    )

    if (pluginResult.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Plugin not found' },
        { status: 404 }
      )
    }

    const plugin = pluginResult.rows[0]

    if (plugin.free || !plugin.price) {
      return NextResponse.json(
        { success: false, error: 'This plugin is free' },
        { status: 400 }
      )
    }

    // Create Stripe checkout session
    const session = await createCheckoutSession(
      pluginId,
      req.user!.userId,
      plugin.name,
      plugin.price
    )

    // Record pending payment
    await query(
      `INSERT INTO payments (user_id, plugin_id, amount, currency, status, stripe_payment_id)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [req.user!.userId, pluginId, plugin.price, 'USD', 'pending', session.payment_intent]
    )

    return NextResponse.json(
      {
        success: true,
        data: {
          sessionId: session.id,
          url: session.url,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Checkout session error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}

export const POST = withAuth(handler as any)
