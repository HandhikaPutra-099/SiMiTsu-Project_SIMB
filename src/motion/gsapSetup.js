import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugins once globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Standardized easing curves for the Cinematic Scientific Editorial direction.
 * Avoids bouncy cartoony overshoots; favors precise, deliberate deceleration.
 */
export const MOTION_EASE = {
  // Primary editorial reveal: graceful deceleration, high initial velocity
  editorial: 'power3.out',
  // Scientific precision: crisp and immediate settle
  expo: 'expo.out',
  // Smooth transitions between states
  smooth: 'power2.inOut',
  // Technical line drawing / progress tracking
  linear: 'none',
}

export const MOTION_DURATION = {
  instant: 0.15,
  fast: 0.35,
  medium: 0.65,
  slow: 1.0,
  deliberate: 1.4,
}

/**
 * Check whether the client prefers reduced motion.
 */
export function isReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export { gsap, ScrollTrigger }
