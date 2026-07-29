'use client'

import { useState, useEffect } from 'react'
import { PluginDetails } from '@/components/PluginDetails'
import { ReviewSection } from '@/components/ReviewSection'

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
  company_name?: string
  demo_url?: string
  thumbnail_url?: string
}

interface Review {
  id: string
  rating: number
  comment?: string
  helpful_count: number
  created_at: string
  email: string
}

export default function PluginDetailPage({ params }: { params: { id: string } }) {
  const [plugin, setPlugin] = useState<Plugin | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    fetchData()
    checkAuth()
  }, [params.id])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/user/profile')
      setIsAuthenticated(response.ok)
    } catch {
      setIsAuthenticated(false)
    }
  }

  const fetchData = async () => {
    try {
      const [pluginRes, reviewsRes] = await Promise.all([
        fetch(`/api/plugins/${params.id}`),
        fetch(`/api/plugins/${params.id}/reviews`),
      ])

      if (!pluginRes.ok) {
        setError('Plugin not found')
        return
      }

      const pluginData = await pluginRes.json()
      const reviewsData = await reviewsRes.json()

      setPlugin(pluginData.data)
      if (reviewsData.success) {
        setReviews(reviewsData.data.reviews)
      }
    } catch (err) {
      setError('Failed to load plugin')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>
  if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>{error}</div>
  if (!plugin) return <div style={{ padding: '20px', textAlign: 'center' }}>Plugin not found</div>

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <PluginDetails
        id={plugin.id}
        name={plugin.name}
        description={plugin.description}
        format={plugin.format}
        version={plugin.version}
        price={plugin.price}
        free={plugin.free}
        published={plugin.published}
        downloads={plugin.downloads}
        averageRating={plugin.average_rating}
        createdAt={plugin.created_at}
        companyName={plugin.company_name}
        demoUrl={plugin.demo_url}
        thumbnailUrl={plugin.thumbnail_url}
      />

      <div style={{ marginTop: '60px' }}>
        <h2>User Reviews</h2>
        <ReviewSection
          pluginId={plugin.id}
          reviews={reviews}
          isAuthenticated={isAuthenticated}
          onReviewSubmit={() => fetchData()}
        />
      </div>
    </div>
  )
}
