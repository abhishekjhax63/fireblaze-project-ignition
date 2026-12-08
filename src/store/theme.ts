import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemeName = 'obsidian' | 'crystal'

type ThemeState = {
  theme: ThemeName
  reducedMotion: boolean
  setTheme: (t: ThemeName) => void
  toggleTheme: () => void
  setReducedMotion: (v: boolean) => void
}

export const useTheme = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'obsidian',
      reducedMotion: false,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set({ theme: get().theme === 'obsidian' ? 'crystal' : 'obsidian' }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
    }),
    { name: 'fireblaze.theme' },
  ),
)

/** Apply the current theme to <html> so CSS variables cascade. */
export function applyTheme(theme: ThemeName) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta)
    meta.setAttribute('content', theme === 'obsidian' ? '#101010' : '#FFF5EC')
}
