'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Plugin {
  id: string
  name: string
  description: string
  version: string
  format: string
  price: number
  free: boolean
  published: boolean
  downloads: number
  average_rating: number
  created_at: string
}

export default function PluginsPage() {
  const [plugins, setPlugins] = useState<Plugin[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPlugins()
  }, [])

  const fetchPlugins = async () => {
    try {
      const response = await fetch('/api/plugins')
      const data = await response.json()

      if (data.success) {
        setPlugins(data.data)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to fetch plugins')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={{ padding: '20px' }}>Loading...</div>

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>My Plugins</h1>
        <Link href="/dashboard/plugins/new">
          <button style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
            + New Plugin
          </button>
        </Link>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>}

      {plugins.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <p>No plugins yet. Create your first plugin!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
          {plugins.map((plugin) => (
            <div key={plugin.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h3>{plugin.name}</h3>
                  <p>{plugin.description}</p>
                  <div style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
                    <span style={{ marginRight: '20px' }}>Format: {plugin.format}</span>
                    <span style={{ marginRight: '20px' }}>Version: {plugin.version}</span>
                    <span style={{ marginRight: '20px' }}>Price: ${plugin.price}</span>
                    <span style={{ marginRight: '20px' }}>Downloads: {plugin.downloads}</span>
                    <span>Rating: {plugin.average_rating.toFixed(1)}/5</span>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <span style={{ display: 'inline-block', padding: '5px 10px', backgroundColor: plugin.published ? '#d4edda' : '#f8d7da', color: plugin.published ? '#155724' : '#721c24', borderRadius: '4px', fontSize: '12px' }}>
                      {plugin.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Link href={`/dashboard/plugins/${plugin.id}`} style={{ marginRight: '10px' }}>
                    <button style={{ padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
                      Edit
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
