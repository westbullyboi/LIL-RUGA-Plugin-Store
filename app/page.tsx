'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { PluginCard } from '@/components/PluginCard'

interface Plugin {
  id: string
  name: string
  description: string
  format: string
  price: number
  free: boolean
  downloads: number
  average_rating: number
  thumbnail_url?: string
}

export default function Home() {
  const [topPlugins, setTopPlugins] = useState<Plugin[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTopPlugins()
  }, [])

  const fetchTopPlugins = async () => {
    try {
      const response = await fetch('/api/catalog?limit=6&sort=downloads')
      const data = await response.json()
      if (data.success) {
        setTopPlugins(data.data.data)
      }
    } catch (err) {
      console.error('Failed to fetch plugins')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Hero Section */}
      <section
        style={{
          backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '60px 20px',
          borderRadius: '8px',
          textAlign: 'center',
          marginBottom: '60px',
        }}
      >
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>LIL RUGA Plugin Store</h1>
        <p style={{ fontSize: '20px', marginBottom: '30px' }}>
          Discover, download, and publish professional DAW plugins
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <Link href="/plugins">
            <button
              style={{
                padding: '12px 30px',
                backgroundColor: 'white',
                color: '#667eea',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Browse Plugins
            </button>
          </Link>
          <Link href="/auth/register">
            <button
              style={{
                padding: '12px 30px',
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid white',
                borderRadius: '4px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Publish Your Plugin
            </button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Why Choose LIL RUGA?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '30px' }}>
          <div style={{ textAlign: 'center' }}>
            <h3>🔧 Easy to Use</h3>
            <p>Simple marketplace for discovering plugins across VST3 and AU formats.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3>💰 Fair Pricing</h3>
            <p>Support free and paid plugins with flexible pricing options for developers.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3>🌟 Community</h3>
            <p>Connect with musicians and producers. Share reviews and ratings.</p>
          </div>
        </div>
      </section>

      {/* Top Plugins Section */}
      <section>
        <h2 style={{ marginBottom: '30px' }}>Top Plugins</h2>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>
        ) : topPlugins.length > 0 ? (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '20px',
                marginBottom: '40px',
              }}
            >
              {topPlugins.map((plugin) => (
                <PluginCard
                  key={plugin.id}
                  id={plugin.id}
                  name={plugin.name}
                  description={plugin.description}
                  format={plugin.format}
                  price={plugin.price}
                  free={plugin.free}
                  downloads={plugin.downloads}
                  averageRating={plugin.average_rating}
                  thumbnailUrl={plugin.thumbnail_url}
                />
              ))}
            </div>
            <div style={{ textAlign: 'center' }}>
              <Link href="/plugins">
                <button
                  style={{
                    padding: '12px 30px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '16px',
                  }}
                >
                  View All Plugins
                </button>
              </Link>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '50px' }}>No plugins available yet.</div>
        )}
      </section>
    </main>
  )
}
