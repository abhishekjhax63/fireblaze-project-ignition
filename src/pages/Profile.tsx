import { useState, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  CheckCircle2,
  GraduationCap,
  MapPin,
  Pencil,
  Save,
  Settings,
  Sparkles,
  Swords,
  Trophy,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { GlassButton } from '@/components/ui/GlassButton'
import { Avatar, Progress, Ring, SampleBadge } from '@/components/ui/primitives'
import { Field, TextInput, TextArea } from '@/components/ui/form'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import {
  CodeBrackets,
  GlassBook,
  NodeGraph,
  SculptCertificate,
  SculptFlame,
  SculptMedal,
} from '@/components/brand/InfernoIcons'
import { ACHIEVEMENTS, COURSES, LEADERBOARD } from '@/data/fireblaze'
import { LEVELS } from '@/lib/brand'
import { useApp } from '@/store/app'
import { useTheme } from '@/store/theme'
import { cn } from '@/lib/cn'

const INTEREST_POOL = [
  'Artificial Intelligence',
  'Full Stack',
  'Data Science',
  'Data Analytics',
  'Generative AI',
  'Machine Learning',
  'Cloud',
  'Product',
]

function levelFor(xp: number) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  const next = LEVELS[idx + 1]
  const span = next ? next.min - LEVELS[idx].min : 1
  const into = xp - LEVELS[idx].min
  return { idx, next, pct: next ? (into / span) * 100 : 100 }
}

