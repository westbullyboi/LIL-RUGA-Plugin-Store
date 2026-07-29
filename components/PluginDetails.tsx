interface PluginDetailsProps {
  id: string
  name: string
  description: string
  format: string
  version: string
  price: number
  free: boolean
  published: boolean
  downloads: number
  averageRating: number
  createdAt: string
  companyName?: string
  demoUrl?: string
  thumbnailUrl?: string
}

export function PluginDetails({
  id,
  name,
  description,
  format,
  version,
  price,
  free,
  downloads,
  averageRating,
  createdAt,
  companyName,
  demoUrl,
  thumbnailUrl,
}: PluginDetailsProps) {
  return (
    <div style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '8px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '40px', marginBottom: '40px' }}>
        {/* Thumbnail */}
        <div>
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt={name}
              style={{
                width: '100%',
                borderRadius: '8px',
                objectFit: 'cover',
                aspectRatio: '1',
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '300px',
                backgroundColor: '#e0e0e0',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999',
              }}
            >
              No Image Available
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>{name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px', fontSize: '16px', color: '#666' }}>
            <span>⭐ {averageRating.toFixed(1)}/5</span>
            <span>📥 {downloads} downloads</span>
            <span>v{version}</span>
            <span>{format}</span>
          </div>

          {companyName && (
            <p style={{ color: '#666', marginBottom: '20px' }}>
              <strong>Developer:</strong> {companyName}
            </p>
          )}

          {demoUrl && (
            <div style={{ marginBottom: '20px' }}>
              <a href={demoUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>
                ▶ Listen to Demo
              </a>
            </div>
          )}

          <div style={{ marginBottom: '30px', lineHeight: '1.6' }}>
            <h3>Description</h3>
            <p>{description}</p>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {free ? (
              <button
                style={{
                  padding: '12px 30px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold',
                }}
              >
                📥 Download
              </button>
            ) : (
              <button
                style={{
                  padding: '12px 30px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold',
                }}
              >
                💳 Buy - ${price}
              </button>
            )}

            <button
              style={{
                padding: '12px 30px',
                backgroundColor: '#f0f0f0',
                color: '#333',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
              }}
            >
              ❤️ Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', borderTop: '1px solid #ddd', paddingTop: '30px' }}>
        <div>
          <h3>System Requirements</h3>
          <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
            <li>Format: {format}</li>
            <li>Version: {version}</li>
            {format === 'AU' && <li>macOS 10.5 or later</li>}
            {format === 'VST3' && <li>Windows 7+ or macOS 10.5+</li>}
          </ul>
        </div>

        <div>
          <h3>Support & Documentation</h3>
          <p style={{ marginTop: '10px' }}>
            Visit the developer&apos;s website or contact support for help with installation and troubleshooting.
          </p>
        </div>
      </div>
    </div>
  )
}
