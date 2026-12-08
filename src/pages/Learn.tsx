import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Network, ArrowRight, Layers } from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import {
  Chip,
  GlassCard,
  SampleBadge,
  SectionHeading,
  Segmented,
} from '@/components/ui/primitives'
import { CourseCard } from '@/components/cards/CourseCard'
import { TechIcon, type TechKey } from '@/components/ui/TechIcon'
import { SkillUniverse } from '@/components/three/SkillUniverse'
import { COURSES, COURSE_CATEGORIES, SKILL_NODES } from '@/data/fireblaze'
import { useApp } from '@/store/app'
import { cn } from '@/lib/cn'

/* ---------------------------------------------------------- Disciplines */
const DISCIPLINES: { key: TechKey; label: string }[] = [
  { key: 'ai', label: 'Artificial Intelligence' },
  { key: 'python', label: 'Python' },
  { key: 'web', label: 'Web Development' },
  { key: 'data', label: 'Data Science' },
  { key: 'cloud', label: 'Cloud Computing' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'hackathons', label: 'Hackathons' },
  { key: 'community', label: 'Community' },
  { key: 'achievements', label: 'Achievements' },
  { key: 'career', label: 'Career' },
]

/* ---------------------------------------------------------- Skill Universe */
function SkillSection() {
  const [view, setView] = useState<'universe' | 'list'>('universe')
  const [selected, setSelected] = useState<string | null>('ml')
  const node = SKILL_NODES.find((n) => n.id === selected) ?? null
  const related = node ? COURSES.filter((c) => c.tech.some((t) => node.name.includes(t) || t.includes(node.name))) : []

  return (
    <section id="universe" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Signature visualisation"
          title="The Skill Universe"
          sub="A futuristic knowledge map instead of a flat list of technologies. Tap a node to see the connections, the courses that unlock it and your progress."
        />
        <Segmented
          value={view}
          onChange={setView}
          options={[
            { value: 'universe', label: 'Universe' },
            { value: 'list', label: 'List view' },
          ]}
        />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        {view === 'universe' ? (
          <GlassCard className="relative overflow-hidden p-2">
            <SkillUniverse
              selected={selected}
              onSelect={setSelected}
              className="h-[380px] w-full sm:h-[460px]"
            />
            <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-[var(--hairline)] bg-[var(--glass-bg)] px-3 py-2 backdrop-blur">
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-3">
                Neural core
              </div>
              <div className="font-display text-[12px] font-semibold text-1">
                {SKILL_NODES.length} connected nodes
              </div>
            </div>
          </GlassCard>
        ) : (
          <GlassCard className="p-4">
            <div className="grid gap-2 sm:grid-cols-2">
              {SKILL_NODES.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setSelected(n.id)}
                  className={cn(
                    'flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition-colors',
                    selected === n.id
                      ? 'border-[rgba(255,129,40,.45)] bg-[rgba(255,129,40,.1)]'
                      : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]',
                  )}
                >
                  <span className="text-[13.5px] font-semibold text-1">{n.name}</span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
                    {n.level}
                  </span>
                </button>
              ))}
            </div>
          </GlassCard>
        )}

        <GlassCard className="p-5">
          {node ? (
            <>
              <div className="flex items-center justify-between">
                <Chip tone="blaze">{node.domain}</Chip>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-3">
                  {node.level}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-1">
                {node.name}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-2">
                {node.requires.length
                  ? `Unlocks after ${node.requires
                      .map((r) => SKILL_NODES.find((n) => n.id === r)?.name)
                      .join(' and ')}.`
                  : 'A good starting point — no prerequisites.'}
              </p>

              <div className="mt-4 border-t border-[var(--hairline)] pt-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
                  Courses that build this
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {related.length ? (
                    related.map((c) => (
                      <NavLink
                        key={c.id}
                        to={`/courses/${c.id}`}
                        className="flex items-center justify-between rounded-2xl border border-[var(--hairline)] px-3.5 py-2.5 transition-colors hover:border-[var(--hairline-strong)]"
                      >
                        <span className="truncate text-[13px] font-semibold text-1">{c.short}</span>
                        <ArrowRight size={14} className="text-3" />
                      </NavLink>
                    ))
                  ) : (
                    <span className="text-[12.5px] text-3">
                      No direct Fireblaze program maps to this node yet.
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--hairline)] pt-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
                  Your progress
                </div>
                <div className="mt-2 text-[12.5px] text-2">
                  Not started · demo progress is tracked per lesson and challenge.
                </div>
              </div>
            </>
          ) : (
            <div className="grid h-full place-items-center text-center text-[13px] text-3">
              Select a node to inspect it.
            </div>
          )}
        </GlassCard>
      </div>
    </section>
  )
}

