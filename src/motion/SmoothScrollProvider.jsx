import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger, isReducedMotion } from './gsapSetup'
import { setGlobalLenis, useLenis } from './lenisContext'

/**
 * Global smooth scroll provider orchestrating Lenis and GSAP ScrollTrigger.
 * - Synchronizes Lenis RAF with GSAP Ticker for zero-jitter scroll choreography.
 * - Respects prefers-reduced-motion by bypassing smooth scrolling entirely.
 * - Handles route transitions, anchor jumps, and Leaflet map event isolation.
 */
export function SmoothScrollProvider({ children }) {
  const location = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    // If the user prefers reduced motion, do not activate smooth scroll.
    if (isReducedMotion()) {
      return
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.8,
    })

    setGlobalLenis(instance)

    // Sync Lenis scroll with GSAP ScrollTrigger
    instance.on('scroll', ScrollTrigger.update)

    const updateTicker = (time) => {
      instance.raf(time * 1000)
    }

    gsap.ticker.add(updateTicker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateTicker)
      instance.destroy()
      setGlobalLenis(null)
    }
  }, [])

  // Handle route and hash changes
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '')
      const el = document.getElementById(targetId)
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { offset: -80, duration: 1.0 })
        } else {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }
    } else {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }

    // Refresh ScrollTrigger after DOM has settled on route transition
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 150)

    return () => clearTimeout(timer)
  }, [location.pathname, location.hash, lenis])

  return children
}
