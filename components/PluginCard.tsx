import Link from 'next/link'

interface PluginCardProps {
  id: string
  name: string
  description: string
  format: string
  price: number
  free: boolean
  downloads: number
  averageRating: number
  thumbnailUrl?: string
}

export function PluginCard({
  id,
  name,
  description,
  format,
  price,
  free,
  downloads,
  averageRating,
  thumbnailUrl,
}: PluginCardProps) {
  return (
    <Link href={`/plugins/${id}`}>
      <div
        style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '15px',
          cursor: 'pointer',
          transition: 'transform 0.2s, box-shadow 0.2s',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)'
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={name}
            style={{
              width: '100%',
              height: '150px',
              objectFit: 'cover',
              borderRadius: '4px',
              marginBottom: '10px',
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '150px',
              backgroundColor: '#f0f0f0',
              borderRadius: '4px',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#999',
            }}
          >
            No Image
          </div>
        )}

        <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#333' }}>{name}</h3>

        <p
          style={{
            margin: '0 0 10px 0',
            fontSize: '14px',
            color: '#666',
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical' as any,
          }}
        >
          {description}
        </p>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', fontSize: '12px', color: '#666' }}>
          <span style={{ backgroundColor: '#f0f0f0', padding: '4px 8px', borderRadius: '4px' }}>{format}</span>
          <span style={{ backgroundColor: '#f0f0f0', padding: '4px 8px', borderRadius: '4px' }}>
            ⭐ {averageRating.toFixed(1)} ({downloads} downloads)
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '10px',
            borderTop: '1px solid #e0e0e0',
          }}
        >
          <span
            style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: free ? '#28a745' : '#007bff',
            }}
          >
            {free ? 'Free' : `$${price}`}
          </span>
          <button
            style={{
              padding: '6px 12px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
            }}
          >
            {free ? 'Download' : 'Buy'}
          </button>
        </div>
      </div>
    </Link>
  )
}
