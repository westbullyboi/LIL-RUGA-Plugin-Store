import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/payment/stripe'
import { query } from '@/lib/db/client'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ success: false, error: 'No signature' }, { status: 400 })
  }

  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    )

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any

      // Update payment status
      await query(
        `UPDATE payments
         SET status = $1, updated_at = CURRENT_TIMESTAMP
         WHERE stripe_payment_id = $2`,
        ['completed', session.payment_intent]
      )

      // Increment plugin downloads
      const paymentResult = await query(
        'SELECT plugin_id FROM payments WHERE stripe_payment_id = $1',
        [session.payment_intent]
      )

      if (paymentResult.rowCount > 0) {
        const pluginId = paymentResult.rows[0].plugin_id
        await query(
          'UPDATE plugins SET downloads = downloads + 1 WHERE id = $1',
          [pluginId]
        )
      }
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { success: false, error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
