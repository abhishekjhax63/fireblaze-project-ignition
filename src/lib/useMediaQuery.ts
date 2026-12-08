import { useSyncExternalStore } from 'react'

/**
 * Subscribe to a CSS media query. Used to render the brand emblem in the
 * sidebar on desktop and in the header on mobile so that the opening
 * animation always has exactly one shared-element target (§3, §4, §17).
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = (onChange: () => void) => {
    if (typeof window === 'undefined') return () => {}
    const mql = window.matchMedia(query)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }
  const getSnapshot = () =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
