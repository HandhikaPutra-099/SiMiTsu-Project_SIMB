import { createHash } from 'node:crypto'
import { prisma } from './db.js'

const BMKG_LATEST_URL = 'https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json'
const BMKG_M5_URL = 'https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json'
const BMKG_FELT_URL = 'https://data.bmkg.go.id/DataMKG/TEWS/gempadirasakan.json'
const BMKG_SOURCE_URL = 'https://data.bmkg.go.id/gempabumi/'
const SYNC_KEY = 'BMKG_EARTHQUAKES'
const CACHE_TTL_MS = 60_000
// Membatasi tombol Muat Ulang agar tidak melewati batas 60 permintaan/menit/IP BMKG.
const MIN_UPSTREAM_INTERVAL_MS = 15_000

let cachedOverview: any = null
let lastSuccessfulFetchAt = 0
let inFlightSync: Promise<any> | null = null

function toArray(payload: any): any[] {
  const value = payload?.Infogempa?.gempa
  if (Array.isArray(value)) return value
  return value ? [value] : []
}

function parseNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null
  const parsed = Number.parseFloat(String(value).replace(',', '.'))
  return Number.isFinite(parsed) ? parsed : null
}

function normalizeEarthquake(raw: any, flags: { isLatest: boolean; isM5Plus: boolean; isFelt: boolean }) {
  const coordinateParts = String(raw?.Coordinates ?? '').split(',')
  const latitude = parseNumber(coordinateParts[0])
  const longitude = parseNumber(coordinateParts[1])
  const occurredAt = raw?.DateTime ? new Date(raw.DateTime) : null
  const validOccurredAt = occurredAt && !Number.isNaN(occurredAt.getTime()) ? occurredAt : null
  const magnitude = parseNumber(raw?.Magnitude)
  const identity = [raw?.DateTime, raw?.Coordinates, raw?.Magnitude, raw?.Wilayah].join('|')
  const id = createHash('sha256').update(identity).digest('hex')

  if (magnitude === null || !raw?.Wilayah) return null

  return {
    id,
    date: String(raw?.Tanggal ?? 'Tanggal tidak tersedia'),
    time: String(raw?.Jam ?? 'Waktu tidak tersedia'),
    occurredAt: validOccurredAt,
    magnitude,
    depthKm: parseNumber(raw?.Kedalaman),
    latitude,
    longitude,
    latitudeLabel: String(raw?.Lintang ?? '-'),
    longitudeLabel: String(raw?.Bujur ?? '-'),
    region: String(raw.Wilayah),
    tsunamiPotential: String(raw?.Potensi ?? 'Tidak ada keterangan'),
    felt: String(raw?.Dirasakan ?? '-'),
    shakemap: raw?.Shakemap ? String(raw.Shakemap) : null,
    isLatest: flags.isLatest,
    isM5Plus: flags.isM5Plus,
    isFelt: flags.isFelt,
    rawData: raw,
  }
}

async function fetchBmkgJson(url: string) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(12_000),
  })

  if (!response.ok) {
    throw new Error(`BMKG mengembalikan HTTP ${response.status}`)
  }

  return response.json()
}

async function readDatabaseOverview(stale = false) {
  const [latest, significant, felt, sync] = await Promise.all([
    prisma.earthquake.findFirst({
      where: { isLatest: true },
      orderBy: [{ occurredAt: 'desc' }, { updatedAt: 'desc' }],
    }),
    prisma.earthquake.findMany({
      where: { isM5Plus: true },
      orderBy: [{ occurredAt: 'desc' }, { updatedAt: 'desc' }],
      take: 15,
    }),
    prisma.earthquake.findMany({
      where: { isFelt: true },
      orderBy: [{ occurredAt: 'desc' }, { updatedAt: 'desc' }],
      take: 15,
    }),
    prisma.dataSync.findUnique({ where: { key: SYNC_KEY } }),
  ])

  if (!latest && significant.length === 0 && felt.length === 0) return null

  return {
    latest,
    significant,
    felt,
    fetchedAt: sync?.fetchedAt?.toISOString() ?? latest?.updatedAt?.toISOString() ?? null,
    source: 'Data Terbuka BMKG',
    sourceUrl: BMKG_SOURCE_URL,
    stale,
    servedFromCache: true,
  }
}

