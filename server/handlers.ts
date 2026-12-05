import { prisma } from './db.js'
import { getEarthquakeOverview } from './earthquakeService.js'

export interface ApiResult {
  status: number
  body: unknown
}

export async function handleHealth(): Promise<ApiResult> {
  try {
    await prisma.$queryRaw`SELECT 1`
    return { status: 200, body: { status: 'ok', database: 'connected' } }
  } catch (error) {
    console.error('[API] Health check gagal:', error)
    return { status: 503, body: { status: 'error', database: 'disconnected' } }
  }
}

export async function handleTsunamiEvents(): Promise<ApiResult> {
  try {
    const events = await prisma.tsunamiEvent.findMany({ orderBy: { year: 'desc' } })
    return { status: 200, body: events }
  } catch (error) {
    console.error('[API] Gagal membaca arsip tsunami:', error)
    return {
      status: 503,
      body: { error: 'Data arsip tsunami belum dapat diakses. Periksa koneksi PostgreSQL.' },
    }
  }
}

export async function handleEarthquakes(forceRefresh: boolean): Promise<ApiResult> {
  try {
    const overview = await getEarthquakeOverview(forceRefresh)
    return { status: 200, body: overview }
  } catch (error) {
    console.error('[API] Gagal memuat data gempa:', error)
    return {
      status: 503,
      body: {
        error: 'Data gempa belum dapat dimuat. Pastikan PostgreSQL aktif dan server dapat mengakses Data Terbuka BMKG.',
      },
    }
  }
}

export function toJsonResponse(result: ApiResult): Response {
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}
