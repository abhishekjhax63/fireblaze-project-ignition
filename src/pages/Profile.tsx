import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin,
  GraduationCap,
  Save,
  Flame,
  Zap,
  Trophy,
  BookOpen,
  Swords,
  Bookmark,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import {
  Avatar,
  GlassCard,
  Progress,
  Ring,
  SampleBadge,
  SectionHeading,
  Segmented,
} from '@/components/ui/primitives'
import { Field, TextInput, TextArea } from '@/components/ui/form'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { LEVELS } from '@/lib/brand'
import { useApp } from '@/store/app'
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

export default function Profile() {
  const { profile, updateProfile, xp, streak, completedLessons, solvedChallenges, unlocked, saved } =
    useApp()
  const lvl = levelFor(xp)
  const [tab, setTab] = useState<'card' | 'edit'>('card')

  const [draft, setDraft] = useState(profile)
  const [interests, setInterests] = useState<string[]>(profile.interests)
  const [savedFlash, setSavedFlash] = useState(false)

  const toggleInterest = (i: string) =>
    setInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))

  const save = () => {
    updateProfile({ ...draft, interests })
    setSavedFlash(true)
    setTimeout(() => setSavedFlash(false), 2400)
  }

  return (
    <div className="flex flex-col gap-7 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Profile"
          title="Your identity in the ecosystem"
          sub="A premium digital student card and a working demo profile you can edit in place."
        />
        <SampleBadge label="Demo profile" />
      </div>

      <div className="flex justify-center sm:justify-start">
        <Segmented
          options={[
            { value: 'card', label: 'Identity card' },
            { value: 'edit', label: 'Edit profile' },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      {tab === 'card' ? (
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          {/* identity card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="edge-light relative overflow-hidden rounded-[28px] border border-[rgba(255,129,40,.3)] p-6">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,129,40,.22),rgba(16,16,16,.2)_45%,rgba(255,177,107,.28))]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,.28)_48%,transparent_56%)]" />

              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <FireblazeMark size={40} />
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-[13px] font-bold tracking-[0.16em] text-1">
                      FIREBLAZE
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-2">
                      Student identity
                    </span>
                  </div>
                </div>
                <span className="rounded-full border border-[rgba(255,129,40,.4)] bg-[rgba(16,16,16,.35)] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#ffb16b]">
                  {LEVELS[lvl.idx].name}
                </span>
              </div>

              <div className="relative mt-6 flex items-center gap-4">
                <Avatar seed={profile.avatarSeed} name={profile.name} size={72} />
                <div className="min-w-0">
                  <div className="font-display text-[20px] font-bold tracking-[-0.02em] text-1">
                    {profile.name}
                  </div>
                  <div className="mt-0.5 inline-flex items-center gap-1.5 text-[12.5px] text-2">
                    <GraduationCap size={13} /> {profile.branch}
                  </div>
                  <div className="mt-0.5 inline-flex items-center gap-1.5 text-[12.5px] text-2">
                    <MapPin size={13} /> {profile.city}
                  </div>
                </div>
              </div>

              <div className="relative mt-6 flex items-end justify-between gap-4 border-t border-[rgba(255,255,255,.16)] pt-4">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-2">College</div>
                  <div className="mt-1 text-[13px] font-semibold text-1">{profile.college}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-2">ID</div>
                  <div className="mt-1 font-mono text-[12px] text-1">FZ-DEMO-2026-0147</div>
                </div>
              </div>
            </div>

            <GlassCard className="mt-5 p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">About</div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-2">{profile.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-[var(--hairline)] bg-[var(--glass-bg)] px-2.5 py-1 text-[11px] font-semibold text-2"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* stats */}
          <div className="flex flex-col gap-5">
            <GlassCard className="p-5">
              <div className="flex items-center gap-5">
                <Ring value={lvl.pct} size={96} stroke={7}>
                  <div className="text-center">
                    <div className="font-display text-[15px] font-bold text-1">
                      {Math.round(lvl.pct)}%
                    </div>
                    <div className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-3">
                      to next
                    </div>
                  </div>
                </Ring>
                <div>
                  <div className="font-display text-lg font-bold text-1">{LEVELS[lvl.idx].name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                    {LEVELS[lvl.idx].material}
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-[12.5px] text-2">
                    <span className="inline-flex items-center gap-1 text-[#ff9d4d]">
                      <Zap size={13} /> {xp.toLocaleString()} XP
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Flame size={13} className="text-[#ff9d4d]" /> {streak}d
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
            </GlassCard>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: BookOpen, label: 'Lessons done', value: completedLessons.length },
                { icon: Swords, label: 'Challenges solved', value: solvedChallenges.length },
                { icon: Trophy, label: 'Badges earned', value: unlocked.length },
                { icon: Bookmark, label: 'Saved items', value: saved.length },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <GlassCard key={s.label} className="p-4">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--hairline)] text-[#ff9d4d]">
                      <Icon size={16} />
                    </span>
                    <div className="mt-3 font-display text-2xl font-bold text-1">{s.value}</div>
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-3">
                      {s.label}
                    </div>
                  </GlassCard>
                )
              })}
            </div>
          </div>
        </div>
      ) : (
        <GlassCard className="p-5 sm:p-6">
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
                        ? 'border-[rgba(255,129,40,.45)] bg-[rgba(255,129,40,.12)] text-[#ffb16b]'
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
            <Sparkles size={13} className="mt-0.5 shrink-0 text-[#ff9d4d]" />
            Profile edits are kept in your browser only — no Fireblaze account, credentials or personal
            data is sent anywhere.
          </div>
        </GlassCard>
      )}
    </div>
  )
}
