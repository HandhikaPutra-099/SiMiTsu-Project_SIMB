import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, isReducedMotion, MOTION_EASE } from '../../motion/gsapSetup'

/**
 * Reusable editorial section heading component with masked typography reveal
 * and fine technical line drawing.
 *
 * Characteristics:
 * - Semantic <h2> with unbroken accessible DOM content.
 * - Masked kinetic line reveal (sliding up from hidden baseline).
 * - SVG/border technical line expansion.
 * - Full prefers-reduced-motion bypass.
 */
export default function SectionHeading({
  kicker,
  tag,
  title,
  description,
  className = '',
  id,
}) {
  const containerRef = useRef(null)
  const lineRef = useRef(null)
  const titleWrapperRef = useRef(null)
  const descRef = useRef(null)
  const kickerRef = useRef(null)

  useGSAP(
    () => {
      if (isReducedMotion() || !containerRef.current) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true,
        },
      })

      // 1. Technical rule expansion
      if (lineRef.current) {
        tl.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.6, ease: MOTION_EASE.editorial },
          0
        )
      }

      // 2. Kicker fade in
      if (kickerRef.current) {
        tl.fromTo(
          kickerRef.current,
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.5, ease: MOTION_EASE.editorial },
          0.1
        )
      }

      // 3. Masked title line reveal
      if (titleWrapperRef.current) {
        const titleInner = titleWrapperRef.current.querySelector('.heading-masked-inner')
        if (titleInner) {
          tl.fromTo(
            titleInner,
            { yPercent: 105, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9, ease: MOTION_EASE.editorial },
            0.15
          )
        }
      }

      // 4. Supporting editorial description reveal
      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: MOTION_EASE.editorial },
          0.35
        )
      }
    },
    { scope: containerRef }
  )

  return (
    <div ref={containerRef} className={`max-w-3xl ${className}`}>
      {/* Editorial Section Kicker */}
      <div ref={kickerRef} className="flex items-center gap-2.5 mb-3">
        {kicker && (
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0ea5e9]">
            {kicker}
          </span>
        )}
        <span
          ref={lineRef}
          className="h-px w-8 bg-[#1e293b]"
          aria-hidden="true"
        />
        {tag && (
          <span className="text-xs text-[#64748b] font-medium">{tag}</span>
        )}
      </div>

      {/* Masked Editorial Heading */}
      <div ref={titleWrapperRef} className="overflow-hidden">
        <h2
          id={id}
          className="heading-masked-inner text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight block"
        >
          {title}
        </h2>
      </div>

      {/* Supporting Editorial Description */}
      {description && (
        <p
          ref={descRef}
          className="mt-4 text-base text-[#94a3b8] leading-relaxed"
        >
          {description}
        </p>
      )}
    </div>
  )
}
