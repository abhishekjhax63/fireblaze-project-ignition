import { useMemo } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Flame,
  Sparkles,
  Zap,
  CalendarDays,
  Users,
  Trophy,
  BookOpen,
  Play,
} from 'lucide-react'
import { IgnitionCore } from '@/components/three/IgnitionCore'
import { GlassButton } from '@/components/ui/GlassButton'
import {
  Chip,
  GlassCard,
  Progress,
  Ring,
  SampleBadge,
  SectionHeading,
} from '@/components/ui/primitives'
import { CourseCard } from '@/components/cards/CourseCard'
import { Avatar } from '@/components/ui/primitives'
import { useApp } from '@/store/app'
import { COURSES, HACKATHONS, POSTS, CHALLENGES } from '@/data/fireblaze'
import { LEVELS, LOGO_BLOCKS } from '@/lib/brand'
import { cn } from '@/lib/cn'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Dashboard() {
  const { xp, streak, profile, completedLessons, solvedChallenges, following, unlocked } = useApp()

  const pillars = useMemo(
    () => [
      { core: 'Knowledge', value: Math.min(100, completedLessons.length * 9 + 26), hint: 'Lessons completed' },
      { core: 'Skills', value: Math.min(100, solvedChallenges.length * 18 + 28), hint: 'Challenges solved' },
      { core: 'Consistency', value: Math.min(100, (streak / 14) * 100), hint: 'Learning streak' },
      { core: 'Community', value: Math.min(100, following.length * 22 + 24), hint: 'People & groups' },
      { core: 'Achievements', value: Math.min(100, unlocked.length * 20 + 22), hint: 'Milestones reached' },
    ],
    [completedLessons.length, solvedChallenges.length, streak, following.length, unlocked.length],
  )

  const lit = pillars.filter((p) => p.value >= 40).map((p) => p.core)
  const overall = Math.round(pillars.reduce((a, p) => a + p.value, 0) / pillars.length)
  const assembled = pillars.every((p) => p.value >= 80)

  const level = [...LEVELS].reverse().find((l) => xp >= l.min) ?? LEVELS[0]
  const activeCourse = COURSES[0]
  const challenge = CHALLENGES.find((c) => !solvedChallenges.includes(c.id)) ?? CHALLENGES[0]

  return (
    <div className="flex flex-col gap-7 pt-2">
      {/* greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-3">
            {greeting()} · {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
          <h1 className="mt-1.5 font-display text-[clamp(1.5rem,5.6vw,2.3rem)] font-bold tracking-[-0.03em] text-1">
            Welcome back, {profile.name.split(' ')[0]}.
          </h1>
          <p className="mt-1.5 text-[13.5px] text-2">
            You&apos;re at <span className="font-semibold text-[#ff9d4d]">{level.name}</span> level. Two
            more challenges to unlock your next badge.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="glass edge-light inline-flex h-10 items-center gap-1.5 rounded-2xl px-3.5 text-[12.5px] font-semibold text-[#ff9d4d]">
            <Zap size={14} /> {xp.toLocaleString()} XP
          </span>
          <span className="glass edge-light inline-flex h-10 items-center gap-1.5 rounded-2xl px-3.5 text-[12.5px] font-semibold text-1">
            <Flame size={14} className="text-[#ff9d4d]" /> {streak} day streak
          </span>
        </div>
      </div>

      {/* ignition core + pillars */}
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <GlassCard className="relative overflow-hidden p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-3">
                Signature feature
              </div>
              <h2 className="mt-1 font-display text-lg font-bold tracking-[-0.01em] text-1">
                The Ignition Core
              </h2>
            </div>
            <SampleBadge label={assembled ? 'Milestone reached' : 'Demo progress'} />
          </div>
          <IgnitionCore lit={lit} assembled={assembled} className="h-[300px] w-full sm:h-[360px]" />
          <div className="mt-2 grid grid-cols-3 gap-3 border-t border-[var(--hairline)] pt-4">
            <div>
              <div className="font-display text-xl font-bold text-1">{overall}%</div>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-3">
                Core charge
              </div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-1">{lit.length}/5</div>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-3">
                Pillars lit
              </div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-1">{level.name}</div>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-3">Level</div>
            </div>
          </div>
        </GlassCard>

        <div className="flex flex-col gap-4">
          <GlassCard className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[15px] font-bold text-1">Five pillars</h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
                {LOGO_BLOCKS.length} blocks
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-4">
              {pillars.map((p) => (
                <div key={p.core} className="flex items-center gap-4">
                  <Ring value={p.value} size={52} stroke={5}>
                    <span className="font-mono text-[11px] text-1">{Math.round(p.value)}</span>
                  </Ring>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-1">{p.core}</span>
                      <span
                        className={cn(
                          'font-mono text-[10px] uppercase tracking-[0.16em]',
                          p.value >= 40 ? 'text-[#ff9d4d]' : 'text-3',
                        )}
                      >
                        {p.value >= 40 ? 'lit' : 'building'}
                      </span>
                    </div>
                    <div className="mt-1 text-[11.5px] text-3">{p.hint}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 border-t border-[var(--hairline)] pt-3 text-[11px] leading-relaxed text-3">
              The core is wired to your demo actions. Complete a lesson or solve a challenge and the
              matching pillar lights up — at a milestone the five blocks assemble into the Fireblaze
              mark.
            </p>
          </GlassCard>
        </div>
      </div>

      {/* continue + daily challenge */}
      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Continue learning</h2>
            <Chip tone="muted">In progress</Chip>
          </div>
          <div className="mt-4 flex items-start gap-4">
            <div className="hidden sm:block">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
                <BookOpen size={26} />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display text-[15px] font-bold text-1">{activeCourse.short}</div>
              <div className="mt-1 text-[12.5px] text-2">
                Next: {activeCourse.modules[0].lessons[0].title}
              </div>
              <div className="mt-3">
                <div className="mb-1.5 flex justify-between text-[11px] text-3">
                  <span>8 of 14 lessons</span>
                  <span className="font-mono">57%</span>
                </div>
                <Progress value={57} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <NavLink to={`/lesson/${activeCourse.modules[0].lessons[0].id}`}>
                  <GlassButton iconLeft={<Play size={14} />}>Resume lesson</GlassButton>
                </NavLink>
                <NavLink to={`/courses/${activeCourse.id}`}>
                  <GlassButton variant="secondary">Course overview</GlassButton>
                </NavLink>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Daily challenge</h2>
            <Chip tone="blaze">{challenge.difficulty} · {challenge.minutes}m</Chip>
          </div>
          <div className="mt-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
              {challenge.topic}
            </div>
            <div className="mt-1 font-display text-[17px] font-bold text-1">{challenge.title}</div>
            <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-2">
              {challenge.statement}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <NavLink to="/challenges">
              <GlassButton iconRight={<ArrowRight size={14} />}>Solve now · +{challenge.xp} XP</GlassButton>
            </NavLink>
          </div>
          <div className="mt-4 border-t border-[var(--hairline)] pt-3 text-[11px] text-3">
            Proposed enhancement · not an existing Fireblaze feature
          </div>
        </GlassCard>
      </div>

      {/* events + hackathons */}
      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Upcoming events</h2>
            <CalendarDays size={16} className="text-3" />
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {HACKATHONS.slice(0, 2).map((h) => (
              <NavLink
                key={h.id}
                to={`/hackathons/${h.id}`}
                className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] p-3 transition-colors hover:border-[var(--hairline-strong)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hairline)]">
                  <Trophy size={17} className="text-[#ff9d4d]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13.5px] font-semibold text-1">
                    {h.season} · {h.theme}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                    {h.status === 'upcoming' ? 'Registration open' : 'Completed'} · {h.teamSize}
                  </div>
                </div>
                <ArrowRight size={15} className="shrink-0 text-3" />
              </NavLink>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Community updates</h2>
            <Users size={16} className="text-3" />
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {POSTS.slice(0, 2).map((p) => (
              <div key={p.id} className="flex items-start gap-3">
                <Avatar seed={p.avatarSeed} name={p.author} size={36} />
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-1">{p.author}</div>
                  <div className="truncate text-[12.5px] text-2">{p.title}</div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                    {p.tag} · {p.time}
                  </div>
                </div>
              </div>
            ))}
            <NavLink to="/community" className="mt-1">
              <GlassButton variant="ghost" size="sm" iconRight={<ArrowRight size={14} />}>
                Open the feed
              </GlassButton>
            </NavLink>
          </div>
        </GlassCard>
      </div>

      {/* recommended */}
      <div>
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Recommended for you" title="Next up in your path" />
          <NavLink to="/learn">
            <GlassButton variant="secondary" size="sm" iconRight={<ArrowRight size={14} />}>
              Browse all
            </GlassButton>
          </NavLink>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[COURSES[1], COURSES[3], COURSES[5]].map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <CourseCard course={c} />
            </motion.div>
          ))}
        </div>
      </div>

      <GlassCard className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3">
          <Sparkles size={18} className="text-[#ff9d4d]" />
          <p className="max-w-xl text-[12.5px] text-2">
            Everything on this screen is a functional prototype running on clearly-labelled demo
            data. No Fireblaze credentials, private systems or official statistics are used.
          </p>
        </div>
        <NavLink to="/presentation">
          <GlassButton variant="secondary" size="sm">
            See the case study
          </GlassButton>
        </NavLink>
      </GlassCard>
    </div>
  )
}
