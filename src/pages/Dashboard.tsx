import { useEffect, useMemo, type ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Award,
  CalendarDays,
  Clock,
  Code2,
  Flame,
  GraduationCap,
  MapPin,
  Play,
  Signal,
  Sparkles,
  Swords,
  TrendingUp,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { Chip, GlassCard } from '@/components/ui/primitives'
import { CourseArt } from '@/components/cards/CourseCard'
import { TechTag, techKeyFor, type TechKey } from '@/components/ui/TechIcon'
import { useApp } from '@/store/app'
import { useTheme } from '@/store/theme'
import { CHALLENGES, COURSES, HACKATHONS, LEADERBOARD } from '@/data/fireblaze'
import { LEVELS } from '@/lib/brand'
import { cn } from '@/lib/cn'

/* ============================================================
   HOME DASHBOARD — §5
   A student home, not a landing page: greeting, progress,
   the active course, quick actions, today's challenge and
   upcoming events. Every control performs a real action.
   ============================================================ */

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

/** Smoothly counts up to a number (§11). Respects reduced-motion. */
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

function levelFor(xp: number) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  const next = LEVELS[idx + 1]
  return { name: LEVELS[idx].name, next, toNext: next ? next.min - xp : 0 }
}

/* ---------------------------------------------------------- overview tile */
function StatTile({
  icon: Icon,
  value,
  label,
  accent,
  children,
}: {
  icon: LucideIcon
  value?: string
  label: string
  accent?: boolean
  children?: ReactNode
}) {
  return (
    <GlassCard shape="panel" className="flex items-center gap-3 p-3.5">
      <span
        className={cn(
          'grid h-10 w-10 shrink-0 place-items-center rounded-2xl',
          accent ? 'bg-[var(--soft-glass)] text-accent' : 'bg-[var(--hairline)] text-2',
        )}
      >
        <Icon size={17} />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-[17px] font-bold leading-none tracking-[-0.01em] text-1">
          {children ?? value}
        </span>
        <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-3">
          {label}
        </span>
      </span>
    </GlassCard>
  )
}

/* ---------------------------------------------------------- quick access tile */
function QuickTile({
  icon: Icon,
  label,
  sub,
  onClick,
}: {
  icon: LucideIcon
  label: string
  sub: string
  onClick: () => void
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      onClick={onClick}
      className="glass edge-light flex items-center gap-3 rounded-2xl p-3 text-left transition-colors hover:border-[rgba(255,129,40,.35)]"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--soft-glass)] text-accent">
        <Icon size={18} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-semibold text-1">{label}</span>
        <span className="block truncate text-[11px] text-3">{sub}</span>
      </span>
    </motion.button>
  )
}

