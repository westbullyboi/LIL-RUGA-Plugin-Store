'use client'

import { useState, useEffect } from 'react'
import { SearchBar } from '@/components/SearchBar'
import { PluginFilter, FilterValues } from '@/components/PluginFilter'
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

export default function PluginsPage() {
  const [plugins, setPlugins] = useState<Plugin[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<FilterValues>({ format: '', priceMin: 0, priceMax: 99999 })
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [limit] = useState(12)

  useEffect(() => {
    fetchPlugins()
  }, [search, filters, sort, page])

  const fetchPlugins = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (filters.format) params.append('format', filters.format)
      params.append('priceMin', filters.priceMin.toString())
      params.append('priceMax', filters.priceMax.toString())
      params.append('sort', sort)
      params.append('page', page.toString())
      params.append('limit', limit.toString())

      const response = await fetch(`/api/catalog?${params}`)
      const data = await response.json()

      if (data.success) {
        setPlugins(data.data.data)
        setTotal(data.data.total)
      } else {
        setError(data.error || 'Failed to load plugins')
      }
    } catch (err) {
      setError('Failed to load plugins')
    } finally {
      setLoading(false)
    }
  }

  const pages = Math.ceil(total / limit)

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
      <h1>Plugin Store</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Discover and download professional DAW plugins in VST3 and AU formats.
      </p>

      <SearchBar onSearch={setSearch} />

      {error && (
        <div style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '12px', borderRadius: '4px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '30px' }}>
        <div>
          <PluginFilter
            onFilterChange={setFilters}
            onSortChange={setSort}
          />
        </div>

        <div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '50px' }}>Loading plugins...</div>
          ) : plugins.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px' }}>
              <p>No plugins found. Try adjusting your filters or search query.</p>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                  gap: '20px',
                  marginBottom: '40px',
                }}
              >
                {plugins.map((plugin) => (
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

              {/* Pagination */}
              {pages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '40px' }}>
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: page === 1 ? '#ccc' : '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: page === 1 ? 'not-allowed' : 'pointer',
                    }}
                  >
                    Previous
                  </button>

                  {Array.from({ length: Math.min(5, pages) }, (_, i) => {
                    const pageNum = i + 1
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        style={{
                          padding: '8px 12px',
                          backgroundColor: pageNum === page ? '#007bff' : '#f0f0f0',
                          color: pageNum === page ? 'white' : '#333',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        {pageNum}
                      </button>
                    )
                  })}

                  <button
                    onClick={() => setPage(Math.min(pages, page + 1))}
                    disabled={page === pages}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: page === pages ? '#ccc' : '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: page === pages ? 'not-allowed' : 'pointer',
                    }}
                  >
                    Next
                  </button>
                </div>
              )}

              <div style={{ textAlign: 'center', marginTop: '20px', color: '#666', fontSize: '14px' }}>
                Showing {(page - 1) * limit + 1} to {Math.min(page * limit, total)} of {total} plugins
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
