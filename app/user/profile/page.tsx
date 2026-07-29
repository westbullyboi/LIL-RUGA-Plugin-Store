'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface User {
  id: string
  email: string
  role: string
}

interface Developer {
  id: string
  company_name: string
  website?: string
  bio?: string
  verified: boolean
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [developer, setDeveloper] = useState<Developer | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/user/profile')
      const data = await response.json()

      if (data.success) {
        setUser(data.data.user)
        setDeveloper(data.data.developer)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>
  if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>{error}</div>
  if (!user) return <div style={{ padding: '20px', textAlign: 'center' }}>User not found</div>

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>My Profile</h1>

      <div style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '8px', marginBottom: '30px' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#666', marginBottom: '5px' }}>Email</label>
          <p style={{ margin: 0, fontSize: '18px' }}>{user.email}</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#666', marginBottom: '5px' }}>Account Type</label>
          <p style={{ margin: 0, fontSize: '18px' }}>
            {user.role === 'developer' ? '🎹 Plugin Developer' : '👤 User'}
          </p>
        </div>

        {developer && (
          <>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', color: '#666', marginBottom: '5px' }}>Company</label>
              <p style={{ margin: 0, fontSize: '18px' }}>
                {developer.company_name}
                {developer.verified && ' ✓ Verified'}
              </p>
            </div>

            {developer.website && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#666', marginBottom: '5px' }}>Website</label>
                <a href={developer.website} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff' }}>
                  {developer.website}
                </a>
              </div>
            )}

            {developer.bio && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#666', marginBottom: '5px' }}>Bio</label>
                <p style={{ margin: 0 }}>{developer.bio}</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '40px' }}>
        <Link href="/user/downloads">
          <button
            style={{
              width: '100%',
              padding: '15px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              textAlign: 'center',
            }}
          >
            📥 My Downloads
          </button>
        </Link>

        <Link href="/user/purchases">
          <button
            style={{
              width: '100%',
              padding: '15px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              textAlign: 'center',
            }}
          >
            🛒 Purchase History
          </button>
        </Link>
      </div>

      {user.role === 'developer' && (
        <Link href="/dashboard">
          <button
            style={{
              width: '100%',
              padding: '15px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            🎹 Developer Dashboard
          </button>
        </Link>
      )}
    </div>
  )
}
