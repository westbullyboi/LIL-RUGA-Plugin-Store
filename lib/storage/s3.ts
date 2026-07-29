import fs from 'fs/promises'
import path from 'path'

export interface StorageProvider {
  uploadFile(key: string, data: Buffer): Promise<string>
  deleteFile(key: string): Promise<void>
  getSignedUrl(key: string): Promise<string>
}

// Local file storage (for development)
export class LocalStorageProvider implements StorageProvider {
  private basePath: string

  constructor(basePath: string = 'public/plugins') {
    this.basePath = basePath
  }

  async uploadFile(key: string, data: Buffer): Promise<string> {
    const fullPath = path.join(process.cwd(), this.basePath, key)
    const dir = path.dirname(fullPath)

    // Ensure directory exists
    await fs.mkdir(dir, { recursive: true })

    // Write file
    await fs.writeFile(fullPath, data)

    return `/plugins/${key}`
  }

  async deleteFile(key: string): Promise<void> {
    const fullPath = path.join(process.cwd(), this.basePath, key)
    await fs.unlink(fullPath)
  }

  async getSignedUrl(key: string): Promise<string> {
    return `/plugins/${key}`
  }
}

// S3 storage (for production)
export class S3StorageProvider implements StorageProvider {
  async uploadFile(key: string, data: Buffer): Promise<string> {
    // TODO: Implement AWS S3 integration
    throw new Error('S3 storage not yet implemented')
  }

  async deleteFile(key: string): Promise<void> {
    // TODO: Implement AWS S3 integration
    throw new Error('S3 storage not yet implemented')
  }

  async getSignedUrl(key: string): Promise<string> {
    // TODO: Implement AWS S3 integration
    throw new Error('S3 storage not yet implemented')
  }
}

// Factory function to get storage provider
export function getStorageProvider(): StorageProvider {
  const storageType = process.env.STORAGE_TYPE || 'local'

  if (storageType === 's3') {
    return new S3StorageProvider()
  }

  return new LocalStorageProvider()
}
