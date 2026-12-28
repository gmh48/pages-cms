import { waitUntil } from '@vercel/functions'
import '../database.mjs'
import app from '../dist/server/server.js'

export default { fetch: (request) => app.fetch(request, waitUntil) }
