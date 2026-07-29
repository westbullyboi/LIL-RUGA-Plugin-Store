import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/payment/stripe'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ success: false, error: 'No signature' }, { status: 400 })
  }

  try {
    let event
    try {
      event = getStripe().webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET || '')
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return NextResponse.json({ success: false, error: 'Invalid signature' }, { status: 400 })
    }

    if (event.type === 'checkout.session.completed') {
      console.log('Payment completed for session:', event.data.object)
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ success: false, error: 'Webhook processing failed' }, { status: 500 })
  }
}