export default function Dashboard() {
  const { xp, streak, profile, completedLessons, solvedChallenges } = useApp()
  const navigate = useNavigate()

  /* active course + real lesson progress */
  const course = COURSES[0]
  const lessons = useMemo(() => course.modules.flatMap((m) => m.lessons), [course])
  const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length
  const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0
  const nextLesson = lessons.find((l) => !completedLessons.includes(l.id)) ?? lessons[0]
  const nextModule = course.modules.find((m) => m.lessons.some((l) => l.id === nextLesson.id))
  const courseTech = [
    ...new Set(
      course.tech.map(techKeyFor).filter((k): k is TechKey => k !== null),
    ),
  ].slice(0, 3)

  const challenge = CHALLENGES.find((c) => !solvedChallenges.includes(c.id)) ?? CHALLENGES[0]
  const level = levelFor(xp)
  const rank = LEADERBOARD.filter((r) => r.xp > xp).length + 1
  const upcoming = HACKATHONS.filter((h) => h.status === 'upcoming')

  const QUICK: { icon: LucideIcon; label: string; sub: string; onClick: () => void }[] = [
    { icon: GraduationCap, label: 'Courses', sub: `${COURSES.length} programmes`, onClick: () => navigate('/learn') },
    { icon: Code2, label: 'Coding practice', sub: `${CHALLENGES.length} problems`, onClick: () => navigate('/challenges') },
    { icon: Trophy, label: 'Hackathons', sub: 'Tech League arena', onClick: () => navigate('/hackathons') },
    { icon: Users, label: 'Campus community', sub: 'Clubs & discussions', onClick: () => navigate('/community') },
    { icon: Sparkles, label: 'AI assistant', sub: 'Ask BLAZE', onClick: () => window.dispatchEvent(new Event('blaze:open')) },
    { icon: Award, label: 'Certificates', sub: 'Your credentials', onClick: () => navigate('/profile') },
  ]

  return (
    <div className="flex flex-col gap-5 pt-2">
      {/* ---------------------------------------------------- overview */}
      <header>
        <div className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-3">
          {greeting()} ·{' '}
          {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
        <h1 className="mt-1.5 font-display text-[clamp(1.35rem,4.6vw,1.9rem)] font-bold tracking-[-0.03em] text-1">
          {profile.name.split(' ')[0]}&apos;s dashboard
        </h1>
        <p className="mt-1 text-[12.5px] text-2">
          You&apos;re at <span className="font-semibold text-accent">{level.name}</span> level
          {level.next ? ` · ${level.toNext.toLocaleString()} XP to ${level.next.name}` : ' · top level reached'}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile icon={Flame} label="Learning streak" value={`${streak} days`} />
        <StatTile icon={Zap} label="Total XP" accent>
          <CountUp value={xp} />
        </StatTile>
        <StatTile icon={Trophy} label="Campus ranking" value={`#${rank}`} />
        <StatTile icon={TrendingUp} label="Learning progress" value={`${pct}%`} />
      </div>

      {/* ---------------------------------------- continue + daily */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Continue learning — the dominant card */}
        <GlassCard shape="plate" className="flex flex-col p-4 sm:p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[15px] font-bold text-1">Continue learning</h2>
            <Chip tone="blaze">In progress</Chip>
          </div>

          <NavLink to={`/courses/${course.id}`} className="group mt-4 block">
            <CourseArt category={course.category} className="aspect-[16/9] sm:aspect-[16/7]" />
          </NavLink>

          <div className="mt-4 flex flex-1 flex-col">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
              {course.category}
            </div>
            <h3 className="mt-1 font-display text-[18px] font-bold leading-snug tracking-[-0.015em] text-1">
              {course.short}
            </h3>

            <div className="mt-3 rounded-2xl border border-[var(--hairline)] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
                {nextModule?.title ?? 'Next up'}
              </div>
              <div className="mt-1 flex items-center gap-2 text-[13px] font-semibold text-1">
                <Play size={13} className="shrink-0 text-accent" />
                <span className="truncate">{nextLesson.title}</span>
                <span className="ml-auto shrink-0 font-mono text-[10.5px] text-3">
                  {nextLesson.minutes}m
                </span>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[11px] text-3">
                <span>
                  {doneCount} of {lessons.length} lessons
                </span>
                <span className="font-mono">{pct}%</span>
              </div>
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--hairline-strong)]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-[linear-gradient(90deg,#FFB16B,#FF8128)] shadow-[0_0_12px_rgba(255,129,40,.6)]"
                />
              </div>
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
        </GlassCard>

        {/* Daily challenge */}
        <GlassCard shape="plate" className="flex flex-col p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[15px] font-bold text-1">Daily challenge</h2>
            <Chip tone={challenge.difficulty === 'Hard' ? 'blaze' : 'muted'}>
              {challenge.difficulty}
            </Chip>
          </div>

          <div className="mt-4 flex items-center gap-3 text-[11.5px] text-3">
            <span className="inline-flex items-center gap-1.5">
              <Signal size={13} /> {challenge.topic}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} /> ~{challenge.minutes} min
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-accent">
              <Zap size={13} /> +{challenge.xp} XP
            </span>
          </div>

          <h3 className="mt-3.5 font-display text-[17px] font-bold leading-snug tracking-[-0.01em] text-1">
            {challenge.title}
          </h3>
          <p className="mt-2 line-clamp-4 text-[12.5px] leading-relaxed text-2">
            {challenge.statement}
          </p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
            <GlassButton
              onClick={() => navigate('/challenges')}
              iconLeft={<Swords size={15} />}
              iconRight={<ArrowRight size={15} />}
            >
              Start challenge
            </GlassButton>
            <span className="text-[11px] text-3">
              Solved {solvedChallenges.length} of {CHALLENGES.length}
            </span>
          </div>
        </GlassCard>
      </div>

      {/* ---------------------------------------- quick access + events */}
      <div className="grid items-start gap-4 lg:grid-cols-12">
        <GlassCard shape="plate" className="p-4 sm:p-5 lg:col-span-7">
          <h2 className="font-display text-[15px] font-bold text-1">Quick access</h2>
          <div className="mt-4 grid grid-cols-1 gap-2.5 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {QUICK.map((q) => (
              <QuickTile key={q.label} {...q} />
            ))}
          </div>
        </GlassCard>

        <GlassCard shape="plate" className="p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Upcoming events</h2>
            <CalendarDays size={16} className="text-3" />
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {upcoming.map((h) => {
              const date = h.timeline[0]?.date ?? h.duration
              return (
                <div
                  key={h.id}
                  className="rounded-2xl border border-[var(--hairline)] p-3.5"
                >
                  <NavLink to={`/hackathons/${h.id}`} className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--soft-glass)]">
                      <Trophy size={17} className="text-accent" />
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
                </div>
              )
            })}
            {upcoming.length === 0 && (
              <p className="rounded-2xl border border-[var(--hairline)] p-4 text-[12.5px] text-3">
                No open registrations right now. Check the arena for the next season.
              </p>
            )}
          </div>

          <NavLink
            to="/hackathons"
            className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent"
          >
            All events
            <ArrowRight size={13} />
          </NavLink>
        </GlassCard>
      </div>
    </div>
  )
}
