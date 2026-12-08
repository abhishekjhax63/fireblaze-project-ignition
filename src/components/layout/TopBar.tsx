import { useMemo, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell,
  Search,
  Flame,
  GraduationCap,
  Swords,
  Terminal,
  MessageSquare,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { Avatar } from '@/components/ui/primitives'
import { Sheet } from '@/components/ui/Modal'
import { useApp } from '@/store/app'
import { useMediaQuery } from '@/lib/useMediaQuery'
import { COURSES, CHALLENGES, HACKATHONS, POSTS } from '@/data/fireblaze'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------
   Compact application header (§4, §5).
   Search · streak · notifications · profile. On desktop the
   brand lives in the sidebar, so the header starts with search.
   ------------------------------------------------------------ */

type Result = { id: string; label: string; sub: string; to: string; kind: string }

function useResults(q: string): Result[] {
  return useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    const out: Result[] = []
    for (const c of COURSES)
      if ((c.short + c.category + c.summary).toLowerCase().includes(term))
        out.push({ id: `course-${c.id}`, label: c.short, sub: `${c.category} · ${c.mode}`, to: `/courses/${c.id}`, kind: 'Course' })
    for (const c of CHALLENGES)
      if ((c.title + c.topic).toLowerCase().includes(term))
        out.push({ id: `ch-${c.id}`, label: c.title, sub: `${c.difficulty} · ${c.topic}`, to: '/challenges', kind: 'Challenge' })
    for (const h of HACKATHONS)
      if ((h.name + h.theme + h.season).toLowerCase().includes(term))
        out.push({ id: `hk-${h.id}`, label: `${h.season} · ${h.theme}`, sub: h.format, to: `/hackathons/${h.id}`, kind: 'Hackathon' })
    for (const p of POSTS)
      if ((p.title + p.author + p.tag).toLowerCase().includes(term))
        out.push({ id: `post-${p.id}`, label: p.title, sub: `${p.author} · ${p.tag}`, to: '/community', kind: 'Discussion' })
    return out.slice(0, 8)
  }, [q])
}

const KIND_ICON = {
  Course: GraduationCap,
  Challenge: Swords,
  Hackathon: Terminal,
  Discussion: MessageSquare,
} as const

