import Stripe from 'stripe'

let stripe: Stripe | null = null

export function getStripe() {
  if (!stripe) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
      apiVersion: '2023-10-16' as any,
    })
  }
  return stripe
}

export async function createCheckoutSession(pluginId: string, userId: string, pluginName: string, price: number) {
  const session = await getStripe().checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    customer_email: undefined, // You can add user email here
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: pluginName,
            description: `Purchase of ${pluginName} plugin`,
          },
          unit_amount: Math.round(price * 100),
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/plugins/${pluginId}`,
    metadata: {
      pluginId,
      userId,
    },
  })

  return session
}

export async function getSessionDetails(sessionId: string) {
  return getStripe().checkout.sessions.retrieve(sessionId)
}

export async function createPaymentIntent(pluginId: string, userId: string, amount: number) {
  return getStripe().paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: 'usd',
    metadata: {
      pluginId,
      userId,
    },
  })
}
