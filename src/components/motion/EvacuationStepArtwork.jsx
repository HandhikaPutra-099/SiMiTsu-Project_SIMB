/**
 * Lightweight, bespoke technical-editorial SVG illustrations for the
 * 7 evacuation steps in SiMiTsu's Mitigation 3D Perspective Carousel.
 * Consistent dark-ocean palette (#0a0e1a, #0ea5e9, #f97316, #22c55e, #ef4444).
 */
export default function EvacuationStepArtwork({ step, isActive = false }) {
  const strokeAccent = isActive ? '#38bdf8' : '#0ea5e9'

  return (
    <div
      className="relative h-40 sm:h-44 w-full overflow-hidden rounded-xl border border-[#1e293b] bg-[#080d1a]"
      aria-hidden="true"
    >
      {/* Subtle technical blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(30, 41, 59, 0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 41, 59, 0.7) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Step-specific scientific editorial illustration */}
      {step === 1 && (
        <svg viewBox="0 0 360 160" fill="none" className="relative z-10 h-full w-full">
          {/* Seismic vibration arcs beneath seabed */}
          <path d="M26 124 Q 54 114 82 124 T 138 124" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="72" cy="134" r="14" stroke="#f97316" strokeWidth="1.2" opacity="0.6" />
          <circle cx="72" cy="134" r="24" stroke="#f97316" strokeWidth="1" opacity="0.3" />
          <circle cx="72" cy="134" r="4" fill="#f97316" />
          {/* Receding coastline & exposed seabed */}
          <path d="M0 106 L 170 106 L 245 84 L 360 84 L 360 160 L 0 160 Z" fill="#111827" stroke="#1e293b" strokeWidth="1.5" />
          {/* Normal shoreline dashed reference vs receding sea */}
          <line x1="175" y1="86" x2="255" y2="86" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M0 94 Q 45 88 90 95 T 165 98 L 165 106 L 0 106 Z" fill="#0ea5e9" fillOpacity="0.22" />
          <path d="M0 94 Q 45 88 90 95 T 165 98" stroke={strokeAccent} strokeWidth="2" strokeLinecap="round" />
          {/* Receding water arrow */}
          <path d="M180 94 L 136 94 M 144 89 L 136 94 L 144 99" stroke="#38bdf8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          {/* Acoustic rumble arcs */}
          <path d="M110 46 Q 124 38 124 54" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M118 39 Q 138 29 138 59" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
          <text x="16" y="24" fill="#64748b" fontSize="9" fontFamily="monospace">TANDA ALAM // GUNCANGAN &amp; SURUT</text>
          <text x="235" y="74" fill="#f97316" fontSize="9" fontFamily="monospace">EVAKUASI SEGERA</text>
        </svg>
      )}

      {step === 2 && (
        <svg viewBox="0 0 360 160" fill="none" className="relative z-10 h-full w-full">
          {/* Go Bag silhouette on left */}
          <g transform="translate(52, 46)">
            <rect x="0" y="14" width="54" height="64" rx="10" fill="#111827" stroke={strokeAccent} strokeWidth="1.8" />
            <path d="M15 14 V 7 C15 3 39 3 39 7 V 14" stroke={strokeAccent} strokeWidth="1.8" strokeLinecap="round" />
            <rect x="10" y="42" width="34" height="22" rx="4" fill="#1a2234" stroke="#334155" strokeWidth="1.2" />
            <path d="M27 23 V 33 M 22 28 H 32" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Utility shutoff indicators */}
          <rect x="132" y="54" width="48" height="22" rx="4" fill="#111827" stroke="#334155" strokeWidth="1.2" />
          <circle cx="144" cy="65" r="4" fill="#f59e0b" />
          <text x="153" y="68" fill="#cbd5e1" fontSize="8" fontFamily="monospace">GAS</text>
          {/* Forward kinetic movement chevrons */}
          <path d="M204 82 H 294" stroke={strokeAccent} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="6 4" />
          <path d="M254 66 L 270 82 L 254 98" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M278 66 L 294 82 L 278 98" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M302 66 L 318 82 L 302 98" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
          <text x="16" y="24" fill="#64748b" fontSize="9" fontFamily="monospace">AKSI CEPAT // PRIORITAS NYAWA</text>
          <text x="132" y="114" fill="#94a3b8" fontSize="9" fontFamily="monospace">JALAN CEPAT / BERLARI</text>
        </svg>
      )}

      {step === 3 && (
        <svg viewBox="0 0 360 160" fill="none" className="relative z-10 h-full w-full">
          {/* Terrain elevation profile leading up to highland TES */}
          <path d="M0 134 L 95 134 C 145 134 185 80 245 58 L 360 58 L 360 160 L 0 160 Z" fill="#111827" stroke="#1e293b" strokeWidth="1.5" />
          {/* Elevation contour lines */}
          <path d="M120 120 Q 190 92 250 74 L 360 74" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
          {/* Evacuation path */}
          <path d="M44 126 L 120 126 C 168 126 205 68 258 50 L 304 50" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M294 43 L 306 50 L 294 57" stroke="#22c55e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Official BPBD evacuation signpost */}
          <line x1="112" y1="126" x2="112" y2="80" stroke="#94a3b8" strokeWidth="2" />
          <rect x="94" y="64" width="36" height="20" rx="3" fill="#0ea5e9" />
          <path d="M104 74 H 120 M 115 69 L 120 74 L 115 79" stroke="#0a0e1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* TES Safe Shelter marker */}
          <g transform="translate(274, 24)">
            <rect x="0" y="0" width="54" height="22" rx="4" fill="#22c55e" fillOpacity="0.15" stroke="#22c55e" strokeWidth="1.5" />
            <text x="14" y="14" fill="#4ade80" fontSize="10" fontWeight="bold" fontFamily="monospace">TES</text>
          </g>
          <text x="16" y="24" fill="#64748b" fontSize="9" fontFamily="monospace">RUTE RESMI BPBD // DATARAN TINGGI</text>
        </svg>
      )}

      {step === 4 && (
        <svg viewBox="0 0 360 160" fill="none" className="relative z-10 h-full w-full">
          {/* River / estuary banks */}
          <path d="M0 54 L 150 64 Q 210 68 360 50" stroke="#334155" strokeWidth="2" />
          <path d="M0 128 L 150 112 Q 210 104 360 118" stroke="#334155" strokeWidth="2" />
          {/* River surge channel */}
          <path d="M0 56 L 150 66 Q 210 70 360 52 L 360 116 Q 210 102 150 110 L 0 126 Z" fill="#0ea5e9" fillOpacity="0.16" />
          {/* Bore wave rushing upstream */}
          <path d="M115 66 Q 134 88 115 110" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M145 68 Q 166 88 145 108" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />
          <path d="M170 88 H 236 M 226 81 L 236 88 L 226 95" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Danger warning badge on riverbank */}
          <g transform="translate(262, 72)">
            <circle cx="14" cy="14" r="13" fill="#ef4444" fillOpacity="0.16" stroke="#ef4444" strokeWidth="1.6" />
            <path d="M9 9 L 19 19 M 19 9 L 9 19" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Away arrow toward safe high ground */}
          <path d="M276 54 L 276 26 M 270 33 L 276 26 L 282 33" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="16" y="24" fill="#64748b" fontSize="9" fontFamily="monospace">HINDARI MUARA &amp; SEMPADAN SUNGAI</text>
        </svg>
      )}

      {step === 5 && (
        <svg viewBox="0 0 360 160" fill="none" className="relative z-10 h-full w-full">
          {/* Multiple sequential wave crests (Wave 2 higher than Wave 1) */}
          <path d="M0 122 Q 24 102 48 122 T 96 112 Q 124 72 152 114 T 204 122 L 204 160 L 0 160 Z" fill="#0ea5e9" fillOpacity="0.2" />
          <path d="M0 122 Q 24 102 48 122 T 96 112 Q 124 72 152 114 T 204 122" stroke={strokeAccent} strokeWidth="2" strokeLinecap="round" />
          <text x="108" y="68" fill="#f97316" fontSize="9" fontFamily="monospace">GELOMBANG SUSULAN</text>
          {/* High ground shelter on right */}
          <path d="M180 132 C 218 132 232 76 276 76 L 360 76 L 360 160 L 180 160 Z" fill="#111827" stroke="#1e293b" strokeWidth="1.5" />
          {/* Stay put shield icon */}
          <g transform="translate(278, 34)">
            <path d="M18 2 L 34 8 V 20 C 34 30 18 36 18 36 C 18 36 2 30 2 20 V 8 L 18 2 Z" fill="#22c55e" fillOpacity="0.16" stroke="#22c55e" strokeWidth="1.6" />
            <path d="M11 19 L 16 24 L 26 13" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="16" y="24" fill="#64748b" fontSize="9" fontFamily="monospace">BERTAHAN // TUNGGU STATUS AMAN RESMI</text>
        </svg>
      )}

      {step === 6 && (
        <svg viewBox="0 0 360 160" fill="none" className="relative z-10 h-full w-full">
          {/* SMS device frame */}
          <rect x="64" y="40" width="54" height="92" rx="8" fill="#111827" stroke="#334155" strokeWidth="1.6" />
          <rect x="72" y="52" width="38" height="22" rx="4" fill="#0ea5e9" fillOpacity="0.18" stroke={strokeAccent} strokeWidth="1.2" />
          <text x="80" y="66" fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="monospace">SMS</text>
          <rect x="72" y="82" width="38" height="8" rx="2" fill="#1e293b" />
          <rect x="72" y="96" width="26" height="8" rx="2" fill="#1e293b" />
          {/* Radio / Official signal arcs */}
          <path d="M148 92 Q 160 70 148 50" stroke={strokeAccent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M162 100 Q 178 70 162 42" stroke={strokeAccent} strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
          {/* BNPB 117 emergency beacon */}
          <g transform="translate(204, 52)">
            <rect x="0" y="0" width="102" height="62" rx="8" fill="#111827" stroke="#f97316" strokeWidth="1.6" />
            <text x="16" y="24" fill="#94a3b8" fontSize="9" fontFamily="monospace">DARURAT BNPB</text>
            <text x="16" y="48" fill="#f97316" fontSize="22" fontWeight="bold" fontFamily="monospace">117</text>
          </g>
          <text x="16" y="24" fill="#64748b" fontSize="9" fontFamily="monospace">KOMUNIKASI HEMAT DAYA &amp; KANAL RESMI</text>
        </svg>
      )}

      {step === 7 && (
        <svg viewBox="0 0 360 160" fill="none" className="relative z-10 h-full w-full">
          {/* Structure inspection frame */}
          <g transform="translate(64, 52)">
            <path d="M4 30 L 34 6 L 64 30 V 74 H 4 V 30 Z" fill="#111827" stroke="#334155" strokeWidth="1.6" />
            {/* Structural crack warning */}
            <path d="M38 26 L 32 42 L 40 50 L 35 66" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Downed electrical line hazard marker */}
          <g transform="translate(154, 72)">
            <circle cx="16" cy="16" r="14" fill="#f59e0b" fillOpacity="0.14" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M18 7 L 11 17 H 17 L 14 25 L 22 15 H 16 L 18 7 Z" fill="#fbbf24" />
          </g>
          {/* Official green permit badge */}
          <g transform="translate(212, 54)">
            <rect x="0" y="0" width="96" height="58" rx="8" fill="#22c55e" fillOpacity="0.12" stroke="#22c55e" strokeWidth="1.6" />
            <circle cx="24" cy="29" r="10" fill="#22c55e" fillOpacity="0.2" stroke="#4ade80" strokeWidth="1.5" />
            <path d="M20 29 L 23 32 L 29 25" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="42" y="26" fill="#cbd5e1" fontSize="9" fontFamily="monospace">IZIN</text>
            <text x="42" y="39" fill="#4ade80" fontSize="10" fontWeight="bold" fontFamily="monospace">AMAN</text>
          </g>
          <text x="16" y="24" fill="#64748b" fontSize="9" fontFamily="monospace">INSPEKSI BAHAYA &amp; KONFIRMASI OTORITAS</text>
        </svg>
      )}
    </div>
  )
}