export function TopBar() {
  const { streak, profile } = useApp()
  const [searchOpen, setSearchOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  return (
    <header className="safe-top sticky top-0 z-40 mb-1 border-b border-[var(--hairline)] bg-[color-mix(in_srgb,var(--canvas)_84%,transparent)] px-4 backdrop-blur-xl sm:px-6">
      <div className="flex h-14 items-center gap-3">
        {/* brand — mobile only; on desktop the emblem lives in the sidebar, so the
            opening animation always has exactly one shared-element target (§3) */}
        {!isDesktop && (
          <NavLink to="/" className="flex items-center gap-2.5" aria-label="Fireblaze home">
            <motion.span layoutId="fireblaze-emblem" className="grid place-items-center">
              <FireblazeMark size={30} />
            </motion.span>
            <span className="hidden font-display text-[15px] font-bold tracking-[0.14em] text-1 sm:inline">
              FIREBLAZE
            </span>
          </NavLink>
        )}

        {/* desktop search field */}
        <button
          onClick={() => setSearchOpen(true)}
          className="glass edge-light hidden h-10 flex-1 items-center gap-2 rounded-2xl px-3.5 text-left sm:flex lg:max-w-xl"
          aria-label="Search"
        >
          <Search size={15} className="text-3" />
          <span className="text-[13px] text-3">Search courses, challenges, people…</span>
          <kbd className="ml-auto rounded-md border border-[var(--hairline-strong)] px-1.5 py-0.5 font-mono text-[10px] text-3">
            /
          </kbd>
        </button>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <span className="glass edge-light hidden h-10 items-center gap-1.5 rounded-2xl px-3 text-[12.5px] font-semibold text-1 md:inline-flex">
            <Flame size={14} className="text-accent" />
            {streak}d
          </span>

          {/* mobile search trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className="glass edge-light grid h-10 w-10 place-items-center rounded-2xl text-2 transition-colors hover:text-1 sm:hidden"
          >
            <Search size={16} />
          </button>

          <NotificationsButton />

          <NavLink to="/profile" className="ml-0.5" aria-label="Your profile">
            <Avatar seed={profile.avatarSeed} name={profile.name} size={36} />
          </NavLink>
        </div>
      </div>

      <SearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}

/* ---------------------------------------------------------- Notifications */
type Notice = { id: string; icon: typeof Bell; title: string; body: string; to: string }

function NotificationsButton() {
  const { streak, solvedChallenges } = useApp()
  const [open, setOpen] = useState(false)

  const notices: Notice[] = [
    {
      id: 'n1',
      icon: Flame,
      title: `Keep your ${streak}-day streak alive`,
      body: 'A short lesson today keeps the chain going.',
      to: '/learn',
    },
    {
      id: 'n2',
      icon: Swords,
      title: 'New daily challenge is ready',
      body: `You have solved ${solvedChallenges.length} challenges so far.`,
      to: '/challenges',
    },
    {
      id: 'n3',
      icon: Terminal,
      title: 'Tech League Season 6 — registration open',
      body: 'Team up and register for the upcoming arena.',
      to: '/hackathons',
    },
    {
      id: 'n4',
      icon: MessageSquare,
      title: 'New replies in Campus Community',
      body: 'Someone answered your discussion thread.',
      to: '/community',
    },
  ]

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Notifications"
        className="glass edge-light relative grid h-10 w-10 place-items-center rounded-2xl text-2 transition-colors hover:text-1"
      >
        <Bell size={16} />
        <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-deep)] ring-2 ring-[var(--canvas)]" />
      </button>

      <Sheet open={open} onClose={() => setOpen(false)} title="Notifications">
        <div className="mb-3 flex items-center gap-2 text-[11px] text-3">
          <Sparkles size={13} className="text-accent" />
          Demo notifications — generated locally, nothing is sent.
        </div>
        <div className="flex flex-col gap-2">
          {notices.map((n) => {
            const Icon = n.icon
            return (
              <NavLink
                key={n.id}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-start gap-3 rounded-2xl border border-[var(--hairline)] p-3 transition-colors hover:border-[var(--hairline-strong)]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--hairline)]">
                  <Icon size={16} className="text-accent" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-semibold text-1">{n.title}</span>
                  <span className="mt-0.5 block text-[12px] text-2">{n.body}</span>
                </span>
                <ArrowRight size={15} className="mt-2 shrink-0 text-3" />
              </NavLink>
            )
          })}
        </div>
      </Sheet>
    </>
  )
}

/* ---------------------------------------------------------- Search */
function SearchSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const results = useResults(q)
  const navigate = useNavigate()

  const go = (to: string) => {
    onClose()
    setQ('')
    navigate(to)
  }

  return (
    <Sheet open={open} onClose={onClose} title="Search Fireblaze">
      <label className="glass edge-light mb-4 flex h-11 items-center gap-2 rounded-2xl px-3.5">
        <Search size={15} className="text-3" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Courses, challenges, hackathons, people…"
          aria-label="Search query"
          className="w-full bg-transparent text-[14px] text-1 outline-none placeholder:text-3"
        />
      </label>

      <AnimatePresence mode="popLayout">
        {q.trim() === '' ? (
          <motion.div
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-wrap gap-2 py-1"
          >
            {['Python', 'Generative AI', 'Two Sum', 'Tech League', 'Cloud'].map((s) => (
              <button
                key={s}
                onClick={() => setQ(s)}
                className="rounded-full border border-[var(--hairline-strong)] px-3 py-1.5 text-[12px] font-semibold text-2 transition-colors hover:border-[rgba(255,121,31,.4)] hover:text-1"
              >
                {s}
              </button>
            ))}
          </motion.div>
        ) : results.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-2 text-[13px] text-3"
          >
            No matches in the demo catalogue. Try a technology or a topic.
          </motion.p>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-2"
          >
            {results.map((r) => {
              const Icon = KIND_ICON[r.kind as keyof typeof KIND_ICON] ?? Search
              return (
                <button
                  key={r.id}
                  onClick={() => go(r.to)}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border border-[var(--hairline)] p-3 text-left transition-colors',
                    'hover:border-[var(--hairline-strong)]',
                  )}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--hairline)]">
                    <Icon size={16} className="text-accent" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold text-1">{r.label}</span>
                    <span className="mt-0.5 block truncate text-[12px] text-2">{r.sub}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.14em] text-3">
                    {r.kind}
                  </span>
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  )
}
