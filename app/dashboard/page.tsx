'use client'

import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1>Developer Dashboard</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '30px' }}>
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>My Plugins</h2>
          <p>Manage your published plugins, upload new versions, and track downloads.</p>
          <Link href="/dashboard/plugins">
            <button style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
              View My Plugins
            </button>
          </Link>
        </div>

        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>Publish New Plugin</h2>
          <p>Create a new plugin listing and upload your VST3 or AU files.</p>
          <Link href="/dashboard/plugins/new">
            <button style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>
              Create Plugin
            </button>
          </Link>
        </div>

        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>Analytics</h2>
          <p>Track plugin downloads, ratings, and user reviews.</p>
          <button disabled style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#ccc', color: '#666', border: 'none', cursor: 'not-allowed' }}>
            Coming Soon
          </button>
        </div>

        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
          <h2>Payments</h2>
          <p>View earnings from paid plugins and withdraw revenue.</p>
          <button disabled style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#ccc', color: '#666', border: 'none', cursor: 'not-allowed' }}>
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  )
}