async function syncFromBmkg() {
  const [latestPayload, m5Payload, feltPayload] = await Promise.all([
    fetchBmkgJson(BMKG_LATEST_URL),
    fetchBmkgJson(BMKG_M5_URL),
    fetchBmkgJson(BMKG_FELT_URL),
  ])

  const merged = new Map<string, any>()

  // Satu kejadian dapat muncul di lebih dari satu feed BMKG. Gabungkan penandanya
  // agar status terbaru, M5+, dan dirasakan tidak saling menimpa.
  function addEvents(rawEvents: any[], flags: { isLatest: boolean; isM5Plus: boolean; isFelt: boolean }) {
    for (const raw of rawEvents) {
      const event = normalizeEarthquake(raw, flags)
      if (!event) continue

      const previous = merged.get(event.id)
      merged.set(event.id, {
        ...previous,
        ...event,
        tsunamiPotential: event.tsunamiPotential !== 'Tidak ada keterangan'
          ? event.tsunamiPotential
          : previous?.tsunamiPotential ?? event.tsunamiPotential,
        felt: event.felt !== '-'
          ? event.felt
          : previous?.felt ?? event.felt,
        shakemap: event.shakemap ?? previous?.shakemap ?? null,
        isLatest: Boolean(previous?.isLatest || event.isLatest),
        isM5Plus: Boolean(previous?.isM5Plus || event.isM5Plus),
        isFelt: Boolean(previous?.isFelt || event.isFelt),
      })
    }
  }

  addEvents(toArray(latestPayload), { isLatest: true, isM5Plus: false, isFelt: false })
  addEvents(toArray(m5Payload), { isLatest: false, isM5Plus: true, isFelt: false })
  addEvents(toArray(feltPayload), { isLatest: false, isM5Plus: false, isFelt: true })

  const events = Array.from(merged.values())
  const fetchedAt = new Date()

  await prisma.$transaction(async (tx) => {
    // Data lama tetap menjadi arsip, tetapi penanda feed aktif diperbarui dari BMKG.
    await tx.earthquake.updateMany({
      where: { OR: [{ isLatest: true }, { isM5Plus: true }, { isFelt: true }] },
      data: { isLatest: false, isM5Plus: false, isFelt: false },
    })

    for (const event of events) {
      const { id, ...data } = event
      await tx.earthquake.upsert({
        where: { id },
        create: { id, ...data },
        update: data,
      })
    }

    await tx.dataSync.upsert({
      where: { key: SYNC_KEY },
      create: { key: SYNC_KEY, fetchedAt },
      update: { fetchedAt },
    })
  })

  return readDatabaseOverview(false)
}

export async function getEarthquakeOverview(forceRefresh = false) {
  const age = Date.now() - lastSuccessfulFetchAt

  if (cachedOverview && ((!forceRefresh && age < CACHE_TTL_MS) || (forceRefresh && age < MIN_UPSTREAM_INTERVAL_MS))) {
    return { ...cachedOverview, servedFromCache: true }
  }

  if (inFlightSync) return inFlightSync

  inFlightSync = (async () => {
    try {
      const overview = await syncFromBmkg()
      if (!overview) throw new Error('BMKG belum mengembalikan data gempa.')
      cachedOverview = overview
      lastSuccessfulFetchAt = Date.now()
      return overview
    } catch (error) {
      console.error('[BMKG] Sinkronisasi gagal:', error)
      const databaseOverview = await readDatabaseOverview(true)
      if (databaseOverview) {
        cachedOverview = databaseOverview
        lastSuccessfulFetchAt = Date.now()
        return databaseOverview
      }
      throw error
    } finally {
      inFlightSync = null
    }
  })()

  return inFlightSync
}