export default function Learn() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<string>('All')
  const [sort, setSort] = useState<'relevance' | 'shortest' | 'beginner'>('relevance')
  const { completedLessons } = useApp()

  const filtered = useMemo(() => {
    let list = COURSES.filter((c) => {
      const matchCat = cat === 'All' || c.category === cat
      const matchQ =
        !q ||
        c.title.toLowerCase().includes(q.toLowerCase()) ||
        c.summary.toLowerCase().includes(q.toLowerCase()) ||
        c.tech.some((t) => t.toLowerCase().includes(q.toLowerCase()))
      return matchCat && matchQ
    })
    if (sort === 'shortest') list = [...list].sort((a, b) => a.duration.localeCompare(b.duration))
    if (sort === 'beginner')
      list = [...list].sort((a, b) => a.difficulty.localeCompare(b.difficulty))
    return list
  }, [q, cat, sort])

  return (
    <div className="flex flex-col gap-7 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Learning"
          title="Find the path that fits you"
          sub="Verified Fireblaze AI School programs plus self-paced options, organised by discipline, difficulty and time commitment."
        />
        <NavLink to="/dashboard">
          <GlassButton variant="secondary" size="sm">
            Back to dashboard
          </GlassButton>
        </NavLink>
      </div>

      {/* skill universe teaser */}
      <GlassCard className="relative overflow-hidden p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
              <Network size={19} />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-[15px] font-bold text-1">Skill Universe</h2>
                <SampleBadge label="Interactive" />
              </div>
              <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-2">
                Explore how technologies connect — prerequisites, learning paths and the courses that
                unlock each node.
              </p>
            </div>
          </div>
          <a href="#universe">
            <GlassButton size="sm" iconRight={<ArrowRight size={14} />}>
              Open the universe
            </GlassButton>
          </a>
        </div>
      </GlassCard>

      {/* disciplines */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {DISCIPLINES.map(({ key, label }) => (
          <GlassCard
            key={key}
            shape="panel"
            interactive
            className="flex items-center gap-3 p-3.5"
          >
            <TechIcon name={key} size="md" />
            <span className="text-[12.5px] font-semibold leading-tight text-1">{label}</span>
          </GlassCard>
        ))}
      </div>

      {/* filters */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="glass edge-light flex h-11 flex-1 items-center gap-2 rounded-2xl px-3.5">
            <Search size={15} className="text-3" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search programs, technologies, outcomes…"
              aria-label="Search programs"
              className="w-full bg-transparent text-[13.5px] text-1 outline-none placeholder:text-3"
            />
          </label>
          <label className="glass edge-light flex h-11 items-center gap-2 rounded-2xl px-3.5">
            <SlidersHorizontal size={14} className="text-3" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              aria-label="Sort programs"
              className="bg-transparent text-[13px] text-1 outline-none"
            >
              <option value="relevance">Most relevant</option>
              <option value="shortest">Shortest first</option>
              <option value="beginner">Beginner friendly</option>
            </select>
          </label>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {COURSE_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                'shrink-0 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all',
                cat === c
                  ? 'border-[rgba(255,129,40,.45)] bg-[rgba(255,129,40,.14)] text-[#ffb16b]'
                  : 'border-[var(--hairline)] text-2 hover:text-1',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* results */}
      {filtered.length === 0 ? (
        <GlassCard className="grid place-items-center p-12 text-center">
          <Layers size={26} className="text-3" />
          <div className="mt-3 font-display text-[15px] font-bold text-1">
            Nothing matches that filter
          </div>
          <p className="mt-1 text-[12.5px] text-2">
            Try a different category, or clear the search to see all {COURSES.length} programs.
          </p>
          <div className="mt-4">
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={() => {
                setQ('')
                setCat('All')
              }}
            >
              Clear filters
            </GlassButton>
          </div>
        </GlassCard>
      ) : (
        <>
          <div className="flex items-center justify-between text-[12px] text-3">
            <span>
              Showing <span className="font-semibold text-1">{filtered.length}</span> of{' '}
              {COURSES.length} programs
            </span>
            <Chip tone="muted">
              {completedLessons.length} lessons completed in this session
            </Chip>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.4 }}
              >
                <CourseCard course={c} />
              </motion.div>
            ))}
          </div>
        </>
      )}

      <SkillSection />

      <GlassCard className="p-5">
        <h2 className="font-display text-[15px] font-bold text-1">Corporate & college training</h2>
        <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-2">
          Fireblaze also runs on-site and live online upskilling for teams, plus MOU-based cohort
          training on campus with co-branded certificates under their NASSCOM partnership.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <NavLink to="/ecosystem">
            <GlassButton variant="secondary" size="sm" iconRight={<ArrowRight size={14} />}>
              See the ecosystem
            </GlassButton>
          </NavLink>
          <a href="https://fireblazeaischool.in/courses/" target="_blank" rel="noreferrer noopener">
            <GlassButton variant="ghost" size="sm">
              Official course list
            </GlassButton>
          </a>
        </div>
      </GlassCard>
    </div>
  )
}
