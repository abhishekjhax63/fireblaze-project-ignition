import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/* ------------------------------------------------------------
   Centralised demo state for the prototype.
   Everything here is clearly-labelled sample data — no real
   Fireblaze accounts, credentials or private systems.
   ------------------------------------------------------------ */

export type Profile = {
  name: string
  college: string
  branch: string
  city: string
  interests: string[]
  bio: string
  avatarSeed: string
}

export type Submission = {
  hackathonId: string
  teamName: string
  project: string
  status: 'draft' | 'submitted' | 'judging' | 'reviewed'
  updatedAt: string
}

type AppState = {
  /** Gamification */
  xp: number
  streak: number
  lastActive: string
  addXp: (n: number) => void

  /** Learning */
  completedLessons: string[]
  completeLesson: (id: string) => void
  isLessonDone: (id: string) => boolean

  /** Challenges */
  solvedChallenges: string[]
  solveChallenge: (id: string) => void

  /** Social / saves */
  saved: string[]
  toggleSaved: (id: string) => void
  liked: string[]
  toggleLike: (id: string) => void
  following: string[]
  toggleFollow: (id: string) => void

  /** Achievements */
  unlocked: string[]
  unlock: (id: string) => void

  /** CampusX */
  proposedEvents: ProposedEvent[]
  proposeEvent: (e: Omit<ProposedEvent, 'id' | 'createdAt' | 'status'>) => void

  /** Hackathon teams */
  submission: Submission | null
  setSubmission: (s: Submission | null) => void

  /** Profile / settings */
  profile: Profile
  updateProfile: (p: Partial<Profile>) => void
  notifications: { email: boolean; push: boolean; weekly: boolean; community: boolean }
  updateNotifications: (n: Partial<AppState['notifications']>) => void
  onboardingSeen: boolean
  dismissOnboarding: () => void
  resetDemo: () => void
}

export type ProposedEvent = {
  id: string
  college: string
  type: string
  attendance: string
  date: string
  venue: string
  support: string
  objectives: string
  status: 'submitted' | 'under review'
  createdAt: string
}

const defaultProfile: Profile = {
  name: 'Aarav Sharma',
  college: 'Amity University, Patna',
  branch: 'B.Tech · Computer Science',
  city: 'Patna, Bihar',
  interests: ['Artificial Intelligence', 'Full Stack', 'Data Science'],
  bio: 'Second-year CSE student building toward applied AI. Currently shipping small React + Python projects.',
  avatarSeed: 'aarav',
}

const initial = {
  xp: 2480,
  streak: 12,
  lastActive: new Date().toISOString(),
  completedLessons: ['pgp-ds-1', 'pgp-ds-2', 'pgp-ds-3', 'pgp-ds-4'] as string[],
  solvedChallenges: ['c1', 'c2'] as string[],
  saved: [] as string[],
  liked: [] as string[],
  following: ['f1'] as string[],
  unlocked: ['ach-spark', 'ach-ember'] as string[],
  proposedEvents: [] as ProposedEvent[],
  submission: null as Submission | null,
  profile: defaultProfile,
  notifications: { email: true, push: false, weekly: true, community: true },
  onboardingSeen: false,
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      ...initial,

      addXp: (n) => set((s) => ({ xp: s.xp + n })),

      completeLesson: (id) =>
        set((s) =>
          s.completedLessons.includes(id)
            ? s
            : { completedLessons: [...s.completedLessons, id], xp: s.xp + 40 },
        ),
      isLessonDone: (id) => get().completedLessons.includes(id),

      solveChallenge: (id) =>
        set((s) =>
          s.solvedChallenges.includes(id)
            ? s
            : { solvedChallenges: [...s.solvedChallenges, id], xp: s.xp + 120 },
        ),

      toggleSaved: (id) =>
        set((s) => ({
          saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id],
        })),
      toggleLike: (id) =>
        set((s) => ({
          liked: s.liked.includes(id) ? s.liked.filter((x) => x !== id) : [...s.liked, id],
        })),
      toggleFollow: (id) =>
        set((s) => ({
          following: s.following.includes(id)
            ? s.following.filter((x) => x !== id)
            : [...s.following, id],
        })),

      unlock: (id) =>
        set((s) => (s.unlocked.includes(id) ? s : { unlocked: [...s.unlocked, id] })),

      proposeEvent: (e) =>
        set((s) => ({
          proposedEvents: [
            {
              ...e,
              id: `ev-${Date.now()}`,
              status: 'submitted' as const,
              createdAt: new Date().toISOString(),
            },
            ...s.proposedEvents,
          ],
        })),

      setSubmission: (submission) => set({ submission }),

      updateProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      updateNotifications: (n) =>
        set((s) => ({ notifications: { ...s.notifications, ...n } })),
      dismissOnboarding: () => set({ onboardingSeen: true }),
      resetDemo: () => set({ ...initial, onboardingSeen: true }),
    }),
    { name: 'fireblaze.demo.v1' },
  ),
)
