import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { NAV } from './nav'
import { useApp } from '@/store/app'
import { useMediaQuery } from '@/lib/useMediaQuery'
import { LEVELS } from '@/lib/brand'
import { Progress } from '@/components/ui/primitives'
import { cn } from '@/lib/cn'

function levelFor(xp: number) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  const next = LEVELS[idx + 1]
  const span = next ? next.min - LEVELS[idx].min : 1
  const into = xp - LEVELS[idx].min
  return { idx, next, pct: next ? (into / span) * 100 : 100 }
}

export function SideNav() {
  const { xp, streak } = useApp()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const lvl = levelFor(xp)
  const groups: { key: string; label: string }[] = [
    { key: 'primary', label: 'Platform' },
    { key: 'grow', label: 'Grow' },
    { key: 'meta', label: 'More' },
  ]

  return (
    <aside className="sticky top-0 hidden h-dvh w-[264px] shrink-0 flex-col gap-6 border-r border-[var(--hairline)] px-4 py-6 lg:flex">
      <NavLink to="/" className="flex items-center gap-3 px-2" aria-label="Fireblaze home">
        {isDesktop ? (
          <motion.span layoutId="fireblaze-emblem" className="grid place-items-center">
            <FireblazeMark size={38} />
          </motion.span>
        ) : (
          <FireblazeMark size={38} />
        )}
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-bold tracking-[0.14em] text-1">
            FIREBLAZE
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-3">
            Ignite the future
          </span>
        </span>
      </NavLink>

      <nav className="flex flex-1 flex-col gap-5 overflow-y-auto no-scrollbar" aria-label="Sections">
        {groups.map((g) => {
          const items = NAV.filter((n) => n.group === g.key)
          if (!items.length) return null
          return (
            <div key={g.key} className="flex flex-col gap-1">
              <div className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-3">
                {g.label}
              </div>
              {items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold transition-colors',
                        isActive ? 'text-1' : 'text-2 hover:text-1 hover:bg-[var(--glass-bg)]',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span className="absolute inset-0 -z-10 rounded-xl bg-[linear-gradient(90deg,rgba(255,129,40,.18),rgba(255,129,40,.04))] ring-1 ring-inset ring-[rgba(255,129,40,.28)]" />
                        )}
                        <Icon
                          size={17}
                          strokeWidth={isActive ? 2.3 : 1.9}
                          className={isActive ? 'text-accent' : 'text-3 group-hover:text-2'}
                        />
                        {item.label}
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>
          )
        })}
      </nav>

      <div className="glass edge-light rounded-2xl p-3.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">Level</span>
          <span className="font-display text-[13px] font-bold text-accent">
            {LEVELS[lvl.idx].name}
          </span>
        </div>
        <div className="mt-2">
          <Progress value={lvl.pct} />
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-2">
          <span className="font-mono">{xp.toLocaleString()} XP</span>
          <span className="inline-flex items-center gap-1 text-accent">
            <Flame size={12} /> {streak}d
          </span>
        </div>
      </div>
    </aside>
  )
}