/* ---------------------------------------------------------- identity card */
function IdentityCard() {
  const { profile, xp } = useApp()
  const reduced = useTheme((s) => s.reducedMotion)
  const lvl = levelFor(xp)

  const rx = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const glareX = useTransform(ry, [-9, 9], ['18%', '82%'])
  const glareY = useTransform(rx, [-9, 9], ['82%', '18%'])
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(46% 60% at ${x} ${y}, rgba(255,255,255,.22), transparent 62%)`,
  )

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * 16)
    rx.set(-py * 14)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="titanium relative overflow-hidden rounded-[26px] p-6"
      >
        {/* orange crystal accents */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,121,31,.20),transparent_42%,rgba(255,69,0,.16))]" />
        {/* holographic band */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgba(255,194,138,.16)_46%,rgba(255,255,255,.18)_50%,rgba(255,69,0,.14)_54%,transparent_62%)]" />
        {/* pointer-tracked glare */}
        <motion.div className="pointer-events-none absolute inset-0" style={{ background: glare }} />

        <div className="relative flex items-start justify-between" style={{ transform: 'translateZ(28px)' }}>
          <div className="flex items-center gap-3">
            <FireblazeMark size={38} />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[13px] font-bold tracking-[0.16em] text-1">
                FIREBLAZE
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-2">
                Student identity
              </span>
            </div>
          </div>
          <span className="rounded-full border border-[rgba(255,194,138,.45)] bg-[rgba(255,69,0,.22)] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#FFC28A] backdrop-blur">
            {LEVELS[lvl.idx].name}
          </span>
        </div>

        <div className="relative mt-6 flex items-center gap-4" style={{ transform: 'translateZ(38px)' }}>
          <Avatar seed={profile.avatarSeed} name={profile.name} size={72} />
          <div className="min-w-0">
            <div className="font-display text-[21px] font-bold tracking-[-0.02em] text-1">
              {profile.name}
            </div>
            <div className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] text-2">
              <GraduationCap size={13} /> {profile.college}
            </div>
            <div className="mt-0.5 inline-flex items-center gap-1.5 text-[12.5px] text-2">
              <MapPin size={13} /> {profile.branch} · {profile.city}
            </div>
          </div>
        </div>

        <div
          className="relative mt-6 flex items-end justify-between gap-4 border-t border-[rgba(255,255,255,.14)] pt-4"
          style={{ transform: 'translateZ(20px)' }}
        >
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--on-charcoal-3)]">
              Programme
            </div>
            <div className="mt-1 text-[13px] font-semibold text-1">{profile.branch}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--on-charcoal-3)]">
              Student ID
            </div>
            <div className="mt-1 font-mono text-[12px] tracking-[0.06em] text-1">FZ-DEMO-2026-0147</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Profile() {
  const { profile, updateProfile, xp, streak, completedLessons, solvedChallenges, unlocked, saved } =
    useApp()
  const lvl = levelFor(xp)
  const [editing, setEditing] = useState(false)

  const [draft, setDraft] = useState(profile)
  const [interests, setInterests] = useState<string[]>(profile.interests)
  const [savedFlash, setSavedFlash] = useState(false)
  const flashTimer = useRef<number | null>(null)

  const toggleInterest = (i: string) =>
    setInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))

  const save = () => {
    updateProfile({ ...draft, interests })
    setSavedFlash(true)
    if (flashTimer.current) window.clearTimeout(flashTimer.current)
    flashTimer.current = window.setTimeout(() => setSavedFlash(false), 2400)
  }

  const rank = LEADERBOARD.filter((r) => r.xp > xp).length + 1
  const earned = ACHIEVEMENTS.filter((a) => unlocked.includes(a.id))
  const completedCourse = COURSES.find((c) => c.id === 'pgp-ds')

  return (
    <div className="flex flex-col gap-6 pt-2">
      {/* ------------------------------------------------ compact header + edit */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-[clamp(1.2rem,4vw,1.6rem)] font-bold tracking-[-0.03em] text-1">
            Profile
          </h1>
          <SampleBadge label="Demo" />
        </div>
        {editing ? (
          <div className="flex items-center gap-2">
            <GlassButton size="sm" iconLeft={<Save size={14} />} onClick={save}>
              Save
            </GlassButton>
            <GlassButton size="sm" variant="ghost" iconLeft={<X size={14} />} onClick={() => setEditing(false)}>
              Done
            </GlassButton>
          </div>
        ) : (
          <GlassButton
            size="sm"
            variant="secondary"
            iconLeft={<Pencil size={14} />}
            onClick={() => setEditing(true)}
          >
            Edit
          </GlassButton>
        )}
      </header>

      {editing ? (
        /* ------------------------------------------------ edit form */
        <div className="obsidian-glass rounded-3xl p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name">
              <TextInput value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} />
            </Field>
            <Field label="College">
              <TextInput value={draft.college} onChange={(e) => setDraft((d) => ({ ...d, college: e.target.value }))} />
            </Field>
            <Field label="Branch / programme">
              <TextInput value={draft.branch} onChange={(e) => setDraft((d) => ({ ...d, branch: e.target.value }))} />
            </Field>
            <Field label="City">
              <TextInput value={draft.city} onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value }))} />
            </Field>
            <Field label="Bio" className="sm:col-span-2">
              <TextArea value={draft.bio} onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))} />
            </Field>
          </div>

          <div className="mt-5">
            <div className="text-[12px] font-semibold text-2">Interests</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {INTEREST_POOL.map((i) => {
                const on = interests.includes(i)
                return (
                  <button
                    key={i}
                    onClick={() => toggleInterest(i)}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors',
                      on
                        ? 'border-[rgba(255,121,31,.45)] bg-[rgba(255,121,31,.12)] text-[var(--accent-ink)]'
                        : 'border-[var(--hairline-strong)] text-2 hover:text-1',
                    )}
                  >
                    {i}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-4">
            <GlassButton iconLeft={<Save size={15} />} onClick={save}>
              Save changes
            </GlassButton>
            <GlassButton
              variant="ghost"
              onClick={() => {
                setDraft(profile)
                setInterests(profile.interests)
              }}
            >
              Reset
            </GlassButton>
            {savedFlash && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#7ddc9a]"
              >
                <CheckCircle2 size={15} /> Saved locally
              </motion.span>
            )}
          </div>

          <div className="mt-4 flex items-start gap-2 text-[11.5px] leading-relaxed text-3">
            <Sparkles size={13} className="mt-0.5 shrink-0 text-accent" />
            Edits stay in your browser only — no account, credentials or personal data is sent
            anywhere.
          </div>
        </div>
      ) : (
        <>
          {/* ------------------------------------------------ card + progression */}
          <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
            <IdentityCard />

            <div className="flex flex-col gap-4">
              {/* level & XP progression — the single place XP is shown */}
              <div className="obsidian-glass edge-light rounded-3xl p-5">
                <div className="flex items-center gap-5">
                  <Ring value={lvl.pct} size={92} stroke={7}>
                    <div className="text-center">
                      <div className="font-display text-[15px] font-bold text-1">
                        {Math.round(lvl.pct)}%
                      </div>
                      <div className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-3">
                        to next
                      </div>
                    </div>
                  </Ring>
                  <div className="min-w-0">
                    <div className="font-display text-lg font-bold text-1">{LEVELS[lvl.idx].name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                      {LEVELS[lvl.idx].material}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-2">
                      <span className="font-display text-[15px] font-bold text-1">
                        {xp.toLocaleString()} XP
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <SculptFlame size={16} /> {streak}d streak
                      </span>
                    </div>
                  </div>
                </div>
                {lvl.next && (
                  <div className="mt-5">
                    <Progress value={lvl.pct} />
                    <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                      <span>{LEVELS[lvl.idx].name}</span>
                      <span>{lvl.next.name}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* learning statistics */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <GlassBook size={24} />, label: 'Lessons done', value: completedLessons.length },
                  { icon: <CodeBrackets size={24} />, label: 'Challenges', value: solvedChallenges.length },
                  { icon: <SculptMedal size={24} />, label: 'Achievements', value: earned.length },
                  { icon: <NodeGraph size={24} />, label: 'Saved items', value: saved.length },
                ].map((s) => (
                  <div key={s.label} className="obsidian-glass rounded-2xl p-4">
                    <span className="grid h-9 w-9 place-items-center">{s.icon}</span>
                    <div className="mt-3 font-display text-2xl font-bold text-1">{s.value}</div>
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ------------------------------------------------ about + skills */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="obsidian-glass rounded-3xl p-5">
              <h2 className="font-display text-[14px] font-bold text-1">About</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-2">{profile.bio}</p>
            </div>
            <div className="obsidian-glass rounded-3xl p-5">
              <h2 className="font-display text-[14px] font-bold text-1">Skills &amp; interests</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.interests.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-[var(--hairline)] bg-[var(--glass-bg)] px-2.5 py-1 text-[11px] font-semibold text-2"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ------------------------------------------------ achievements */}
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-[15px] font-bold text-1">Achievements</h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                {earned.length}/{ACHIEVEMENTS.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {ACHIEVEMENTS.map((a) => {
                const locked = !unlocked.includes(a.id)
                return (
                  <div
                    key={a.id}
                    className={cn(
                      'flex flex-col items-center gap-2 rounded-2xl border p-3.5 text-center',
                      locked
                        ? 'border-[var(--hairline)] opacity-55'
                        : 'border-[rgba(255,121,31,.28)] bg-[rgba(255,121,31,.05)]',
                    )}
                  >
                    <SculptMedal size={34} muted={locked} />
                    <span className="text-[11.5px] font-semibold leading-tight text-1">{a.title}</span>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-3">
                      {locked ? 'Locked' : a.material}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>

          {/* ------------------------------------------------ courses + certificates */}
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="obsidian-glass rounded-3xl p-5">
              <h2 className="font-display text-[14px] font-bold text-1">Courses</h2>
              <div className="mt-3 flex flex-col gap-2.5">
                {completedCourse && (
                  <div className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] p-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center">
                      <GlassBook size={26} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-semibold text-1">
                        {completedCourse.short}
                      </div>
                      <div className="font-mono text-[10px] text-3">
                        {completedLessons.length} lessons complete
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--soft-glass)] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                      Active
                    </span>
                  </div>
                )}
              </div>
            </section>

            <section className="obsidian-glass rounded-3xl p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[14px] font-bold text-1">Certificates</h2>
                <SampleBadge label="Sample" />
              </div>
              <div className="mt-3 flex flex-col gap-2.5">
                {[
                  { title: 'Python Foundations', state: 'Issued' },
                  { title: 'SQL for Analytics', state: 'In progress' },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] p-3"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center">
                      <SculptCertificate size={26} muted={c.state !== 'Issued'} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-semibold text-1">{c.title}</div>
                      <div className="font-mono text-[10px] text-3">{c.state}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ------------------------------------------------ competition history */}
          <section className="obsidian-glass rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[14px] font-bold text-1">Competition history</h2>
              <SampleBadge label="Sample" />
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] p-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center">
                  <Trophy size={18} className="text-accent" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-1">Campus ranking</div>
                  <div className="font-mono text-[10px] text-3">Position #{rank}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] p-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center">
                  <Swords size={18} className="text-accent" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-1">Daily challenges</div>
                  <div className="font-mono text-[10px] text-3">{solvedChallenges.length} solved</div>
                </div>
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ account */}
          <Link
            to="/settings"
            className="obsidian-glass edge-light flex items-center gap-3 rounded-3xl p-4 transition-colors hover:border-[rgba(255,121,31,.35)]"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hairline)]">
              <Settings size={18} className="text-accent" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold text-1">Account settings</span>
              <span className="block text-[11.5px] text-3">Notifications, motion and app behaviour</span>
            </span>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-3">
              Open
            </span>
          </Link>
        </>
      )}
    </div>
  )
}
