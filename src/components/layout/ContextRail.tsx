import { NavLink } from 'react-router-dom'
import { Flame, Zap, CalendarDays, ArrowRight, Trophy } from 'lucide-react'
import { useApp } from '@/store/app'
import { LEVELS } from '@/lib/brand'
import { HACKATHONS } from '@/data/fireblaze'
import { GlassCard, Progress } from '@/components/ui/primitives'

/* Contextual right rail (§17) — desktop-only companion to the workspace.
   Surfaces the student's live progress and the next committed action. */

function levelFor(xp: number) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  const next = LEVELS[idx + 1]
  const span = next ? next.min - LEVELS[idx].min : 1
  const into = xp - LEVELS[idx].min
  return { idx, next, pct: next ? (into / span) * 100 : 100 }
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export function ContextRail() {
  const { xp, streak } = useApp()
  const lvl = levelFor(xp)
  const nextEvent = HACKATHONS.find((h) => h.status === 'upcoming') ?? HACKATHONS[0]
  const today = new Date().getDay() // 0 Sun .. 6 Sat
  const todayIdx = (today + 6) % 7 // Monday-first

  return (
    <aside className="hidden w-[300px] shrink-0 flex-col gap-5 py-4 pr-4 xl:flex xl:pr-6" aria-label="Context">
      {/* progress */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">Your level</span>
          <span className="font-display text-[13px] font-bold text-accent">{LEVELS[lvl.idx].name}</span>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-[1.7rem] font-bold leading-none tracking-[-0.02em] text-1">
            {xp.toLocaleString()}
          </span>
          <span className="font-mono text-[11px] text-3">XP</span>
        </div>
        <div className="mt-3">
          <Progress value={lvl.pct} />
        </div>
        <p className="mt-2.5 text-[11.5px] text-2">
          {lvl.next
            ? `${(lvl.next.min - xp).toLocaleString()} XP to ${lvl.next.name}`
            : 'Top level reached — prototype data.'}
        </p>
      </GlassCard>

      {/* streak week */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">This week</span>
          <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-1">
            <Flame size={13} className="text-accent" /> {streak}d
          </span>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {DAYS.map((d, i) => {
            const done = i <= todayIdx
            const isToday = i === todayIdx
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <span
                  className={
                    'grid h-8 w-full place-items-center rounded-lg text-[10px] font-bold ' +
                    (isToday
                      ? 'bg-[linear-gradient(180deg,#FFC28A,#FF791F)] text-[#1a0d02]'
                      : done
                        ? 'bg-[var(--soft-glass)] text-[var(--accent-ink)]'
                        : 'bg-[var(--hairline)] text-3')
                  }
                >
                  {done ? '✓' : ''}
                </span>
                <span className="font-mono text-[9px] text-3">{d}</span>
              </div>
            )
          })}
        </div>
      </GlassCard>

      {/* next event */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">Up next</span>
          <CalendarDays size={15} className="text-3" />
        </div>
        <div className="mt-3 flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hairline)]">
            <Trophy size={17} className="text-accent" />
          </span>
          <div className="min-w-0">
            <div className="font-display text-[13.5px] font-bold text-1">
              {nextEvent.season} · {nextEvent.theme}
            </div>
            <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-3">
              {nextEvent.status === 'upcoming' ? 'Registration open' : nextEvent.status}
            </div>
          </div>
        </div>
        <NavLink to={`/hackathons/${nextEvent.id}`} className="mt-4 block">
          <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-accent">
            View details <ArrowRight size={13} />
          </span>
        </NavLink>
      </GlassCard>

      {/* quick jump */}
      <div className="flex flex-wrap gap-2">
        {[
          { to: '/challenges', label: 'Daily challenge', icon: Zap },
          { to: '/achievements', label: 'Achievements', icon: Trophy },
        ].map((q) => {
          const Icon = q.icon
          return (
            <NavLink
              key={q.to}
              to={q.to}
              className="glass edge-light inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-[12.5px] font-semibold text-2 transition-colors hover:text-1"
            >
              <Icon size={14} className="text-accent" />
              {q.label}
            </NavLink>
          )
        })}
      </div>
    </aside>
  )
}
