import { query } from './client'
import { dbSchema } from './schema'

export async function runMigrations() {
  try {
    console.log('Running database migrations...')

    const statements = dbSchema.split(';').filter(s => s.trim())

    for (const statement of statements) {
      if (statement.trim()) {
        await query(statement)
        console.log('✓ Migration executed')
      }
    }

    console.log('✓ All migrations completed successfully')
  } catch (error) {
    console.error('Migration error:', error)
    throw error
  }
}

// Run migrations if this file is executed directly
if (require.main === module) {
  runMigrations()
    .then(() => {
      console.log('Migrations complete')
      process.exit(0)
    })
    .catch((error) => {
      console.error('Migration failed:', error)
      process.exit(1)
    })
}
