'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Purchase {
  id: string
  amount: string
  currency: string
  status: string
  created_at: string
  name: string
  format: string
  price: number
}

interface PurchaseStats {
  purchases: Purchase[]
  total: number
  completed: number
  totalSpent: number
  currency: string
}

export default function PurchasesPage() {
  const [stats, setStats] = useState<PurchaseStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPurchases()
  }, [])

  const fetchPurchases = async () => {
    try {
      const response = await fetch('/api/user/purchases')
      const data = await response.json()

      if (data.success) {
        setStats(data.data)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to load purchases')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h1>Purchase History</h1>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}

      {stats && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '30px' }}>
            <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
              <p style={{ color: '#666', margin: '0 0 10px 0' }}>Total Purchases</p>
              <p style={{ fontSize: '28px', margin: 0, fontWeight: 'bold' }}>{stats.total}</p>
            </div>

            <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
              <p style={{ color: '#666', margin: '0 0 10px 0' }}>Completed</p>
              <p style={{ fontSize: '28px', margin: 0, fontWeight: 'bold' }}>{stats.completed}</p>
            </div>

            <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
              <p style={{ color: '#666', margin: '0 0 10px 0' }}>Total Spent</p>
              <p style={{ fontSize: '28px', margin: 0, fontWeight: 'bold' }}>${stats.totalSpent.toFixed(2)}</p>
            </div>
          </div>

          {stats.purchases.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <p style={{ color: '#666', marginBottom: '20px' }}>You haven&apos;t made any purchases yet.</p>
              <Link href="/plugins">
                <button
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '4px',
                  }}
                >
                  Browse Plugins
                </button>
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '15px' }}>
              {stats.purchases.map((purchase) => (
                <div key={purchase.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <h3 style={{ margin: '0 0 10px 0' }}>{purchase.name}</h3>
                      <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                        <span style={{ marginRight: '15px' }}>Format: {purchase.format}</span>
                        <span>{new Date(purchase.created_at).toLocaleDateString()}</span>
                      </div>
                      <div style={{ fontSize: '14px' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '4px 8px',
                            backgroundColor: purchase.status === 'completed' ? '#d4edda' : '#f8d7da',
                            color: purchase.status === 'completed' ? '#155724' : '#721c24',
                            borderRadius: '4px',
                          }}
                        >
                          {purchase.status}
                        </span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: 'bold' }}>
                        ${parseFloat(purchase.amount).toFixed(2)}
                      </p>
                      {purchase.status === 'completed' && (
                        <Link href={`/plugins/${purchase.id}`}>
                          <button
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#007bff',
                              color: 'white',
                              border: 'none',
                              cursor: 'pointer',
                              borderRadius: '4px',
                              fontSize: '14px',
                            }}
                          >
                            View Plugin
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
