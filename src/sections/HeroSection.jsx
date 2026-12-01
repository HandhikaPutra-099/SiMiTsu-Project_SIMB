import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Play, Compass, Activity } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import { motion } from 'motion/react'
import { gsap, isReducedMotion, MOTION_EASE } from '../motion/gsapSetup'
import { tactileButton } from '../motion/motionVariants'

export default function HeroSection() {
  const containerRef = useRef(null)
  const headlineLine1Ref = useRef(null)
  const headlineLine2Ref = useRef(null)
  const kickerRef = useRef(null)
  const telemetryRef = useRef(null)
  const copyRef = useRef(null)
  const actionsRef = useRef(null)
  const statsBandRef = useRef(null)
  const bathyGridRef = useRef(null)
  const borderRuleRef = useRef(null)

  const heroStats = [
    {
      kicker: 'METRIK 01',
      value: '20+',
      label: 'Tsunami Tercatat',
      desc: 'Arsip gempa & tsunami terdokumentasi di Nusantara',
      accentColor: 'text-[#0ea5e9]',
      telemetry: 'KATALOG BMKG / NGDC',
    },
    {
      kicker: 'METRIK 02',
      value: '280K+',
      label: 'Korban Jiwa',
      desc: 'Estimasi total korban historis dari berbagai peristiwa',
      accentColor: 'text-[#f97316]',
      telemetry: 'DATA KUMULATIF BNPB',
    },
    {
      kicker: 'METRIK 03',
      value: '5',
      label: 'Zona Risiko*',
      desc: 'Tingkat ancaman pesisir berdasarkan parameter kerentanan',
      accentColor: 'text-[#22c55e]',
      telemetry: 'PITA ZONASI BAHAYA',
      footnote: true,
    },
  ]

  const handleScrollToSim = (e) => {
    e.preventDefault()
    const el = document.getElementById('simulasi')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Chapter 01: The Oceanic Awakening — Cinematic Entrance Timeline
  useGSAP(
    () => {
      if (isReducedMotion() || !containerRef.current) return

      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.editorial },
      })

      // 1. Telemetry headers & hairline expansion
      if (borderRuleRef.current) {
        tl.fromTo(
          borderRuleRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.9, ease: 'power3.inOut' },
          0
        )
      }

      tl.fromTo(
        kickerRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.6, ease: MOTION_EASE.editorial },
        0.08
      )

      tl.fromTo(
        telemetryRef.current,
        { opacity: 0, x: 12 },
        { opacity: 1, x: 0, duration: 0.6, ease: MOTION_EASE.editorial },
        0.12
      )

      // 2. Monumental Headline Masked Reveals (Primary visual move)
      tl.fromTo(
        [headlineLine1Ref.current, headlineLine2Ref.current],
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.14,
          ease: 'power4.out',
        },
        0.16
      )

      // 3. Bathymetric contour depth fade
      if (bathyGridRef.current) {
        tl.fromTo(
          bathyGridRef.current,
          { opacity: 0, scale: 0.97 },
          { opacity: 0.12, scale: 1, duration: 1.4, ease: 'power2.out' },
          0.25
        )
      }

      // 4. Asymmetric split: mandatory copy & action console
      tl.fromTo(
        copyRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.75, ease: MOTION_EASE.editorial },
        0.55
      )

      tl.fromTo(
        actionsRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: MOTION_EASE.editorial },
        0.68
      )

      // 5. Coordinated Historical Data Callout Band
      if (statsBandRef.current) {
        tl.fromTo(
          statsBandRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85, ease: MOTION_EASE.editorial },
          0.82
        )

        const statCards = statsBandRef.current.querySelectorAll('.hero-data-column')
        if (statCards.length) {
          tl.fromTo(
            statCards,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: MOTION_EASE.editorial },
            0.92
          )
        }
      }
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      aria-labelledby="hero-title"
      className="relative pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#1e293b]/70 overflow-hidden"
    >
      {/* Background Architectural Vector: Fine Bathymetric Contour Lines & Coordinate Grid */}
      <div
        ref={bathyGridRef}
        className="pointer-events-none absolute right-0 top-12 w-full max-w-3xl h-[520px] select-none overflow-hidden opacity-[0.10]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 900 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Depth Contours (Deep Trench to Coast) */}
          <path
            d="M50 80 Q 250 40 480 110 T 900 70"
            stroke="#38bdf8"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <path
            d="M0 140 Q 280 80 500 170 T 900 130"
            stroke="#0ea5e9"
            strokeWidth="1.2"
          />
          <path
            d="M30 210 Q 320 160 540 240 T 900 190"
            stroke="#38bdf8"
            strokeWidth="0.8"
            strokeDasharray="2 3"
          />
          <path
            d="M0 280 Q 260 230 490 310 T 900 260"
            stroke="#0ea5e9"
            strokeWidth="1"
          />
          <path
            d="M20 360 Q 340 300 580 390 T 900 340"
            stroke="#38bdf8"
            strokeWidth="1.2"
          />
          <path
            d="M0 430 Q 300 380 540 450 T 900 410"
            stroke="#0ea5e9"
            strokeWidth="0.8"
            strokeDasharray="4 6"
          />

          {/* Coordinate Crosshairs */}
          <g stroke="#64748b" strokeWidth="0.8" opacity="0.6">
            <line x1="200" y1="130" x2="200" y2="150" />
            <line x1="190" y1="140" x2="210" y2="140" />
            <text x="215" y="144" fill="#64748b" fontSize="9" fontFamily="monospace">
              -4200m // PALUNG SUNDA
            </text>

            <line x1="560" y1="230" x2="560" y2="250" />
            <line x1="550" y1="240" x2="570" y2="240" />
            <text x="575" y="244" fill="#64748b" fontSize="9" fontFamily="monospace">
              -800m // PAPARAN BENUA
            </text>

            <line x1="780" y1="330" x2="780" y2="350" />
            <line x1="770" y1="340" x2="790" y2="340" />
            <text x="795" y="344" fill="#0ea5e9" fontSize="9" fontFamily="monospace">
              0m // GARIS PANTAI
            </text>
          </g>
        </svg>
      </div>

      {/* Editorial Aperture Header Bar: Coordinates & Status */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-12">
        <div ref={kickerRef} className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0ea5e9]">
            01 / ARSIP GEODETIK
          </span>
          <span className="h-px w-8 bg-[#1e293b]" aria-hidden="true" />
          <span className="text-xs text-[#94a3b8] font-medium font-mono hidden sm:inline">
            PUSAT INFORMASI & SIMULASI
          </span>
        </div>

        <div
          ref={telemetryRef}
          className="flex items-center gap-3 font-mono text-[11px] text-[#64748b]"
        >
          <span className="inline-flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-[#22c55e]" aria-hidden="true" />
            <span className="text-[#cbd5e1]">FEED AKTIF</span>
          </span>
          <span className="text-[#1e293b]" aria-hidden="true">|</span>
          <span className="hidden md:inline">0°47&apos;S 119°48&apos;E</span>
          <span className="hidden md:inline text-[#1e293b]" aria-hidden="true">|</span>
          <span className="text-[#94a3b8]">INATEWS VERIFIED</span>
        </div>
      </div>

      {/* Hairline Divider Before Monumental Display */}
      <div
        ref={borderRuleRef}
        className="h-px w-full bg-gradient-to-r from-[#0ea5e9]/60 via-[#1e293b] to-transparent mb-8 sm:mb-10"
        aria-hidden="true"
      />

      {/* Monumental Editorial Headline: LevisWeb-Inspired Display Scale */}
      <div className="relative z-10 mb-10 sm:mb-14">
        <h1
          id="hero-title"
          className="text-[clamp(2.75rem,7.5vw,6.5rem)] font-extrabold tracking-[-0.03em] text-white leading-[0.98] select-none"
        >
          <span className="block overflow-hidden py-1">
            <span
              ref={headlineLine1Ref}
              className="block will-change-transform uppercase"
            >
              Sistem Mitigasi
            </span>
          </span>
          <span className="block overflow-hidden py-1">
            <span
              ref={headlineLine2Ref}
              className="block text-[#0ea5e9] will-change-transform uppercase"
            >
              Tsunami Indonesia
            </span>
          </span>
        </h1>
      </div>

      {/* Asymmetric Spatial Composition: Mandatory Copy & Interactive Action Console */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 sm:mb-20">
        {/* Left Column: Mandatory Product Copy (Deliberate whitespace & crisp sizing) */}
        <div ref={copyRef} className="lg:col-span-7">
          <p className="text-xl sm:text-2xl text-[#cbd5e1] font-normal leading-relaxed max-w-xl">
            Platform edukasi dan simulasi berbasis data.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#64748b]">
            <Compass className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
            <span>PEMODELAN PARAMETRIK · GEOSPASIAL BMKG · PROTOKOL BPBD</span>
          </div>
        </div>

        {/* Right Column: Tactical Action Cluster */}
        <div
          ref={actionsRef}
          className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-start xl:items-center gap-3.5"
        >
          <motion.a
            href="#simulasi"
            onClick={handleScrollToSim}
            variants={tactileButton}
            initial="initial"
            whileHover={isReducedMotion() ? undefined : 'hover'}
            whileTap={isReducedMotion() ? undefined : 'tap'}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0ea5e9] hover:bg-[#38bdf8] text-[#0a0e1a] font-bold text-sm tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] shadow-lg shadow-[#0ea5e9]/15 shrink-0"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Mulai Simulasi</span>
          </motion.a>

          <motion.div
            variants={tactileButton}
            initial="initial"
            whileHover={isReducedMotion() ? undefined : 'hover'}
            whileTap={isReducedMotion() ? undefined : 'tap'}
            className="shrink-0"
          >
            <Link
              to="/peta"
              className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#111827] hover:bg-[#1a2234] text-[#e2e8f0] hover:text-white border border-[#1e293b] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9]"
            >
              <MapPin className="w-4 h-4 text-[#0ea5e9]" aria-hidden="true" />
              <span>Peta Risiko</span>
            </Link>
          </motion.div>

          <motion.div
            variants={tactileButton}
            initial="initial"
            whileHover={isReducedMotion() ? undefined : 'hover'}
            whileTap={isReducedMotion() ? undefined : 'tap'}
            className="sm:ml-auto lg:ml-0"
          >
            <Link
              to="/gempa"
              className="inline-flex items-center gap-1.5 px-3 py-4 text-[#94a3b8] hover:text-white font-medium text-xs sm:text-sm transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] rounded-lg"
            >
              <span>Pantau Gempa</span>
              <ArrowRight
                className="w-4 h-4 text-[#64748b] group-hover:text-[#0ea5e9] group-hover:translate-x-1 transition-all"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Coordinated Editorial Historical Data Callout Band */}
      <div
        ref={statsBandRef}
        className="relative z-10 pt-8 border-t border-[#1e293b]"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1e293b] border border-[#1e293b] bg-[#111827]/60 rounded-xl overflow-hidden backdrop-blur-md shadow-2xl">
          {heroStats.map((stat, idx) => (
            <div
              key={idx}
              className="hero-data-column p-6 sm:p-8 flex flex-col justify-between transition-colors hover:bg-[#1a2234]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold text-[#64748b] tracking-widest uppercase">
                    {stat.kicker}
                  </span>
                  <span className="font-mono text-[9px] text-[#64748b] bg-[#0a0e1a] px-2 py-0.5 rounded border border-[#1e293b]">
                    {stat.telemetry}
                  </span>
                </div>

                <div className="text-4xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight text-white mb-2 tabular-nums">
                  <span className={stat.accentColor}>{stat.value}</span>
                </div>

                <h2 className="text-base font-bold text-white mb-1.5 tracking-tight">
                  {stat.label}
                </h2>

                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  {stat.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#1e293b]/60 flex items-center justify-between text-[10px] font-mono text-[#64748b]">
                <span>INDEX 0{idx + 1}</span>
                <span className="text-[#38bdf8]">TERVERIFIKASI</span>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Footnote for Risk Zone Inconsistency Confirmation */}
        <div className="mt-4 flex items-start gap-2 text-[11px] text-[#64748b] leading-normal font-mono">
          <span className="text-[#f59e0b] shrink-0">*</span>
          <p>
            Metrik 5 zona risiko merepresentasikan parameter kompilasi kerentanan wilayah pesisir; bandingkan dengan 4 pita klasifikasi mitigasi operasional di bagian panduan keselamatan.
          </p>
        </div>
      </div>
    </section>
  )
}
