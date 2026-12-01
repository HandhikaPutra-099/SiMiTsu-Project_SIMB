import { useSyncExternalStore } from 'react'

let currentLenis = null
const listeners = new Set()

export function setGlobalLenis(instance) {
  currentLenis = instance
  listeners.forEach((callback) => callback())
}

export function getGlobalLenis() {
  return currentLenis
}

function subscribe(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

/**
 * Hook to access the active Lenis instance via useSyncExternalStore (React 19 safe).
 */
export function useLenis() {
  return useSyncExternalStore(subscribe, getGlobalLenis, () => null)
}
