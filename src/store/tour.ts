import { create } from 'zustand'

export type TourStop = { path: string; title: string; blurb: string }

/** Guided product tour used by the Executive Presentation Mode. */
export const TOUR_STOPS: TourStop[] = [
  {
    path: '/dashboard',
    title: 'The Ignition Dashboard',
    blurb: 'A student home that reacts to real progress through the signature Ignition Core.',
  },
  {
    path: '/learn',
    title: 'The Skill Universe',
    blurb: 'Course discovery paired with a navigable 3D map of how skills connect.',
  },
  {
    path: '/challenges',
    title: 'Daily challenges',
    blurb: 'Short problems, instant feedback, streaks and XP that build a daily habit.',
  },
  {
    path: '/hackathons',
    title: 'Hackathon Arena',
    blurb: 'The Tech League reimagined as a cinematic arena with a real team workspace.',
  },
  {
    path: '/community',
    title: 'Community',
    blurb: 'An editorial feed for project write-ups, questions and learning logs.',
  },
  {
    path: '/achievements',
    title: 'Blaze Rewards',
    blurb: 'Achievement badges milled from the five-block mark, cast in distinct materials.',
  },
  {
    path: '/profile',
    title: 'Student identity',
    blurb: 'A premium digital student card with an editable, local-first profile.',
  },
]

type TourState = {
  index: number | null
  start: () => void
  stop: (i: number) => void
  next: () => void
  prev: () => void
  end: () => void
}

export const useTour = create<TourState>((set) => ({
  index: null,
  start: () => set({ index: 0 }),
  stop: (i) => set({ index: i }),
  next: () => set((s) => (s.index === null ? s : { index: Math.min(s.index + 1, TOUR_STOPS.length - 1) })),
  prev: () => set((s) => (s.index === null ? s : { index: Math.max(s.index - 1, 0) })),
  end: () => set({ index: null }),
}))
