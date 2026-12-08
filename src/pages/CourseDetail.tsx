import { useMemo, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Play,
  Signal,
  Sparkles,
  Target,
  Briefcase,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import {
  Chip,
  GlassCard,
  Progress,
  Ring,
  SampleBadge,
  SectionHeading,
  Segmented,
} from '@/components/ui/primitives'
import { CourseArt } from '@/components/cards/CourseCard'
import { TechTag, techKeyFor } from '@/components/ui/TechIcon'
import { courseLessons, getCourse } from '@/data/fireblaze'
import { useApp } from '@/store/app'
import { cn } from '@/lib/cn'

type Tab = 'overview' | 'curriculum' | 'projects'

export default function CourseDetail() {
  const { id = '' } = useParams()
  const course = getCourse(id)
  const [tab, setTab] = useState<Tab>('overview')
  const { completedLessons, completeLesson } = useApp()

  const lessons = useMemo(() => (course ? courseLessons(course) : []), [course])
  const done = lessons.filter((l) => completedLessons.includes(l.id)).length
  const pct = lessons.length ? (done / lessons.length) * 100 : 0

  if (!course) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <GlassCard className="max-w-md p-8 text-center">
          <h1 className="font-display text-xl font-bold text-1">Course not found</h1>
          <p className="mt-2 text-[13px] text-2">
            That program isn&apos;t in the prototype data layer.
          </p>
          <div className="mt-5 flex justify-center">
            <NavLink to="/learn">
              <GlassButton iconLeft={<ArrowLeft size={15} />}>Back to programs</GlassButton>
            </NavLink>
          </div>
        </GlassCard>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-7 pt-2">
      <NavLink
        to="/learn"
        className="inline-flex w-fit items-center gap-1.5 text-[12.5px] font-semibold text-3 transition-colors hover:text-1"
      >
        <ArrowLeft size={14} /> All programs
      </NavLink>

      {/* hero */}
      <GlassCard className="overflow-hidden p-0">
        <div className="grid gap-0 lg:grid-cols-[1fr_0.85fr]">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Chip tone="blaze">{course.category}</Chip>
              {course.tag && <Chip tone="muted">{course.tag}</Chip>}
            </div>
            <h1 className="mt-4 font-display text-[clamp(1.5rem,5.2vw,2.3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-sculpt">
              {course.title}
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-2">{course.summary}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-3">
              <span className="inline-flex items-center gap-1.5">
                <Signal size={13} /> {course.difficulty}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} /> {course.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={13} /> {lessons.length} lessons
              </span>
              <span className="font-mono text-[11.5px] text-[#ffb16b]">{course.fee}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {course.tech.map((t) => {
                const key = techKeyFor(t)
                return key ? (
                  <TechTag key={t} name={key} />
                ) : (
                  <Chip key={t} tone="outline">
                    {t}
                  </Chip>
                )
              })}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <NavLink to={`/lesson/${lessons[0].id}`}>
                <GlassButton size="lg" iconLeft={<Play size={16} />}>
                  {done > 0 ? 'Continue learning' : 'Start this program'}
                </GlassButton>
              </NavLink>
              <GlassButton
                size="lg"
                variant="secondary"
                onClick={() => {
                  lessons.forEach((l) => completeLesson(l.id))
                }}
              >
                Complete all (demo)
              </GlassButton>
            </div>
          </div>

          <div className="relative border-t border-[var(--hairline)] p-6 lg:border-l lg:border-t-0">
            <CourseArt category={course.category} />
            <div className="mt-5 flex items-center gap-5">
              <Ring value={pct} size={64}>
                <span className="font-mono text-[12px] font-semibold text-1">{Math.round(pct)}%</span>
              </Ring>
              <div>
                <div className="text-[12.5px] font-semibold text-1">
                  {done} of {lessons.length} lessons complete
                </div>
                <div className="mt-0.5 text-[11.5px] text-3">Your prototype progress</div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-[var(--hairline)] px-3.5 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-3">
                Mode
              </span>
              <span className="text-[12.5px] text-2">{course.mode}</span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { value: 'overview', label: 'Overview' },
            { value: 'curriculum', label: 'Curriculum' },
            { value: 'projects', label: 'Projects' },
          ]}
        />
        <SampleBadge label="Prototype content" />
      </div>

      {tab === 'overview' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2">
              <Target size={16} className="text-[#ff9d4d]" />
              <h2 className="font-display text-[15px] font-bold text-1">What you&apos;ll be able to do</h2>
            </div>
            <ul className="mt-4 flex flex-col gap-3">
              {course.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#ff9d4d]" />
                  {o}
                </li>
              ))}
            </ul>
          </GlassCard>

          <div className="flex flex-col gap-5">
            <GlassCard className="p-6">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-[#ff9d4d]" />
                <h2 className="font-display text-[15px] font-bold text-1">Roles this leads to</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.leadsTo.map((r) => (
                  <Chip key={r} tone="blaze">
                    {r}
                  </Chip>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#ff9d4d]" />
                <h2 className="font-display text-[15px] font-bold text-1">Instructor information</h2>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-2">
                Delivered by Fireblaze AI School faculty in Nagpur classrooms and as live online
                batches. Named instructor profiles are not published on the public site, so none are
                invented here.
              </p>
              <a
                href="https://fireblazeaischool.in/courses/"
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#ff9d4d]"
              >
                Official program page <ArrowRight size={13} />
              </a>
            </GlassCard>
          </div>
        </div>
      )}

      {tab === 'curriculum' && (
        <div className="flex flex-col gap-4">
          {course.modules.map((m, mi) => {
            const mDone = m.lessons.filter((l) => completedLessons.includes(l.id)).length
            return (
              <GlassCard key={m.title} className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-xl border border-[var(--hairline-strong)] font-mono text-[12px] text-2">
                      {String(mi + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-[15px] font-bold text-1">{m.title}</h3>
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-3">
                    {mDone}/{m.lessons.length} complete
                  </span>
                </div>
                <div className="mt-4 flex flex-col divide-y divide-[var(--hairline)]">
                  {m.lessons.map((l, li) => {
                    const isDone = completedLessons.includes(l.id)
                    return (
                      <NavLink
                        key={l.id}
                        to={`/lesson/${l.id}`}
                        className="group flex items-center gap-3 py-3 transition-colors"
                      >
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--hairline)] font-mono text-[10.5px] text-3">
                          {mi + 1}.{li + 1}
                        </span>
                        {isDone ? (
                          <CheckCircle2 size={16} className="shrink-0 text-[#ff9d4d]" />
                        ) : (
                          <Circle size={16} className="shrink-0 text-3" />
                        )}
                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              'block truncate text-[13.5px] font-medium',
                              isDone ? 'text-2' : 'text-1',
                            )}
                          >
                            {l.title}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                            {l.kind} · {l.minutes} min
                          </span>
                        </span>
                        <ArrowRight
                          size={15}
                          className="shrink-0 text-3 transition-transform group-hover:translate-x-0.5"
                        />
                      </NavLink>
                    )
                  })}
                </div>
              </GlassCard>
            )
          })}
        </div>
      )}

      {tab === 'projects' && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {course.projects.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <GlassCard className="flex h-full flex-col p-5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
                  <Target size={18} />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-bold text-1">{p}</h3>
                <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-2">
                  A build that produces something showable — deployed, documented and defensible in
                  an interview.
                </p>
                <div className="mt-4 border-t border-[var(--hairline)] pt-3">
                  <Progress value={0} />
                  <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                    Not started
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      <GlassCard className="p-6">
        <SectionHeading
          eyebrow="Keep going"
          title="Related programs"
          className="max-w-lg"
        />
        <div className="mt-5 flex flex-wrap gap-2">
          <NavLink to="/learn">
            <GlassButton variant="secondary" size="sm" iconRight={<ArrowRight size={14} />}>
              Browse all programs
            </GlassButton>
          </NavLink>
          <NavLink to="/career">
            <GlassButton variant="ghost" size="sm">
              Where this leads
            </GlassButton>
          </NavLink>
        </div>
      </GlassCard>
    </div>
  )
}
