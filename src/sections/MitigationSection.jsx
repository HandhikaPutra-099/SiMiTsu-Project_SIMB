import { useCallback, useRef, useState } from 'react'
import {
  Clock,
  Compass,
  Info,
  ClipboardCheck,
  TriangleAlert,
  LifeBuoy,
  ArrowRight,
} from 'lucide-react'
import DetailModal from '../components/DetailModal'
import EvacuationCarousel3D from '../components/motion/EvacuationCarousel3D'
import {
  beforeSteps,
  duringSteps,
  afterSteps,
  riskZones,
  riskZonesDisclaimer,
  evacuationSteps,
} from '../data/mitigationData'

export default function MitigationSection() {
  const [activeDetail, setActiveDetail] = useState(null)
  const triggerRef = useRef(null)

  const phaseCards = [
    {
      id: 'before',
      stepNumber: 'FASE 01',
      title: 'Sebelum Terjadi',
      subtitle: 'Kesiapsiagaan & Perencanaan',
      imperative: 'Kenali jalur evakuasi, sepakati rencana keluarga, dan siapkan tas darurat (Go Bag).',
      icon: ClipboardCheck,
      accentBorder: 'border-t-[#0ea5e9]',
      accentText: 'text-[#38bdf8]',
      badgeColor: 'bg-[#0ea5e9]/10 text-[#38bdf8] border-[#0ea5e9]/30',
      steps: beforeSteps,
      note: 'Kunci keberhasilan: kesepakatan rencana darurat dalam keluarga.',
    },
    {
      id: 'during',
      stepNumber: 'FASE 02',
      title: 'Saat Ada Ancaman',
      subtitle: 'Respons Cepat & Mandiri',
      imperative: 'Jika merasakan gempa kuat atau berlangsung lama (>20 detik) di pesisir, SEGERA evakuasi menjauhi pantai tanpa menunggu sirine.',
      icon: TriangleAlert,
      accentBorder: 'border-t-[#f97316]',
      accentText: 'text-[#fb923c]',
      badgeColor: 'bg-[#f97316]/10 text-[#fb923c] border-[#f97316]/30',
      steps: duringSteps,
      note: 'Prinsip utama: evakuasi segera tanpa menunggu sirine jika gempa terasa kuat.',
    },
    {
      id: 'after',
      stepNumber: 'FASE 03',
      title: 'Setelah Gelombang',
      subtitle: 'Pemulihan & Bertahan',
      imperative: 'Tetap berada di titik aman dan tunggu pernyataan resmi otoritas sebelum kembali; waspadai potensi gelombang susulan.',
      icon: LifeBuoy,
      accentBorder: 'border-t-[#22c55e]',
      accentText: 'text-[#4ade80]',
      badgeColor: 'bg-[#22c55e]/10 text-[#4ade80] border-[#22c55e]/30',
      steps: afterSteps,
      note: 'Penting: waspadai kemungkinan gelombang susulan berikutnya.',
    },
  ]

  const openDetail = (content, trigger) => {
    triggerRef.current = trigger
    setActiveDetail(content)
  }
  const closeDetail = useCallback(() => setActiveDetail(null), [])

  return (
    <section id="mitigasi" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header: 05 / PROTOKOL KESELAMATAN */}
      <div className="max-w-3xl mb-14">
        <div className="flex items-center gap-2.5 mb-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0ea5e9]">
            05 / PROTOKOL KESELAMATAN
          </span>
          <span className="h-px w-8 bg-[#1e293b]" aria-hidden="true" />
          <span className="text-xs text-[#64748b] font-medium">Panduan Aksi Komunitas</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Panduan Mitigasi & Evakuasi Mandiri
        </h2>
        <p className="mt-4 text-base text-[#94a3b8] leading-relaxed">
          Kesiapsiagaan mandiri menyelamatkan jiwa. Pahami tindakan penyelamatan sebelum, saat, dan sesudah ancaman gelombang tiba.
        </p>
      </div>

      {/* Part 1: Tiga Tahapan Waktu (Sebelum, Saat, Setelah) */}
      <div className="mb-20">
        <div className="flex items-center gap-2 mb-6">
          <Clock className="w-5 h-5 text-[#0ea5e9]" aria-hidden="true" />
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Tindakan Berdasarkan Kronologi Waktu
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {phaseCards.map((card) => {
            const Icon = card.icon
            return (
              <article
                key={card.id}
                className={`simitsu-card-hover rounded-xl border border-[#1e293b] border-t-4 ${card.accentBorder} bg-[#111827] p-6 flex flex-col justify-between hover:border-[#334155]`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold tracking-wider text-[#64748b]">
                      {card.stepNumber}
                    </span>
                    <span className={`inline-flex items-center rounded px-2.5 py-0.5 text-xs font-bold border ${card.badgeColor}`}>
                      {card.title}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${card.accentText} shrink-0`} aria-hidden="true" />
                    <span>{card.subtitle}</span>
                  </h4>

                  <p className="text-xs font-semibold text-white/90 bg-[#1a2234] p-3 rounded-lg border border-[#1e293b] mb-4 leading-relaxed">
                    {card.imperative}
                  </p>

                  <ul className="space-y-2 text-xs text-[#94a3b8] leading-relaxed mb-6">
                    {card.steps.map((step) => (
                      <li key={step.id} className="flex items-start gap-2">
                        <span className={`${card.accentText} font-bold`}>✓</span>
                        <span><strong>{step.title}:</strong> {step.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#1e293b] flex justify-between items-center">
                  <span className="text-[11px] text-[#64748b]">Checklist Kedaruratan</span>
                  <button
                    type="button"
                    onClick={(event) => openDetail({
                      id: card.id,
                      tag: card.title,
                      title: card.subtitle,
                      badgeColor: card.badgeColor,
                      details: card.steps.map((step) => ({
                        text: `${step.title}: ${step.desc}`,
                      })),
                      note: card.note,
                    }, event.currentTarget)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0ea5e9]/40 bg-[#0ea5e9]/10 px-3.5 py-2 text-xs font-bold text-[#7dd3fc] transition-colors hover:border-[#38bdf8] hover:bg-[#0ea5e9]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
                  >
                    <span>Rincian Panduan</span>
                    <ArrowRight className="w-3.5 h-3.5 simitsu-card-icon" aria-hidden="true" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Part 2: Empat Zona Risiko & Disclaimer */}
      <div className="mb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#f59e0b]" aria-hidden="true" />
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Klasifikasi Empat Zona Risiko Pesisir
            </h3>
          </div>
          <span className="text-xs text-[#94a3b8] font-mono">
            4 Pita Zonasi Bahaya
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {riskZones.map((zone) => {
            const [zoneTitle, zoneLevel] = zone.name.split(' — ')
            return (
              <article
                key={zone.id}
                className="simitsu-card-hover flex flex-col justify-between rounded-xl border border-[#1e293b] bg-[#111827] p-5 hover:border-[#334155]"
              >
                <div>
                  <div className="mb-3">
                    <span className={`inline-flex items-center rounded px-2.5 py-0.5 text-[11px] font-bold border ${zone.badgeColor}`}>
                      {zoneLevel}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{zoneTitle}</h4>
                  <p className="text-xs leading-relaxed text-[#94a3b8] mb-4">
                    {zone.coverage.replace(/\*$/, '')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(event) => openDetail({
                    id: `zone-${zone.id}`,
                    tag: zoneLevel,
                    title: zoneTitle,
                    badgeColor: zone.badgeColor,
                    details: zone.items,
                    note: riskZonesDisclaimer,
                  }, event.currentTarget)}
                  className="mt-2 inline-flex items-center justify-center rounded-lg border border-[#334155] bg-[#1a2234] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#222f46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
                >
                  Detail Tindakan Zona
                </button>
              </article>
            )
          })}
        </div>

        {/* Safety Disclaimer Banner */}
        <div className="mt-4 flex items-start gap-3 rounded-lg border border-[#1e293b] bg-[#1a2234]/70 p-4 text-xs sm:text-sm leading-relaxed text-[#cbd5e1]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
          <p>{riskZonesDisclaimer}</p>
        </div>
      </div>

      {/* Part 3: Tujuh Langkah Evakuasi Mandiri — 3D Perspective Carousel */}
      <div>
        <EvacuationCarousel3D steps={evacuationSteps} />
      </div>

      {activeDetail && (
        <DetailModal
          content={activeDetail}
          sectionLabel="PANDUAN TINDAKAN KESELAMATAN"
          closeLabel="Tutup detail mitigasi"
          onClose={closeDetail}
          triggerRef={triggerRef}
        />
      )}
    </section>
  )
}
