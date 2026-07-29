import { Suspense } from 'react'
import CheckoutSuccessContent from './content'

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div style={{ maxWidth: '600px', margin: '100px auto', padding: '20px', textAlign: 'center' }}>Loading...</div>}>
      <CheckoutSuccessContent />
    </Suspense>
  )
}
