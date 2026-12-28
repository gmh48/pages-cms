import './database.mjs'
import { migratePackage } from 'pagescms/migrate'

if (process.env.VERCEL_ENV === 'production') {
  if (!process.env.PAGESCMS_DATABASE_URL?.startsWith('libsql://') || !process.env.DATABASE_AUTH_TOKEN) {
    throw new Error('Set PAGESCMS_DATABASE_URL and DATABASE_AUTH_TOKEN in Vercel Production')
  }
  await migratePackage({ target: 'node' })
}
