'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Download {
  id: string
  name: string
  description: string
  format: string
  version: string
  price: number
  free: boolean
}

export default function DownloadsPage() {
  const [downloads, setDownloads] = useState<Download[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDownloads()
  }, [])

  const fetchDownloads = async () => {
    try {
      const response = await fetch('/api/user/downloads')
      const data = await response.json()

      if (data.success) {
        setDownloads(data.data.downloads)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to load downloads')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h1>My Downloads</h1>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}

      {!loading && downloads.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
          <p style={{ color: '#666', marginBottom: '20px' }}>You haven&apos;t downloaded any plugins yet.</p>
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
          {downloads.map((download) => (
            <div key={download.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h3 style={{ margin: '0 0 10px 0' }}>{download.name}</h3>
                  <p style={{ margin: '0 0 10px 0', color: '#666' }}>{download.description}</p>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    <span style={{ marginRight: '15px' }}>Format: {download.format}</span>
                    <span style={{ marginRight: '15px' }}>Version: {download.version}</span>
                    <span>{download.free ? 'Free' : `$${download.price}`}</span>
                  </div>
                </div>
                <button
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  📥 Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
