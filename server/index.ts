import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { prisma } from './db.js'
import { handleEarthquakes, handleHealth, handleTsunamiEvents } from './handlers.js'

const app = express()
const port = Number(process.env.PORT ?? 3001)
const allowedOrigins = (process.env.CLIENT_ORIGIN ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(cors({
  origin(origin, callback) {
    // Mengizinkan request tanpa Origin untuk health check atau pemanggilan server-ke-server.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
    return callback(new Error('Origin tidak diizinkan oleh konfigurasi CLIENT_ORIGIN.'))
  },
}))
app.use(express.json())

app.get('/api/health', async (_req, res) => {
  const result = await handleHealth()
  res.status(result.status).json(result.body)
})

app.get('/api/tsunami-events', async (_req, res) => {
  const result = await handleTsunamiEvents()
  res.status(result.status).json(result.body)
})

app.get('/api/earthquakes', async (req, res) => {
  const forceRefresh = req.query.refresh === '1'
  const result = await handleEarthquakes(forceRefresh)
  res.status(result.status).json(result.body)
})

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[API] Error:', error)
  res.status(500).json({ error: 'Terjadi kesalahan pada server SiMiTsu.' })
})

const server = app.listen(port, () => {
  console.log(`SiMiTsu API berjalan di http://localhost:${port}`)
})

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
