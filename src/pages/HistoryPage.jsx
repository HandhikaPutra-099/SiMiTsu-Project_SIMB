import { useState, useEffect, useMemo } from 'react'
import {
  Search,
  Calendar,
  X,
  ArrowUpDown,
  Eye,
} from 'lucide-react'
import { fetchTsunamiEvents } from '../data/apiClient'
import { getMagLabel } from '../data/tsunamiEvents'

export default function HistoryPage() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [dataError, setDataError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCause, setSelectedCause] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('all')
  const [sortOrder, setSortOrder] = useState('desc') // desc = latest year first
  const [selectedEvent, setSelectedEvent] = useState(null)

  useEffect(() => {
    let active = true
    async function loadData() {
      try {
        const data = await fetchTsunamiEvents()
        if (active) {
          setEvents(data)
          setDataError('')
        }
      } catch (err) {
        if (active) {
          console.error('Gagal memuat arsip tsunami:', err)
          setDataError(err.message || 'Gagal memuat data PostgreSQL.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }
    loadData()
    return () => {
      active = false
    }
  }, [])

  // Cause options
  const causesList = useMemo(() => {
    const set = new Set()
    events.forEach((ev) => {
      if (ev.cause) set.add(ev.cause)
    })
    return Array.from(set)
  }, [events])

  // Filtered & sorted events
  const filteredEvents = useMemo(() => {
    return events
      .filter((ev) => {
        // Search query
        const query = searchQuery.toLowerCase()
        const matchName = ev.name.toLowerCase().includes(query)
        const matchCause = ev.cause.toLowerCase().includes(query)
        const matchYear = String(ev.year).includes(query)
        if (searchQuery && !matchName && !matchCause && !matchYear) return false

        // Cause filter
        if (selectedCause !== 'all' && ev.cause !== selectedCause) return false

        // Period filter
        if (selectedPeriod === '2010+') return ev.year >= 2010
        if (selectedPeriod === '2000-2009') return ev.year >= 2000 && ev.year <= 2009
        if (selectedPeriod === '1990-1999') return ev.year >= 1990 && ev.year <= 1999
        if (selectedPeriod === 'pre-1990') return ev.year < 1990

        return true
      })
      .sort((a, b) => {
        return sortOrder === 'desc' ? b.year - a.year : a.year - b.year
      })
  }, [events, searchQuery, selectedCause, selectedPeriod, sortOrder])

  const getMagBadgeStyles = (mag) => {
    if (mag === null) {
      return 'bg-[#f97316]/10 text-[#f97316] border-[#f97316]/30'
    }
    if (mag >= 8.5) {
      return 'bg-[#ef4444]/15 text-[#fda4af] border-[#ef4444]/40'
    }
    if (mag >= 7.8) {
      return 'bg-[#ef4444]/10 text-[#fca5a5] border-[#ef4444]/30'
    }
    if (mag >= 7.0) {
      return 'bg-[#f59e0b]/10 text-[#fde68a] border-[#f59e0b]/30'
    }
    return 'bg-[#22c55e]/10 text-[#86efac] border-[#22c55e]/30'
  }

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <header className="mb-8 border-b border-[#1e293b]/70 pb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0ea5e9]">
              ARSIP SEJARAH BENCANA / POSTGRESQL
            </span>
            <span className="h-px w-8 bg-[#1e293b]" aria-hidden="true" />
            <Calendar className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Riwayat Tsunami Indonesia
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94a3b8] leading-relaxed">
            Arsip dokumentasi peristiwa tsunami di Nusantara dari tahun 1883 hingga era modern (sumber: BMKG, BNPB, NOAA NGDC).
          </p>
        </div>
      </header>

      {dataError && (
        <div className="mb-6 rounded-xl border border-[#ef4444]/30 bg-[#ef4444]/10 px-5 py-4 text-sm text-[#fca5a5]">
          {dataError}
        </div>
      )}

      {/* Filter and Search Toolbar */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#111827] border border-[#1e293b] shadow-xl mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              placeholder="Cari lokasi, tahun, atau pemicu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 bg-[#0a0e1a] border border-[#1e293b] rounded-lg text-xs text-white placeholder-[#64748b] focus:border-[#0ea5e9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-white p-0.5"
                aria-label="Hapus kata kunci pencarian"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Period Filter */}
          <div>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#0a0e1a] border border-[#1e293b] rounded-lg text-xs text-[#cbd5e1] focus:border-[#0ea5e9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
              aria-label="Filter berdasarkan periode tahun"
            >
              <option value="all">Semua Periode Tahun</option>
              <option value="2010+">2010 – Sekarang (Dekade Modern)</option>
              <option value="2000-2009">2000 – 2009 (Era Pasca-Aceh)</option>
              <option value="1990-1999">1990 – 1999</option>
              <option value="pre-1990">Sebelum 1990 (Termasuk Krakatau 1883)</option>
            </select>
          </div>

          {/* Cause Filter */}
          <div>
            <select
              value={selectedCause}
              onChange={(e) => setSelectedCause(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#0a0e1a] border border-[#1e293b] rounded-lg text-xs text-[#cbd5e1] focus:border-[#0ea5e9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
              aria-label="Filter berdasarkan mekanisme pemicu"
            >
              <option value="all">Semua Mekanisme Pemicu</option>
              {causesList.map((cause) => (
                <option key={cause} value={cause}>
                  {cause}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Order Toggle */}
          <div>
            <button
              type="button"
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
              className="w-full px-4 py-2.5 bg-[#1a2234] hover:bg-[#222f46] text-[#cbd5e1] hover:text-white border border-[#1e293b] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
              <span>Tahun: {sortOrder === 'desc' ? 'Terbaru ke Terlama' : 'Terlama ke Terbaru'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Events Results: Desktop Table View */}
      <div className="hidden md:block rounded-xl border border-[#1e293b] bg-[#111827] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#cbd5e1]">
            <thead className="bg-[#0d1322] text-[11px] font-mono uppercase tracking-wider text-[#94a3b8] border-b border-[#1e293b]">
              <tr>
                <th className="px-5 py-3.5">Tahun</th>
                <th className="px-5 py-3.5">Wilayah & Kejadian</th>
                <th className="px-5 py-3.5">Magnitudo</th>
                <th className="px-5 py-3.5">Tinggi Maks.</th>
                <th className="px-5 py-3.5">Korban Jiwa</th>
                <th className="px-5 py-3.5">Mekanisme Pemicu</th>
                <th className="px-5 py-3.5 text-center">Rincian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e293b]">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-14 text-center text-xs text-[#94a3b8]">
                    Memuat data arsip historis dari basis data...
                  </td>
                </tr>
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-14 text-center text-xs text-[#94a3b8]">
                    Tidak ditemukan data peristiwa yang cocok dengan kriteria filter.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev) => {
                  const badgeClass = getMagBadgeStyles(ev.mag)
                  const magLabel = getMagLabel(ev.mag)
                  return (
                    <tr
                      key={ev.id}
                      className="hover:bg-[#1a2234]/70 transition-colors cursor-pointer"
                      onClick={() => setSelectedEvent(ev)}
                    >
                      <td className="px-5 py-4 font-mono font-bold text-white text-base">
                        {ev.year}
                      </td>
                      <td className="px-5 py-4 font-semibold text-white">
                        {ev.name}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-bold border ${badgeClass}`}
                        >
                          {ev.mag === null ? 'Vulkanik' : `M ${ev.mag}`}
                          <span className="text-[10px] opacity-75 font-normal">
                            ({magLabel})
                          </span>
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-[#38bdf8]">
                        {ev.height === null ? '—' : `${ev.height} m`}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#f87171]">
                        {ev.victims}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#94a3b8]">
                        {ev.cause}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedEvent(ev)
                          }}
                          className="p-1.5 rounded-lg bg-[#0a0e1a] hover:bg-[#0ea5e9] text-[#94a3b8] hover:text-[#0a0e1a] border border-[#1e293b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
                          aria-label={`Lihat detail ${ev.name}`}
                        >
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer Summary */}
        <div className="px-5 py-3.5 bg-[#0d1322] border-t border-[#1e293b] flex items-center justify-between text-xs text-[#64748b]">
          <span>
            Menampilkan <strong>{filteredEvents.length}</strong> dari {events.length} kejadian tsunami.
          </span>
          <span className="hidden sm:inline">Sumber: BMKG, BNPB, dan NOAA National Geophysical Data Center.</span>
        </div>
      </div>

      {/* Events Results: Mobile Adaptive Cards View (< md) */}
      <div className="md:hidden space-y-3">
        {loading ? (
          <div className="p-8 text-center text-xs text-[#94a3b8] bg-[#111827] border border-[#1e293b] rounded-xl">
            Memuat data arsip historis...
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#94a3b8] bg-[#111827] border border-[#1e293b] rounded-xl">
            Tidak ditemukan data peristiwa yang cocok dengan kriteria filter.
          </div>
        ) : (
          filteredEvents.map((ev) => {
            const badgeClass = getMagBadgeStyles(ev.mag)
            const magLabel = getMagLabel(ev.mag)
            return (
              <article
                key={ev.id}
                onClick={() => setSelectedEvent(ev)}
                className="simitsu-card-hover cursor-pointer p-4 rounded-xl bg-[#111827] border border-[#1e293b] shadow-md flex flex-col justify-between active:bg-[#1a2234]"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-lg font-bold text-white">
                    {ev.year}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border ${badgeClass}`}
                  >
                    {ev.mag === null ? 'Vulkanik' : `M ${ev.mag}`} ({magLabel})
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-2 leading-snug">
                  {ev.name}
                </h3>

                <div className="grid grid-cols-2 gap-2 text-xs text-[#94a3b8] mb-3 bg-[#0a0e1a] p-2.5 rounded-lg border border-[#1e293b]">
                  <div>
                    <span className="text-[10px] uppercase text-[#64748b] block">Tinggi Maks</span>
                    <span className="font-mono font-semibold text-[#38bdf8]">{ev.height === null ? '—' : `${ev.height} m`}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#64748b] block">Korban Jiwa</span>
                    <span className="font-semibold text-[#f87171]">{ev.victims}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#1e293b] text-xs">
                  <span className="text-[#64748b] truncate max-w-[180px]">{ev.cause}</span>
                  <span className="font-semibold text-[#0ea5e9] flex items-center gap-1">
                    Detail <Eye className="w-3.5 h-3.5 simitsu-card-icon" aria-hidden="true" />
                  </span>
                </div>
              </article>
            )
          })
        )}
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative w-full max-w-lg bg-[#111827] border border-[#1e293b] rounded-xl p-6 shadow-2xl text-sm"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-event-title"
          >
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 p-1.5 text-[#94a3b8] hover:text-white rounded-lg hover:bg-[#1a2234] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
              aria-label="Tutup rincian kejadian"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#0ea5e9]/10 text-[#38bdf8] border border-[#0ea5e9]/30 font-bold">
                Tahun {selectedEvent.year}
              </span>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded border ${getMagBadgeStyles(
                  selectedEvent.mag
                )}`}
              >
                {selectedEvent.mag === null ? 'Vulkanik' : `M ${selectedEvent.mag}`}
              </span>
            </div>

            <h2 id="modal-event-title" className="text-xl sm:text-2xl font-extrabold text-white mb-4 leading-snug">
              {selectedEvent.name}
            </h2>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3.5 rounded-lg bg-[#1a2234] border border-[#1e293b]">
                <span className="text-[10px] text-[#64748b] block font-mono uppercase tracking-wider mb-1">
                  Tinggi Gelombang Maks.
                </span>
                <span className="text-xl font-bold font-mono text-[#38bdf8]">
                  {selectedEvent.height === null ? '—' : `${selectedEvent.height} meter`}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#1a2234] border border-[#1e293b]">
                <span className="text-[10px] text-[#64748b] block font-mono uppercase tracking-wider mb-1">
                  Estimasi Korban Jiwa
                </span>
                <span className="text-xl font-bold font-mono text-[#ef4444]">
                  {selectedEvent.victims}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#1a2234] border border-[#1e293b]">
                <span className="text-[10px] text-[#64748b] block font-mono uppercase tracking-wider mb-1">
                  Mekanisme Pemicu
                </span>
                <span className="text-xs font-semibold text-white">
                  {selectedEvent.cause}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#1a2234] border border-[#1e293b]">
                <span className="text-[10px] text-[#64748b] block font-mono uppercase tracking-wider mb-1">
                  Koordinat Episentrum
                </span>
                <span className="text-xs font-mono text-[#cbd5e1]">
                  {selectedEvent.lat && selectedEvent.lng
                    ? `${selectedEvent.lat}°, ${selectedEvent.lng}°`
                    : 'Data tidak tersedia'}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#0a0e1a] border border-[#1e293b] text-xs text-[#94a3b8] mb-6 leading-relaxed">
              <p>
                <strong className="text-white">Catatan Historis:</strong> Peristiwa ini terdokumentasi dalam katalog bencana nasional sebagai rujukan mitigasi risiko di sepanjang busur tektonik aktif Indonesia.
              </p>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="px-5 py-2.5 rounded-lg bg-[#1e293b] hover:bg-[#28354b] text-white text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
              >
                Tutup Rincian
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
