import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/auth/middleware'
import { query } from '@/lib/db/client'
import { getStorageProvider } from '@/lib/storage/s3'

export const dynamic = 'force-dynamic'

async function handler(
  req: AuthenticatedRequest,
  { params }: { params: { id: string } }
) {
  if (req.method !== 'POST') {
    return NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
  }

  try {
    const pluginId = params.id

    // Verify plugin ownership
    const pluginResult = await query(
      `SELECT p.developer_id, d.user_id, p.name
       FROM plugins p
       JOIN developers d ON p.developer_id = d.id
       WHERE p.id = $1`,
      [pluginId]
    )

    if (pluginResult.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Plugin not found' },
        { status: 404 }
      )
    }

    const plugin = pluginResult.rows[0]

    if (plugin.user_id !== req.user?.userId && req.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    // Parse multipart form data
    const formData = await req.formData()
    const file = formData.get('file') as File
    const version = (formData.get('version') as string) || '1.0.0'
    const releaseNotes = (formData.get('releaseNotes') as string) || ''

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'File is required' },
        { status: 400 }
      )
    }

    // Validate file type
    const filename = file.name.toLowerCase()
    const isVST3 = filename.endsWith('.vst3')
    const isAU = filename.endsWith('.component')

    if (!isVST3 && !isAU) {
      return NextResponse.json(
        { success: false, error: 'File must be .vst3 or .component format' },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Generate storage key
    const timestamp = Date.now()
    const storageKey = `${pluginId}/${timestamp}_${file.name}`

    // Upload file
    const storage = getStorageProvider()
    const fileUrl = await storage.uploadFile(storageKey, buffer)

    // Create plugin version record
    const versionResult = await query(
      `INSERT INTO plugin_versions (plugin_id, version, file_url, file_size, release_notes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [pluginId, version, fileUrl, buffer.length, releaseNotes]
    )

    return NextResponse.json(
      {
        success: true,
        data: versionResult.rows[0],
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('File upload error:', error)
    return NextResponse.json(
      { success: false, error: 'File upload failed' },
      { status: 500 }
    )
  }
}

export const POST = withAuth(handler as any)
