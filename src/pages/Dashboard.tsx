import { useEffect, useMemo, type ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Play,
  Signal,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { DepthSurface } from '@/components/ui/DepthSurface'
import { Chip, SampleBadge } from '@/components/ui/primitives'
import { TechTag, techKeyFor, type TechKey } from '@/components/ui/TechIcon'
import {
  CodeBrackets,
  EnergyCrystal,
  FeatureObject,
  GlassBook,
  NeuralCore,
  NodeGraph,
  SculptCertificate,
  SculptFlame,
  SculptTrophy,
} from '@/components/brand/InfernoIcons'
import { useApp } from '@/store/app'
import { useTheme } from '@/store/theme'
import { CHALLENGES, COURSES, HACKATHONS, LEADERBOARD } from '@/data/fireblaze'
import { LEVELS } from '@/lib/brand'
import { cn } from '@/lib/cn'

/* ============================================================
   HOME — THE IGNITION HUB (§5)
   A compact student overview, one signature asymmetric
   composition (featured course + integrated activity module),
   then quick actions, competitions and events. No marketing
   headline, no motivational paragraph.
   ============================================================ */

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function levelFor(xp: number) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  const next = LEVELS[idx + 1]
  const span = next ? next.min - LEVELS[idx].min : 1
  const into = xp - LEVELS[idx].min
  return {
    idx,
    name: LEVELS[idx].name,
    next,
    toNext: next ? next.min - xp : 0,
    pct: next ? Math.round((into / span) * 100) : 100,
  }
}

