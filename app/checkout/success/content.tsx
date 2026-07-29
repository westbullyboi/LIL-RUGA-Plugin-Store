'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

interface PaymentStatus {
  status: string
  amount: number
  currency: string
  pluginName: string
  createdAt: string
}

export default function CheckoutSuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [paymentData, setPaymentData] = useState<PaymentStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (sessionId) {
      checkPaymentStatus()
    }
  }, [sessionId])

  const checkPaymentStatus = async () => {
    try {
      const response = await fetch(`/api/payments/status?session_id=${sessionId}`)
      const data = await response.json()

      if (data.success) {
        setPaymentData(data.data)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to verify payment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '100px auto', padding: '20px', textAlign: 'center' }}>
      {loading ? (
        <div>Verifying payment...</div>
      ) : error ? (
        <>
          <h1 style={{ color: '#dc3545' }}>Payment Error</h1>
          <p>{error}</p>
          <Link href="/plugins">
            <button style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
              Back to Plugins
            </button>
          </Link>
        </>
      ) : paymentData ? (
        <>
          <h1 style={{ color: '#28a745' }}>✓ Payment Successful!</h1>
          <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', margin: '20px 0' }}>
            <p>
              <strong>Plugin:</strong> {paymentData.pluginName}
            </p>
            <p>
              <strong>Amount:</strong> ${paymentData.amount.toFixed(2)} {paymentData.currency}
            </p>
            <p>
              <strong>Status:</strong> {paymentData.status}
            </p>
          </div>
          <p style={{ color: '#666' }}>Thank you for your purchase! You can now download your plugin from your library.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '30px' }}>
            <Link href="/user/downloads">
              <button style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>
                Go to My Downloads
              </button>
            </Link>
            <Link href="/plugins">
              <button style={{ padding: '10px 20px', backgroundColor: '#f0f0f0', color: '#333', border: '1px solid #ddd', cursor: 'pointer' }}>
                Continue Shopping
              </button>
            </Link>
          </div>
        </>
      ) : null}
    </div>
  )
}
