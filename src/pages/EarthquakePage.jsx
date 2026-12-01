import { useCallback, useEffect, useMemo, useState } from 'react'
import { ExternalLink, Map, RefreshCw, RadioTower, TriangleAlert, Clock3 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { fetchEarthquakeOverview } from '../data/apiClient'

const BMKG_PAGE_URL = 'https://data.bmkg.go.id/gempabumi/'
const AUTO_REFRESH_MS = 65_000

function formatFetchedAt(value) {
  if (!value) return 'belum tersedia'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'belum tersedia'
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'medium',
    timeZone: 'Asia/Jakarta',
  }).format(date) + ' WIB'
}

function eventDateLabel(event) {
  if (!event) return 'Waktu kejadian tidak tersedia'
  return `${event.date} • ${event.time}`
}

function cleanFeltDescription(value) {
  if (!value || value === '-') return ''
  return String(value).replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').trim()
}

function focusMap(navigate, event) {
  if (event?.latitude == null || event?.longitude == null) return

  const query = new URLSearchParams({
    lat: String(event.latitude),
    lng: String(event.longitude),
    mag: String(event.magnitude),
    region: event.region,
    date: `${event.date} ${event.time}`,
  })

  navigate(`/peta?${query.toString()}`)
}

function DetailTile({ label, value }) {
  return (
    <div className="simitsu-card-hover rounded-xl border border-[#1e293b] bg-[#0a0e1a] p-4">
      <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748b] mb-1">{label}</p>
      <p className="break-words text-sm font-bold text-white">{value || '—'}</p>
    </div>
  )
}

function EarthquakeListItem({ event, type, onSelect }) {
  const feltText = cleanFeltDescription(event.felt)

  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      className="simitsu-card-hover flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#1e293b] bg-[#0a0e1a] p-4 text-left hover:border-[#0ea5e9]/50 hover:bg-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
    >
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-white">{event.region}</span>
        <span className="mt-1 block truncate font-mono text-[11px] text-[#94a3b8]">
          {eventDateLabel(event)} • Kedalaman {event.depthKm ?? '—'} km
        </span>
        {type === 'felt' && feltText && (
          <span className="mt-2 block line-clamp-2 text-xs leading-relaxed text-[#86efac]">
            Dirasakan: {feltText}
          </span>
        )}
      </span>
      <span className="simitsu-card-icon shrink-0 rounded-lg border border-[#0ea5e9]/30 bg-[#0ea5e9]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#38bdf8]">
        M {event.magnitude.toFixed(1)}
      </span>
    </button>
  )
}

