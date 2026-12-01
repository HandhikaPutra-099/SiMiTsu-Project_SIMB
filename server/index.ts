import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { prisma } from './db'
import { getEarthquakeOverview } from './earthquakeService'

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
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({ status: 'ok', database: 'connected' })
  } catch (error) {
    console.error('[API] Health check gagal:', error)
    res.status(503).json({ status: 'error', database: 'disconnected' })
  }
})

app.get('/api/tsunami-events', async (_req, res) => {
  try {
    const events = await prisma.tsunamiEvent.findMany({ orderBy: { year: 'desc' } })
    res.json(events)
  } catch (error) {
    console.error('[API] Gagal membaca arsip tsunami:', error)
    res.status(503).json({ error: 'Data arsip tsunami belum dapat diakses. Periksa koneksi PostgreSQL.' })
  }
})

app.get('/api/earthquakes', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === '1'
    const overview = await getEarthquakeOverview(forceRefresh)
    res.json(overview)
  } catch (error) {
    console.error('[API] Gagal memuat data gempa:', error)
    res.status(503).json({
      error: 'Data gempa belum dapat dimuat. Pastikan PostgreSQL aktif dan server dapat mengakses Data Terbuka BMKG.',
    })
  }
})

app.use((error: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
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
