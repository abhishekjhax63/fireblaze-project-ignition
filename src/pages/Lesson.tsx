import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Circle,
  FileText,
  ListVideo,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  StickyNote,
  Target,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import {
  Chip,
  GlassCard,
  Progress,
  SampleBadge,
  Segmented,
} from '@/components/ui/primitives'
import { TextArea } from '@/components/ui/form'
import { COURSES, courseLessons, CHALLENGES } from '@/data/fireblaze'
import { useApp } from '@/store/app'
import { cn } from '@/lib/cn'

type Tab = 'notes' | 'bookmarks' | 'resources' | 'practice'

export default function Lesson() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { completedLessons, completeLesson, saved, toggleSaved } = useApp()

  const found = useMemo(() => {
    for (const c of COURSES) {
      const list = courseLessons(c)
      const idx = list.findIndex((l) => l.id === id)
      if (idx >= 0) return { course: c, lesson: list[idx], list, idx }
    }
    return null
  }, [id])

  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [rate, setRate] = useState(1)
  const [tab, setTab] = useState<Tab>('notes')
  const [note, setNote] = useState('')
  const timer = useRef<number | null>(null)

  useEffect(() => {
    if (!found) return
    setPlaying(false)
    setT(0)
    setNote('')
  }, [found])

  useEffect(() => {
    if (playing) {
      timer.current = window.setInterval(() => {
        setT((p) => {
          if (found && p >= found.lesson.minutes * 60) {
            setPlaying(false)
            return found.lesson.minutes * 60
          }
          return p + rate
        })
      }, 1000)
    }
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [playing, rate, found])

  if (!found) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <GlassCard className="max-w-md p-8 text-center">
          <h1 className="font-display text-xl font-bold text-1">Lesson not found</h1>
          <div className="mt-5 flex justify-center">
            <NavLink to="/learn">
              <GlassButton iconLeft={<ArrowLeft size={15} />}>Back to programs</GlassButton>
            </NavLink>
          </div>
        </GlassCard>
      </div>
    )
  }

  const { course, lesson, list, idx } = found
  const total = lesson.minutes * 60
  const pct = (t / total) * 100
  const isDone = completedLessons.includes(lesson.id)
  const prev = list[idx - 1]
  const next = list[idx + 1]
  const practice = CHALLENGES[idx % CHALLENGES.length]

  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

  return (
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <NavLink
          to={`/courses/${course.id}`}
          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-3 transition-colors hover:text-1"
        >
          <ArrowLeft size={14} /> {course.short}
        </NavLink>
        <div className="flex items-center gap-2">
          <SampleBadge label="Prototype player" />
          <button
            onClick={() => toggleSaved(lesson.id)}
            className={cn(
              'glass edge-light inline-flex h-10 items-center gap-1.5 rounded-2xl px-3.5 text-[12.5px] font-semibold transition-colors',
              saved.includes(lesson.id) ? 'text-[#ff9d4d]' : 'text-2 hover:text-1',
            )}
          >
            <Bookmark size={14} className={saved.includes(lesson.id) ? 'fill-current' : ''} />
            {saved.includes(lesson.id) ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* main column */}
        <div className="flex flex-col gap-5">
          {/* player */}
          <GlassCard className="overflow-hidden p-0">
            <div className="relative aspect-video w-full overflow-hidden bg-[radial-gradient(120%_120%_at_30%_0%,rgba(255,129,40,.28),rgba(0,0,0,.6))]">
              <div className="absolute inset-0 grid place-items-center">
                <button
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause' : 'Play'}
                  className="group relative grid h-20 w-20 place-items-center rounded-full bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02] shadow-[0_20px_50px_-16px_rgba(255,129,40,.9)] transition-transform active:scale-95"
                >
                  {playing ? <Pause size={26} /> : <Play size={26} className="ml-0.5" />}
                  <span className="absolute -inset-3 rounded-full border border-[rgba(255,129,40,.4)]" />
                </button>
              </div>
              <div className="absolute left-4 top-4 rounded-xl border border-[var(--hairline)] bg-black/35 px-3 py-2 backdrop-blur">
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#ffb16b]">
                  {lesson.kind} · lesson {idx + 1}
                </div>
                <div className="text-[12px] font-semibold text-white">{lesson.title}</div>
              </div>
              <div className="absolute bottom-4 right-4 rounded-lg border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-white/80">
                Simulated playback
              </div>
            </div>

            {/* controls */}
            <div className="flex flex-col gap-3 p-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause' : 'Play'}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]"
                >
                  {playing ? <Pause size={17} /> : <Play size={17} className="ml-0.5" />}
                </button>
                <button
                  onClick={() => setT(0)}
                  aria-label="Restart"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--hairline)] text-2 transition-colors hover:text-1"
                >
                  <RotateCcw size={15} />
                </button>
                <div className="min-w-0 flex-1">
                  <input
                    type="range"
                    min={0}
                    max={total}
                    value={t}
                    onChange={(e) => setT(Number(e.target.value))}
                    aria-label="Seek"
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--hairline-strong)] accent-[#ff8128]"
                    style={{ accentColor: '#ff8128' }}
                  />
                  <div className="mt-1.5 flex justify-between font-mono text-[10px] text-3">
                    <span>{fmt(t)}</span>
                    <span>{lesson.minutes}:00</span>
                  </div>
                </div>
                <select
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  aria-label="Playback speed"
                  className="h-9 shrink-0 rounded-xl border border-[var(--hairline)] bg-[var(--glass-bg)] px-2 font-mono text-[11px] text-1 outline-none"
                >
                  {[0.5, 1, 1.5, 2].map((r) => (
                    <option key={r} value={r}>
                      {r}×
                    </option>
                  ))}
                </select>
              </div>
              <Progress value={pct} />

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
                    Lesson {idx + 1} / {list.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <GlassButton
                    variant={isDone ? 'secondary' : 'primary'}
                    size="sm"
                    iconLeft={<CheckCircle2 size={14} />}
                    onClick={() => completeLesson(lesson.id)}
                    disabled={isDone}
                  >
                    {isDone ? 'Completed' : 'Mark as completed'}
                  </GlassButton>
                  {next && (
                    <GlassButton
                      size="sm"
                      variant="secondary"
                      iconRight={<ArrowRight size={14} />}
                      onClick={() => navigate(`/lesson/${next.id}`)}
                    >
                      Next lesson
                    </GlassButton>
                  )}
                </div>
              </div>
            </div>
          </GlassCard>

          {/* tabs */}
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: 'notes', label: 'Notes' },
              { value: 'bookmarks', label: 'Bookmarks' },
              { value: 'resources', label: 'Resources' },
              { value: 'practice', label: 'Practice' },
            ]}
          />

          <GlassCard className="p-5">
            {tab === 'notes' && (
              <div>
                <div className="flex items-center gap-2">
                  <StickyNote size={16} className="text-[#ff9d4d]" />
                  <h2 className="font-display text-[15px] font-bold text-1">Your notes</h2>
                </div>
                <p className="mt-1.5 text-[12px] text-3">
                  Notes are stored in your browser for this prototype session only.
                </p>
                <TextArea
                  className="mt-4"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Type a note for this lesson…"
                />
                <div className="mt-2 font-mono text-[10px] text-3">{note.length} characters</div>
              </div>
            )}

            {tab === 'bookmarks' && (
              <div>
                <div className="flex items-center gap-2">
                  <Bookmark size={16} className="text-[#ff9d4d]" />
                  <h2 className="font-display text-[15px] font-bold text-1">Bookmarked moments</h2>
                </div>
                {saved.includes(lesson.id) ? (
                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-[rgba(255,129,40,.35)] bg-[rgba(255,129,40,.08)] px-3.5 py-3">
                    <span className="text-[13px] text-1">Whole lesson bookmarked</span>
                    <span className="font-mono text-[11px] text-[#ffb16b]">00:00</span>
                  </div>
                ) : (
                  <p className="mt-3 text-[13px] text-3">
                    No bookmarks yet — tap Bookmark above to save this lesson.
                  </p>
                )}
              </div>
            )}

            {tab === 'resources' && (
              <div>
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-[#ff9d4d]" />
                  <h2 className="font-display text-[15px] font-bold text-1">Lesson resources</h2>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {['Lesson slides (PDF)', 'Starter notebook', 'Reference links', 'Cheat sheet'].map(
                    (r) => (
                      <li
                        key={r}
                        className="flex items-center justify-between rounded-2xl border border-[var(--hairline)] px-3.5 py-3"
                      >
                        <span className="text-[13px] text-1">{r}</span>
                        <Chip tone="muted">Sample</Chip>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            )}

            {tab === 'practice' && (
              <div>
                <div className="flex items-center gap-2">
                  <Target size={16} className="text-[#ff9d4d]" />
                  <h2 className="font-display text-[15px] font-bold text-1">Practice exercise</h2>
                </div>
                <div className="mt-4 rounded-2xl border border-[var(--hairline)] p-4">
                  <div className="flex items-center gap-2">
                    <Chip tone="blaze">{practice.difficulty}</Chip>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-3">
                      {practice.topic} · {practice.minutes} min
                    </span>
                  </div>
                  <div className="mt-2.5 font-display text-[15px] font-bold text-1">
                    {practice.title}
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-2">
                    {practice.statement}
                  </p>
                  <div className="mt-4">
                    <NavLink to="/challenges">
                      <GlassButton size="sm" iconRight={<ArrowRight size={14} />}>
                        Open in Challenges
                      </GlassButton>
                    </NavLink>
                  </div>
                </div>
              </div>
            )}
          </GlassCard>
        </div>

        {/* curriculum rail */}
        <GlassCard className="h-fit p-5 lg:sticky lg:top-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ListVideo size={16} className="text-[#ff9d4d]" />
              <h2 className="font-display text-[15px] font-bold text-1">Course contents</h2>
            </div>
            <span className="font-mono text-[10.5px] text-3">
              {completedLessons.filter((x) => list.some((l) => l.id === x)).length}/{list.length}
            </span>
          </div>
          <div className="mt-4 flex max-h-[60vh] flex-col gap-4 overflow-y-auto pr-1">
            {course.modules.map((m) => (
              <div key={m.title}>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-3">
                  {m.title}
                </div>
                <div className="flex flex-col">
                  {m.lessons.map((l) => {
                    const active = l.id === lesson.id
                    const cd = completedLessons.includes(l.id)
                    return (
                      <NavLink
                        key={l.id}
                        to={`/lesson/${l.id}`}
                        className={cn(
                          'flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors',
                          active ? 'bg-[rgba(255,129,40,.12)]' : 'hover:bg-[var(--glass-bg)]',
                        )}
                      >
                        {cd ? (
                          <CheckCircle2 size={15} className="shrink-0 text-[#ff9d4d]" />
                        ) : (
                          <Circle size={15} className="shrink-0 text-3" />
                        )}
                        <span
                          className={cn(
                            'min-w-0 flex-1 truncate text-[12.5px]',
                            active ? 'font-semibold text-1' : 'text-2',
                          )}
                        >
                          {l.title}
                        </span>
                        <span className="font-mono text-[10px] text-3">{l.minutes}m</span>
                      </NavLink>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-2 border-t border-[var(--hairline)] pt-4">
            {prev ? (
              <GlassButton
                variant="secondary"
                size="sm"
                iconLeft={<ArrowLeft size={14} />}
                onClick={() => navigate(`/lesson/${prev.id}`)}
              >
                Previous
              </GlassButton>
            ) : (
              <GlassButton variant="secondary" size="sm" disabled iconLeft={<ArrowLeft size={14} />}>
                Previous
              </GlassButton>
            )}
            {next ? (
              <GlassButton
                size="sm"
                iconRight={<ArrowRight size={14} />}
                onClick={() => navigate(`/lesson/${next.id}`)}
              >
                Next
              </GlassButton>
            ) : (
              <NavLink to={`/courses/${course.id}`}>
                <GlassButton size="sm" iconRight={<ArrowRight size={14} />}>
                  Finish course
                </GlassButton>
              </NavLink>
            )}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <Sparkles size={16} className="text-[#ff9d4d]" />
        <p className="text-[12px] text-2">
          The player is a functional prototype surface with a simulated timeline. No third-party
          video is embedded and no lesson media is claimed.
        </p>
        <NavLink to="/learn" className="ml-auto">
          <GlassButton variant="ghost" size="sm" iconLeft={<BookOpen size={14} />}>
            Back to programs
          </GlassButton>
        </NavLink>
      </GlassCard>
    </div>
  )
}
