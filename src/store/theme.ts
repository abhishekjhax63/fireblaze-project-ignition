import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/* FIREBLAZE OS uses ONE permanent theme (spec §1, §2).
   No day/night mode, no theme switcher — only a motion preference. */
type PrefsState = {
  reducedMotion: boolean
  setReducedMotion: (v: boolean) => void
}

export const useTheme = create<PrefsState>()(
  persist(
    (set) => ({
      reducedMotion: false,
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
    }),
    { name: 'fireblaze.prefs' },
  ),
)

/** Reflect the motion preference on <html> so CSS can react. */
export function applyMotionPreference(reducedMotion: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-reduce-motion', reducedMotion ? 'true' : 'false')
}