/** Smoothly counts up to a number. Respects reduced-motion. */
function CountUp({ value, className }: { value: number; className?: string }) {
  const reduced = useTheme((s) => s.reducedMotion)
  const mv = useMotionValue(0)
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString())
  useEffect(() => {
    if (reduced) {
      mv.set(value)
      return
    }
    const controls = animate(mv, value, { duration: 0.9, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [value, mv, reduced])
  return <motion.span className={className}>{text}</motion.span>
}

/* ---------------------------------------------------------- XP energy chamber (§13) */
function EnergyChamber({ pct, reduced }: { pct: number; reduced: boolean }) {
  return (
    <div className="relative">
      <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-[#0b0b0f] shadow-[0_1px_0_rgba(255,255,255,.06)_inset,0_2px_6px_rgba(0,0,0,.6)_inset]">
        <motion.div
          initial={reduced ? false : { width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full rounded-full bg-[linear-gradient(90deg,#B3300A,#FF791F_55%,#FFC28A)] shadow-[0_0_18px_rgba(255,121,31,.75)]"
        >
          {/* travelling illumination inside the chamber */}
          <span className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)] animate-[light-sweep_4.4s_ease-in-out_infinite] opacity-70" />
        </motion.div>
      </div>
      {/* comms port / cap */}
      <span className="absolute -right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#FFC28A] shadow-[0_0_10px_rgba(255,194,138,.9)]" />
    </div>
  )
}

/* ---------------------------------------------------------- quick action tile (§8) */
function QuickTile({
  icon,
  label,
  sub,
  onClick,
}: {
  icon: ReactNode
  label: string
  sub: string
  onClick: () => void
}) {
  return (
    <DepthSurface
      surface="obsidian-glass"
      tilt={7}
      className="edge-light group/q rounded-2xl hover:border-[rgba(255,121,31,.35)]"
    >
      <motion.button
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        onClick={onClick}
        className="flex h-full w-full items-center gap-3 rounded-2xl p-3 text-left"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center">{icon}</span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-1">{label}</span>
          <span className="block truncate text-[11px] text-3">{sub}</span>
        </span>
        <ArrowUpRight
          size={14}
          className="absolute right-2.5 top-2.5 text-3 opacity-0 transition-opacity group-hover/q:opacity-100"
        />
      </motion.button>
    </DepthSurface>
  )
}

export default function Dashboard() {
  const { xp, streak, profile, completedLessons, solvedChallenges } = useApp()
  const reduced = useTheme((s) => s.reducedMotion)
  const navigate = useNavigate()

  const course = COURSES[0]
  const lessons = useMemo(() => course.modules.flatMap((m) => m.lessons), [course])
  const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length
  const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0
  const nextLesson = lessons.find((l) => !completedLessons.includes(l.id)) ?? lessons[0]
  const nextModule = course.modules.find((m) => m.lessons.some((l) => l.id === nextLesson.id))
  const courseTech = [
    ...new Set(course.tech.map(techKeyFor).filter((k): k is TechKey => k !== null)),
  ].slice(0, 3)

  const challenge = CHALLENGES.find((c) => !solvedChallenges.includes(c.id)) ?? CHALLENGES[0]
  const level = levelFor(xp)
  const rank = LEADERBOARD.filter((r) => r.xp > xp).length + 1
  const upcoming = HACKATHONS.filter((h) => h.status === 'upcoming')

  /* deterministic weekly activity (prototype) — labelled as sample data */
  const week = useMemo(() => {
    const labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1
    return labels.map((l, i) => ({
      label: l,
      active: i >= Math.max(0, todayIdx - (streak - 1)) && i <= todayIdx,
      today: i === todayIdx,
    }))
  }, [streak])

  const QUICK: { icon: ReactNode; label: string; sub: string; onClick: () => void }[] = [
    { icon: <GlassBook size={26} />, label: 'Courses', sub: `${COURSES.length} programmes`, onClick: () => navigate('/learn') },
    { icon: <CodeBrackets size={26} />, label: 'Coding practice', sub: `${CHALLENGES.length} problems`, onClick: () => navigate('/challenges') },
    { icon: <SculptTrophy size={26} />, label: 'Hackathons', sub: 'Tech League arena', onClick: () => navigate('/hackathons') },
    { icon: <NodeGraph size={26} />, label: 'Campus community', sub: 'Clubs & discussions', onClick: () => navigate('/community') },
    { icon: <NeuralCore size={26} />, label: 'AI assistant', sub: 'Ask BLAZE', onClick: () => window.dispatchEvent(new Event('blaze:open')) },
    { icon: <SculptCertificate size={26} />, label: 'Certificates', sub: 'Your credentials', onClick: () => navigate('/profile') },
  ]

  return (
    <div className="flex flex-col gap-5 pt-2">
      {/* ---------------------------------------------------- compact overview */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-3">
            {greeting()},{' '}
            {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
          <h1 className="mt-1.5 font-display text-[clamp(1.3rem,4.4vw,1.8rem)] font-bold tracking-[-0.03em] text-1">
            {profile.name.split(' ')[0]}
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,121,31,.3)] bg-[rgba(255,121,31,.08)] px-3 py-1.5">
            <SculptFlame size={16} />
            <span className="text-[13px] font-bold text-1">{streak}</span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              day streak
            </span>
          </span>
          <span className="hidden items-center gap-2 rounded-full border border-[var(--hairline-strong)] px-3 py-1.5 sm:inline-flex">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">Level</span>
            <span className="text-[13px] font-bold text-1">{level.name}</span>
          </span>
        </div>
      </header>

      {/* ============================================ signature composition */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* ---------------- featured: Continue learning */}
        <DepthSurface
          surface="charcoal-plate"
          energy
          tilt={5}
          className="flex flex-col overflow-hidden lg:col-span-7"
        >
          <div className="relative h-[188px] shrink-0 overflow-hidden sm:h-[236px]">
            <FeatureObject className="absolute inset-0" />
            {/* fade the object into the plate */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(15,15,19,.85)_100%)]" />
            <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-5 sm:top-5">
              <Chip tone="blaze">In progress</Chip>
              <span className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--accent-ink)] backdrop-blur">
                {course.category}
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col px-4 pb-4 sm:px-5 sm:pb-5">
            <h2 className="font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-1 sm:text-[21px]">
              {course.short}
            </h2>

            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/[.08] bg-white/[.03] p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--soft-glass)]">
                <Play size={15} className="text-accent" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--on-charcoal-3)]">
                  {nextModule?.title ?? 'Next up'}
                </span>
                <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-1">
                  {nextLesson.title}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[10.5px] text-[var(--on-charcoal-3)]">
                {nextLesson.minutes}m
              </span>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[11px] text-[var(--on-charcoal-2)]">
                <span>
                  {doneCount} of {lessons.length} lessons
                </span>
                <span className="font-mono">{pct}%</span>
              </div>
              <EnergyChamber pct={pct} reduced={reduced} />
            </div>

            {courseTech.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {courseTech.map((t) => (
                  <TechTag key={t} name={t} />
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2.5">
              <NavLink to={`/lesson/${nextLesson.id}`}>
                <GlassButton iconLeft={<Play size={15} />}>Resume lesson</GlassButton>
              </NavLink>
              <NavLink to={`/courses/${course.id}`}>
                <GlassButton variant="secondary">Course overview</GlassButton>
              </NavLink>
            </div>
          </div>
        </DepthSurface>

        {/* ---------------- activity module: streak + XP + week + challenge */}
        <DepthSurface
          surface="obsidian-glass"
          tilt={4}
          className="flex flex-col overflow-hidden rounded-3xl lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2 px-4 pt-4 sm:px-5 sm:pt-5">
            <h2 className="font-display text-[15px] font-bold text-1">Your activity</h2>
            <SampleBadge label="Sample" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 px-4 sm:px-5">
            {/* streak — sculptural animated flame */}
            <div className="titanium relative overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center gap-2">
                <motion.span
                  animate={reduced ? {} : { scale: [1, 1.07, 1], rotate: [0, -2, 2, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="grid h-9 w-9 place-items-center"
                >
                  <SculptFlame size={30} />
                </motion.span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">Streak</span>
              </div>
              <div className="mt-2 font-display text-[24px] font-bold leading-none text-1">
                {streak}
                <span className="ml-1 text-[13px] font-semibold text-2">days</span>
              </div>
            </div>

            {/* XP — glowing energy chamber */}
            <div className="titanium relative overflow-hidden rounded-2xl p-3.5">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center">
                  <EnergyCrystal size={28} />
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">Total XP</span>
              </div>
              <div className="mt-2 font-display text-[24px] font-bold leading-none text-1">
                <CountUp value={xp} />
              </div>
            </div>
          </div>

          {/* level progression as a physical meter */}
          <div className="mt-4 px-4 sm:px-5">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
                {level.name} → {level.next?.name ?? 'Top'}
              </span>
              <span className="font-mono text-[10px] text-3">
                {level.next ? `${level.toNext.toLocaleString()} XP left` : 'Complete'}
              </span>
            </div>
            <EnergyChamber pct={level.pct} reduced={reduced} />
          </div>

          {/* weekly activity */}
          <div className="mt-4 px-4 sm:px-5">
            <div className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
              This week
            </div>
            <div className="flex items-end justify-between gap-1.5">
              {week.map((d, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.span
                    initial={reduced ? false : { height: 6 }}
                    animate={{ height: d.active ? (d.today ? 34 : 24) : 8 }}
                    transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      'w-full rounded-md',
                      d.today
                        ? 'bg-[linear-gradient(180deg,#FFC28A,#FF4500)] shadow-[0_0_14px_rgba(255,121,31,.7)]'
                        : d.active
                          ? 'bg-[var(--soft-glass)]'
                          : 'bg-[var(--hairline)]',
                    )}
                  />
                  <span className="font-mono text-[9px] text-3">{d.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* today's challenge — integrated, not a separate card */}
          <NavLink
            to="/challenges"
            className="group/ch mt-4 flex items-center gap-3 border-t border-[var(--hairline)] px-4 py-4 transition-colors hover:bg-white/[.02] sm:px-5"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--soft-glass)]">
              <Zap size={17} className="text-accent" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
                  Today&apos;s challenge
                </span>
                <Chip tone={challenge.difficulty === 'Hard' ? 'blaze' : 'muted'}>
                  {challenge.difficulty}
                </Chip>
              </span>
              <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-1">
                {challenge.title}
              </span>
              <span className="mt-1 flex items-center gap-3 text-[11px] text-3">
                <span className="inline-flex items-center gap-1.5">
                  <Signal size={12} /> {challenge.topic}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={12} /> ~{challenge.minutes} min
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
                  +{challenge.xp} XP
                </span>
              </span>
            </span>
            <ArrowRight
              size={16}
              className="shrink-0 text-3 transition-transform group-hover/ch:translate-x-0.5"
            />
          </NavLink>
        </DepthSurface>
      </div>

      {/* ---------------------------------------------------- compact stat strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: <TrendingUp size={17} />, label: 'Course progress', value: `${pct}%` },
          { icon: <SculptTrophy size={24} />, label: 'Campus rank', value: `#${rank}` },
          { icon: <CodeBrackets size={24} />, label: 'Challenges solved', value: `${solvedChallenges.length}` },
          { icon: <SculptCertificate size={24} />, label: 'Lessons complete', value: `${doneCount}` },
        ].map((s) => (
          <DepthSurface
            key={s.label}
            surface="blaze-plate"
            tilt={5}
            className="flex items-center gap-3 rounded-2xl px-3.5 py-3"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--hairline)] text-accent">
              {s.icon}
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[17px] font-bold leading-none text-1">
                {s.value}
              </span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-3">
                {s.label}
              </span>
            </span>
          </DepthSurface>
        ))}
      </div>

      {/* ---------------------------------------------------- quick + events */}
      <div className="grid items-start gap-4 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Quick access</h2>
          </div>
          <div className="grid grid-cols-1 gap-2.5 xs:grid-cols-2 xl:grid-cols-2">
            {QUICK.map((q) => (
              <QuickTile key={q.label} {...q} />
            ))}
          </div>
        </section>

        <section className="lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Upcoming events</h2>
            <CalendarDays size={16} className="text-3" />
          </div>

          <div className="flex flex-col gap-3">
            {upcoming.map((h) => {
              const date = h.timeline[0]?.date ?? h.duration
              return (
                <DepthSurface
                  key={h.id}
                  surface="obsidian-glass"
                  tilt={5}
                  className="edge-light rounded-3xl p-4"
                >
                  <NavLink to={`/hackathons/${h.id}`} className="flex items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center">
                      <SculptTrophy size={30} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
                        {h.season} · {h.name}
                      </span>
                      <span className="mt-0.5 block text-[13.5px] font-semibold leading-snug text-1">
                        {h.theme}
                      </span>
                    </span>
                  </NavLink>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-3">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={12} /> {date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={12} /> {h.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={12} /> {h.teamSize}
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                    <Chip tone="blaze" className="whitespace-nowrap">
                      Registration open
                    </Chip>
                    <GlassButton
                      size="sm"
                      className="shrink-0"
                      onClick={() => navigate(`/hackathons/${h.id}`)}
                    >
                      Register
                    </GlassButton>
                  </div>
                </DepthSurface>
              )
            })}
            {upcoming.length === 0 && (
              <p className="rounded-2xl border border-[var(--hairline)] p-4 text-[12.5px] text-3">
                No open registrations right now. Check the arena for the next season.
              </p>
            )}

            <NavLink
              to="/hackathons"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent"
            >
              All events
              <ArrowRight size={13} />
            </NavLink>
          </div>
        </section>
      </div>
    </div>
  )
}
