'use client'

import { useState } from 'react'

interface Review {
  id: string
  rating: number
  comment?: string
  helpful_count: number
  created_at: string
  email: string
}

interface ReviewSectionProps {
  pluginId: string
  reviews: Review[]
  isAuthenticated?: boolean
  onReviewSubmit?: (rating: number, comment: string) => void
}

export function ReviewSection({ pluginId, reviews, isAuthenticated, onReviewSubmit }: ReviewSectionProps) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isAuthenticated) {
      setMessage('Please log in to submit a review')
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch(`/api/plugins/${pluginId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Review submitted successfully!')
        setRating(5)
        setComment('')
        onReviewSubmit?.(rating, comment)
        // Refresh page to show new review
        setTimeout(() => window.location.reload(), 1500)
      } else {
        setMessage(data.error || 'Failed to submit review')
      }
    } catch (err) {
      setMessage('An error occurred')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div style={{ maxWidth: '800px' }}>
      {isAuthenticated && (
        <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '40px' }}>
          <h3>Write a Review</h3>

          {message && (
            <div
              style={{
                padding: '10px',
                marginBottom: '15px',
                borderRadius: '4px',
                backgroundColor: message.includes('successfully') ? '#d4edda' : '#f8d7da',
                color: message.includes('successfully') ? '#155724' : '#721c24',
              }}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="rating">Rating</label>
              <select
                id="rating"
                value={rating}
                onChange={(e) => setRating(parseInt(e.target.value))}
                style={{
                  display: 'block',
                  width: '100%',
                  marginTop: '8px',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                }}
              >
                <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                <option value={4}>⭐⭐⭐⭐ Good</option>
                <option value={3}>⭐⭐⭐ Average</option>
                <option value={2}>⭐⭐ Poor</option>
                <option value={1}>⭐ Terrible</option>
              </select>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="comment">Comment (optional)</label>
              <textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts about this plugin..."
                rows={4}
                style={{
                  display: 'block',
                  width: '100%',
                  marginTop: '8px',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '10px 20px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <h3>Reviews ({reviews.length})</h3>

      {reviews.length === 0 ? (
        <p style={{ color: '#666' }}>No reviews yet. Be the first to review this plugin!</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {reviews.map((review) => (
            <div key={review.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 'bold' }}>{'⭐'.repeat(review.rating)}</p>
                  <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                    {review.email} • {new Date(review.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span style={{ color: '#007bff', cursor: 'pointer', fontSize: '14px' }}>👍 {review.helpful_count}</span>
              </div>
              {review.comment && <p style={{ margin: '10px 0 0 0', lineHeight: '1.5' }}>{review.comment}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
