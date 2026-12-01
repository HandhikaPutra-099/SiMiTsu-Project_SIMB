import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, List, Layers } from 'lucide-react'
import { motion } from 'motion/react'
import EvacuationStepArtwork from './EvacuationStepArtwork'
import { isReducedMotion } from '../../motion/gsapSetup'

function getViewportMode() {
  if (typeof window === 'undefined') return 'desktop'
  if (window.innerWidth < 768) return 'mobile'
  if (window.innerWidth < 1024) return 'tablet'
  return 'desktop'
}

const STEP_TAGS = [
  'DETEKSI DINI',
  'RESPONS CEPAT',
  'RUTE EVAKUASI',
  'ZONA BAHAYA',
  'BERTAHAN AMAN',
  'KOMUNIKASI',
  'PEMULIHAN',
]

export default function EvacuationCarousel3D({ steps }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [showAllSteps, setShowAllSteps] = useState(false)
  const [viewportMode, setViewportMode] = useState(() => getViewportMode())
  const pointerStartRef = useRef(null)

  const total = steps.length
  const reducedMotion = isReducedMotion()

  useEffect(() => {
    const handleResize = () => {
      setViewportMode(getViewportMode())
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const goPrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1))
  }

  const goNext = () => {
    setActiveIndex((prev) => Math.min(total - 1, prev + 1))
  }

  const handleKeyDown = (event) => {
    if (showAllSteps) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActiveIndex(total - 1)
    }
  }

  const handlePointerDown = (event) => {
    if (event.target.closest('button, a')) return
    pointerStartRef.current = {
      x: event.clientX,
      y: event.clientY,
    }
  }

  const handlePointerUp = (event) => {
    if (!pointerStartRef.current) return
    const dx = event.clientX - pointerStartRef.current.x
    const dy = event.clientY - pointerStartRef.current.y
    pointerStartRef.current = null

    // Trigger only on intentional horizontal swipe/drag without interfering with vertical scroll
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  const formattedProgress = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  const cardOffsetStep = viewportMode === 'mobile' ? 320 : viewportMode === 'tablet' ? 250 : 340

  return (
    <div
      className="relative rounded-2xl border border-[#1e293b] bg-[#060b16] p-5 sm:p-8 overflow-hidden shadow-2xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="Panduan Mitigasi Tsunami: 7 Langkah Evakuasi Mandiri"
    >
      {/* Subtle Dark-Navy Technical Blueprint Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(30, 41, 59, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 41, 59, 0.55) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.10)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      {/* Header Row: Section Heading, Progress & Emergency List Toggle */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-5 border-b border-[#1e293b]/80">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0ea5e9] block mb-1.5">
            7 LANGKAH EVAKUASI MANDIRI
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Panduan Mitigasi Tsunami
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!showAllSteps && (
            <div
              className="font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-[#0a0e1a] border border-[#1e293b] text-[#38bdf8] tabular-nums"
              aria-live="polite"
            >
              {formattedProgress}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAllSteps((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1e293b] bg-[#111827] hover:bg-[#1a2234] hover:border-[#0ea5e9]/50 text-xs font-semibold text-[#e2e8f0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
            aria-expanded={showAllSteps}
          >
            {showAllSteps ? (
              <>
                <Layers className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
                <span>Tampilan Karusel 3D</span>
              </>
            ) : (
              <>
                <List className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
                <span>Lihat semua langkah</span>
              </>
            )}
          </button>
        </div>
      </div>

      {showAllSteps ? (
        /* Accessible Full Emergency List View */
        <div className="relative z-10 rounded-xl border border-[#1e293b] bg-[#111827]/95 divide-y divide-[#1e293b] overflow-hidden">
          {steps.map((stepItem) => (
            <div
              key={stepItem.step}
              className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4 transition-colors hover:bg-[#1a2234]/50"
            >
              <div className="font-mono text-xl sm:text-2xl font-black text-[#0ea5e9] shrink-0 w-10">
                0{stepItem.step}
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-white mb-1.5">
                  {stepItem.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed">
                  {stepItem.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* 3D Perspective Center-Focused Carousel View */
        <div className="relative z-10">
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStartRef.current = null
            }}
            className="relative flex h-[450px] sm:h-[480px] w-full items-center justify-center overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] rounded-xl"
            style={{
              perspective: viewportMode === 'mobile' || reducedMotion ? 'none' : '1200px',
              transformStyle: 'preserve-3d',
            }}
            aria-label="Karusel langkah evakuasi tsunami. Gunakan tombol panah kiri atau kanan untuk berpindah langkah."
          >
            {steps.map((stepItem, idx) => {
              const offset = idx - activeIndex
              const absOffset = Math.abs(offset)
              const isCenter = offset === 0
              const isAdjacent = absOffset === 1

              const targetX = offset * cardOffsetStep
              const targetScale = isCenter ? 1 : isAdjacent ? (viewportMode === 'mobile' ? 0.92 : 0.84) : 0.7
              const targetRotateY =
                viewportMode === 'mobile' || reducedMotion
                  ? 0
                  : offset < 0
                    ? Math.min(28, absOffset * 24)
                    : offset > 0
                      ? Math.max(-28, -absOffset * 24)
                      : 0
              const targetOpacity =
                viewportMode === 'mobile'
                  ? isCenter
                    ? 1
                    : 0
                  : isCenter
                    ? 1
                    : isAdjacent
                      ? 0.48
                      : absOffset === 2
                        ? 0.14
                        : 0
              const targetZIndex = 20 - absOffset
              const isInteractive = isCenter || (viewportMode !== 'mobile' && isAdjacent)

              return (
                <motion.article
                  key={stepItem.step}
                  initial={false}
                  animate={{
                    x: targetX,
                    scale: targetScale,
                    rotateY: targetRotateY,
                    opacity: targetOpacity,
                    zIndex: targetZIndex,
                  }}
                  transition={
                    reducedMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 }
                  }
                  onClick={() => {
                    if (!isCenter && isInteractive) {
                      setActiveIndex(idx)
                    }
                  }}
                  style={{
                    pointerEvents: isInteractive ? 'auto' : 'none',
                    transformOrigin: 'center center',
                  }}
                  aria-hidden={!isCenter}
                  className={`absolute w-[calc(100%-1.5rem)] max-w-[380px] sm:max-w-[430px] rounded-2xl border p-5 sm:p-6 transition-colors duration-300 ${
                    isCenter
                      ? 'border-[#0ea5e9]/60 bg-[#111827] shadow-[0_24px_60px_-15px_rgba(2,13,26,0.95),0_0_0_1px_rgba(14,165,233,0.18)]'
                      : 'border-[#1e293b] bg-[#0b1222]/90 cursor-pointer hover:border-[#38bdf8]/40'
                  }`}
                >
                  {/* Step Header Badge & Number */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#0ea5e9]">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 text-[#38bdf8]">
                        0{stepItem.step}
                      </span>
                      <span className="tracking-wider text-[10px] text-[#64748b] uppercase">
                        {STEP_TAGS[idx] || 'LANGKAH'}
                      </span>
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCenter ? 'bg-[#0ea5e9] shadow-[0_0_8px_#0ea5e9]' : 'bg-[#334155]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Step Visual Illustration */}
                  <div className="mb-5">
                    <EvacuationStepArtwork step={stepItem.step} isActive={isCenter} />
                  </div>

                  {/* Step Content (Preserved verbatim from mitigationData.js) */}
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                      {stepItem.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed min-h-[4.25rem]">
                      {stepItem.desc}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </div>

          {/* Carousel Controls & Numbered Pagination */}
          <div className="mt-5 pt-5 border-t border-[#1e293b]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1e293b] bg-[#111827] hover:bg-[#1a2234] hover:border-[#0ea5e9]/50 text-xs font-semibold text-white transition-colors disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
                aria-label="Langkah evakuasi sebelumnya"
              >
                <ChevronLeft className="w-4 h-4 text-[#0ea5e9]" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex === total - 1}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1e293b] bg-[#111827] hover:bg-[#1a2234] hover:border-[#0ea5e9]/50 text-xs font-semibold text-white transition-colors disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
                aria-label="Langkah evakuasi berikutnya"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4 text-[#0ea5e9]" aria-hidden="true" />
              </button>
            </div>

            {/* Numbered Direct Step Indicators */}
            <nav
              className="flex flex-wrap items-center justify-center gap-1.5"
              aria-label="Pilih langkah evakuasi"
            >
              {steps.map((stepItem, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <button
                    key={stepItem.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Langkah ${stepItem.step}: ${stepItem.title}`}
                    aria-current={isSelected ? 'step' : undefined}
                    className={`h-8 min-w-[2rem] px-2 rounded-md font-mono text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] ${
                      isSelected
                        ? 'bg-[#0ea5e9] text-[#0a0e1a] shadow-sm shadow-[#0ea5e9]/30'
                        : 'bg-[#111827] text-[#64748b] border border-[#1e293b] hover:text-white hover:border-[#38bdf8]/40'
                    }`}
                  >
                    0{stepItem.step}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}