export default function EarthquakePage() {
  const navigate = useNavigate()
  const [overview, setOverview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [activeList, setActiveList] = useState('felt')

  const refreshOverview = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true)
    setError('')
    try {
      const data = await fetchEarthquakeOverview({ refresh: isManual })
      setOverview(data)
    } catch (loadError) {
      setError(loadError.message || 'Gagal memuat data gempa.')
    } finally {
      setLoading(false)
      if (isManual) setRefreshing(false)
    }
  }, [])

  // Inisialisasi awal tanpa cascading sync setState
  useEffect(() => {
    let active = true
    fetchEarthquakeOverview({ refresh: false })
      .then((data) => {
        if (active) {
          setOverview(data)
          setError('')
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError.message || 'Gagal memuat data gempa.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  // Auto-refresh interval melewati backend rate-limiter
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      refreshOverview(false)
    }, AUTO_REFRESH_MS)
    return () => window.clearInterval(intervalId)
  }, [refreshOverview])

  const latest = overview?.latest
  const felt = useMemo(() => overview?.felt?.slice(0, 5) ?? [], [overview])
  const significant = useMemo(() => overview?.significant?.slice(0, 5) ?? [], [overview])
  const visibleEvents = activeList === 'felt' ? felt : significant
  const latestFelt = cleanFeltDescription(latest?.felt)
  const latestNote = latest?.tsunamiPotential && latest.tsunamiPotential !== 'Tidak ada keterangan'
    ? latest.tsunamiPotential
    : 'Belum ada keterangan tambahan dari BMKG.'

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-[#1e293b]/70 pb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0ea5e9]">
              DATA TERBUKA BMKG / INATEWS
            </span>
            <span className="h-px w-8 bg-[#1e293b]" aria-hidden="true" />
            <RadioTower className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Informasi Gempa Bumi Terkini
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          <div className="text-right sm:text-left">
            <span className="text-[11px] font-mono text-[#64748b] block uppercase">Pembaruan Data</span>
            <span className="text-xs font-medium text-[#cbd5e1]">
              {formatFetchedAt(overview?.fetchedAt)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => refreshOverview(true)}
            disabled={loading || refreshing}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#1e293b] bg-[#111827] hover:bg-[#1a2234] text-xs font-semibold text-white transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{refreshing ? 'Menghubungkan...' : 'Muat Ulang'}</span>
          </button>
        </div>
      </header>

      {overview?.stale && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#f97316]/30 bg-[#f97316]/10 p-4 text-xs sm:text-sm text-[#fed7aa]">
          <TriangleAlert className="mt-0.5 w-4 h-4 shrink-0 text-[#f97316]" aria-hidden="true" />
          <span>Koneksi hulu ke BMKG sementara tidak dapat diakses. Informasi di bawah adalah arsip sinkronisasi terakhir yang tersimpan di basis data lokal SiMiTsu.</span>
        </div>
      )}

      {error && !overview && (
        <div className="mb-8 rounded-xl border border-[#ef4444]/30 bg-[#ef4444]/10 p-5 text-sm text-[#fca5a5]">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => refreshOverview(true)}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 text-white"
          >
            Coba hubungkan kembali
          </button>
        </div>
      )}

      {/* Main Grid: Latest Earthquake vs Monitored Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Latest Earthquake Hero Display */}
        <section
          aria-labelledby="latest-eq-title"
          className="lg:col-span-7 bg-[#111827] border border-[#1e293b] rounded-xl p-6 sm:p-7 shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className="font-mono text-xs font-bold text-[#22c55e] tracking-wider uppercase flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                Gempa Terbaru Tercatat BMKG
              </span>
              <span className="font-mono text-xs text-[#64748b]">
                {latest ? eventDateLabel(latest) : 'Memuat data...'}
              </span>
            </div>

            {latest ? (
              <>
                <div className="mb-4">
                  <div className="text-5xl sm:text-6xl font-extrabold font-mono text-[#0ea5e9] tracking-tight mb-2">
                    M {latest.magnitude.toFixed(1)}
                  </div>
                  <h2 id="latest-eq-title" className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {latest.region}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed mb-6">
                  Kejadian gempa terbaru dari feed resmi BMKG. Magnitudo mengukur energi sumber gempa, bukan otomatis tingkat kerusakan di daratan.
                </p>

                {/* 3 Detail Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                  <DetailTile label="Kedalaman Hiposentrum" value={latest.depthKm == null ? '—' : `${latest.depthKm} km`} />
                  <DetailTile label="Koordinat Episentrum" value={`${latest.latitudeLabel}, ${latest.longitudeLabel}`} />
                  <DetailTile label="Keterangan BMKG" value={latestNote} />
                </div>

                {/* Felt Areas Box */}
                <div className="simitsu-card-hover rounded-xl border border-[#1e293b] bg-[#0a0e1a] p-4 mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#0ea5e9] block mb-1">
                    Wilayah yang Melaporkan Guncangan (MMI)
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-white leading-relaxed">
                    {latestFelt || 'Belum ada laporan intensitas guncangan dirasakan pada data gempa ini.'}
                  </p>
                </div>

                {latest.shakemap && (
                  <div className="mb-6">
                    <a
                      href={`https://static.bmkg.go.id/${encodeURIComponent(latest.shakemap)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38bdf8] underline decoration-dotted underline-offset-4 hover:text-white"
                    >
                      <span>Lihat Peta Guncangan (Shakemap) BMKG</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </>
            ) : (
              <div className="py-20 text-center text-sm text-[#64748b]">
                {loading ? 'Menghubungkan ke server BMKG...' : 'Data gempa terbaru belum tersedia.'}
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-6 border-t border-[#1e293b] flex flex-wrap items-center justify-between gap-4">
            <a
              href={BMKG_PAGE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#94a3b8] hover:text-white transition-colors"
            >
              <span>Verifikasi di InaTEWS BMKG</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => focusMap(navigate, latest)}
              disabled={!latest || latest.latitude == null || latest.longitude == null}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0ea5e9] hover:bg-[#38bdf8] text-[#0a0e1a] text-xs font-bold transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
            >
              <Map className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tampilkan Episentrum di Peta</span>
            </button>
          </div>
        </section>

        {/* Right Column: Tabbed Lists (Dirasakan vs M5.0+) */}
        <section
          aria-labelledby="list-title"
          className="lg:col-span-5 bg-[#111827] border border-[#1e293b] rounded-xl p-5 sm:p-6 shadow-xl"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 id="list-title" className="text-base font-bold text-white">
              Pantauan Daftar Gempa
            </h2>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#64748b]">
              <Clock3 className="w-3 h-3 text-[#22c55e]" aria-hidden="true" />
              Otomatis 1 mnt
            </span>
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 gap-1.5 bg-[#0a0e1a] p-1 rounded-lg border border-[#1e293b] mb-4">
            <button
              type="button"
              onClick={() => setActiveList('felt')}
              className={`py-2 px-3 rounded-md text-xs font-bold transition-colors ${activeList === 'felt'
                ? 'bg-[#1a2234] text-white shadow-sm'
                : 'text-[#94a3b8] hover:text-white'
                }`}
            >
              Dirasakan ({overview?.felt?.length ?? 0})
            </button>
            <button
              type="button"
              onClick={() => setActiveList('m5')}
              className={`py-2 px-3 rounded-md text-xs font-bold transition-colors ${activeList === 'm5'
                ? 'bg-[#1a2234] text-white shadow-sm'
                : 'text-[#94a3b8] hover:text-white'
                }`}
            >
              Magnitudo M5.0+ ({overview?.significant?.length ?? 0})
            </button>
          </div>

          <p className="text-xs text-[#94a3b8] leading-relaxed mb-4">
            {activeList === 'felt'
              ? 'Daftar peristiwa gempa yang dirasakan getarannya oleh warga menurut laporan resmi BMKG.'
              : 'Daftar gempa berkekuatan M 5.0 atau lebih yang terekam jejaring sensor seismometer BMKG.'}
          </p>

          {/* List */}
          <div className="space-y-2.5">
            {visibleEvents.map((event) => (
              <EarthquakeListItem
                key={event.id}
                event={event}
                type={activeList}
                onSelect={(selectedEvent) => focusMap(navigate, selectedEvent)}
              />
            ))}

            {!loading && visibleEvents.length === 0 && (
              <div className="p-8 text-center text-xs text-[#64748b] border border-dashed border-[#1e293b] rounded-lg">
                Tidak ada data gempa yang ditemukan.
              </div>
            )}
          </div>

          <p className="mt-4 text-[11px] text-[#64748b] leading-normal border-t border-[#1e293b] pt-3">
            Pilih gempa di atas untuk menampilkan titik episentrum pada Peta Spasial.
          </p>
        </section>
      </div>
    </main>
  )
}
