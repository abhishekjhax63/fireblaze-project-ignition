import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Network,
  MapPin,
  Gift,
  CalendarPlus,
  Users,
  CheckCircle2,
  Clock,
  Send,
  Sparkles,
  TrendingUp,
  Building2,
  Target,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { Chip, GlassCard, Progress, SampleBadge, SectionHeading, Stat } from '@/components/ui/primitives'
import { Field, TextInput, TextArea, Select } from '@/components/ui/form'
import { AMBASSADOR_TASKS, SAMPLE_CAMPUSES, EVENT_TYPES } from '@/data/fireblaze'
import { useApp } from '@/store/app'
import { cn } from '@/lib/cn'

const LEVEL_TONE: Record<string, string> = {
  Hub: 'text-[#ffb16b] border-[rgba(255,177,107,.35)] bg-[rgba(255,177,107,.12)]',
  Active: 'text-[#7ddc9a] border-[rgba(125,220,154,.35)] bg-[rgba(125,220,154,.1)]',
  Growing: 'text-[#9ec6ff] border-[rgba(158,198,255,.3)] bg-[rgba(158,198,255,.1)]',
  Emerging: 'text-3 border-[var(--hairline-strong)] bg-[var(--hairline)]',
}

const REFERRALS = [
  { id: 'rf1', code: 'AARAV-CS', course: 'PGP Data Science', joined: 6, status: 'Active' },
  { id: 'rf2', code: 'AARAV-FSD', course: 'Full Stack · MERN', joined: 3, status: 'Active' },
  { id: 'rf3', code: 'CAMPUS-AI', course: 'AI Marketing Pro', joined: 1, status: 'Pending' },
]

const initialForm = {
  college: '',
  type: EVENT_TYPES[0],
  attendance: '',
  date: '',
  venue: '',
  support: '',
  objectives: '',
}

export default function CampusX() {
  const { proposedEvents, proposeEvent, xp, addXp } = useApp()
  const [claimed, setClaimed] = useState<string[]>(['t4'])
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)

  const claim = (id: string, points: number) => {
    if (claimed.includes(id)) return
    setClaimed((c) => [...c, id])
    addXp(points)
  }

  const canSubmit = form.college.trim() && form.date && form.venue.trim() && form.objectives.trim()

  return (
    <div className="flex flex-col gap-7 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Grow · CampusX Ambassadors"
          title="CampusX Command Center"
          sub="The ambassador playbook in one place: tasks, referrals, campus coverage and an event proposal system."
        />
        <SampleBadge label="Ambassador data is sample" />
      </div>

      {/* summary */}
      <GlassCard strong className="relative overflow-hidden p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_120%_at_80%_0%,rgba(255,129,40,.2),transparent_60%)]" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
              <Network size={24} />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">
                Ambassador tier
              </div>
              <div className="mt-0.5 font-display text-xl font-bold text-1">Campus Lead · Amity Patna</div>
              <div className="text-[12.5px] text-2">{xp.toLocaleString()} XP earned this cycle</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <Stat value="3" label="Campuses reached" />
            <Stat value="10" label="Referrals" />
            <Stat value="73%" label="Task completion" />
          </div>
        </div>
        <div className="relative mt-5">
          <Progress value={73} />
        </div>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        {/* tasks */}
        <GlassCard className="p-5">
          <div className="flex items-center gap-2">
            <Target size={16} className="text-[#ff9d4d]" />
            <h2 className="font-display text-[15px] font-bold text-1">Ambassador tasks</h2>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {AMBASSADOR_TASKS.map((t) => {
              const done = claimed.includes(t.id)
              return (
                <div
                  key={t.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-[var(--hairline)] p-3.5"
                >
                  <span
                    className={cn(
                      'grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                      done ? 'bg-[#7ddc9a] text-[#08301c]' : 'bg-[var(--hairline)] text-[#ff9d4d]',
                    )}
                  >
                    {done ? <CheckCircle2 size={16} /> : <CalendarPlus size={16} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-semibold text-1">{t.title}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                      {t.window} · +{t.points} XP
                    </div>
                  </div>
                  {done ? (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7ddc9a]">
                      Done
                    </span>
                  ) : (
                    <GlassButton size="sm" variant="secondary" onClick={() => claim(t.id, t.points)}>
                      Claim
                    </GlassButton>
                  )}
                </div>
              )
            })}
          </div>
        </GlassCard>

        {/* referrals */}
        <GlassCard className="p-5">
          <div className="flex items-center gap-2">
            <Gift size={16} className="text-[#ff9d4d]" />
            <h2 className="font-display text-[15px] font-bold text-1">Referral tracking</h2>
          </div>
          <div className="mt-4 flex flex-col divide-y divide-[var(--hairline)]">
            {REFERRALS.map((r) => (
              <div key={r.id} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[12px] font-semibold text-1">{r.code}</div>
                  <div className="truncate text-[12px] text-2">{r.course}</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-[14px] font-bold text-1">{r.joined}</div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-3">joined</div>
                </div>
                <span
                  className={cn(
                    'rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em]',
                    r.status === 'Active'
                      ? 'border-[rgba(125,220,154,.35)] bg-[rgba(125,220,154,.1)] text-[#7ddc9a]'
                      : 'border-[var(--hairline-strong)] text-3',
                  )}
                >
                  {r.status}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-[var(--hairline)] pt-3 text-[11.5px] text-3">
            <TrendingUp size={13} />
            Referral codes and counts are illustrative sample data.
          </div>
        </GlassCard>
      </div>

      {/* campus map */}
      <div className="flex flex-col gap-5">
        <SectionHeading eyebrow="Coverage" title="Campus network" />
        <GlassCard className="p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_CAMPUSES.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                className="flex items-start gap-3 rounded-2xl border border-[var(--hairline)] p-3.5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--hairline)] text-[#ff9d4d]">
                  <Building2 size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-semibold text-1">{c.college}</div>
                  <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                    <MapPin size={11} /> {c.city}
                  </div>
                </div>
                <span
                  className={cn(
                    'shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em]',
                    LEVEL_TONE[c.level],
                  )}
                >
                  {c.level}
                </span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* event proposal */}
      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <GlassCard className="p-5">
          <div className="flex items-center gap-2">
            <CalendarPlus size={16} className="text-[#ff9d4d]" />
            <h2 className="font-display text-[15px] font-bold text-1">Propose a campus event</h2>
          </div>
          <p className="mt-1.5 text-[12.5px] text-2">
            Tell us what you want to run. Proposals are stored locally to demonstrate the flow.
          </p>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            <Field label="College" required>
              <TextInput
                value={form.college}
                onChange={(e) => setForm((f) => ({ ...f, college: e.target.value }))}
                placeholder="e.g. Amity University, Patna"
              />
            </Field>
            <Field label="Event type">
              <Select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Expected attendance">
              <TextInput
                value={form.attendance}
                onChange={(e) => setForm((f) => ({ ...f, attendance: e.target.value }))}
                placeholder="e.g. 80 students"
              />
            </Field>
            <Field label="Preferred date" required>
              <TextInput
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
            </Field>
            <Field label="Venue" required className="sm:col-span-2">
              <TextInput
                value={form.venue}
                onChange={(e) => setForm((f) => ({ ...f, venue: e.target.value }))}
                placeholder="Seminar hall / lab"
              />
            </Field>
            <Field label="Support needed" className="sm:col-span-2">
              <TextInput
                value={form.support}
                onChange={(e) => setForm((f) => ({ ...f, support: e.target.value }))}
                placeholder="Speaker, swag, projector, mentor…"
              />
            </Field>
            <Field label="Objectives" required className="sm:col-span-2">
              <TextArea
                value={form.objectives}
                onChange={(e) => setForm((f) => ({ ...f, objectives: e.target.value }))}
                placeholder="What should students walk away with?"
              />
            </Field>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <GlassButton
              iconLeft={<Send size={15} />}
              disabled={!canSubmit}
              onClick={() => {
                proposeEvent(form)
                setForm(initialForm)
                setSent(true)
                setTimeout(() => setSent(false), 2600)
              }}
            >
              Submit proposal
            </GlassButton>
            <span className="text-[11.5px] text-3">Nothing is sent to a server.</span>
          </div>

          {sent && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center gap-2 rounded-2xl border border-[rgba(125,220,154,.35)] bg-[rgba(125,220,154,.08)] p-3.5 text-[13px] font-semibold text-[#7ddc9a]"
            >
              <CheckCircle2 size={16} /> Proposal saved to your demo workspace
            </motion.div>
          )}
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-1">Your proposals</h2>
            {proposedEvents.length > 0 && <Chip tone="muted">{proposedEvents.length}</Chip>}
          </div>

          {proposedEvents.length === 0 ? (
            <div className="mt-6 flex flex-col items-center gap-2 py-8 text-center">
              <CalendarPlus size={24} className="text-3" />
              <p className="text-[13px] text-2">No proposals yet.</p>
              <p className="max-w-xs text-[12px] text-3">
                Fill the form to see how an event proposal would flow through the ambassador programme.
              </p>
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-3">
              {proposedEvents.map((e) => (
                <div key={e.id} className="rounded-2xl border border-[var(--hairline)] p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-[13.5px] font-semibold text-1">{e.type}</span>
                    <span className="shrink-0 rounded-full border border-[rgba(255,177,107,.35)] bg-[rgba(255,177,107,.12)] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#ffb16b]">
                      {e.status}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-3">
                    <span className="inline-flex items-center gap-1">
                      <Building2 size={11} /> {e.college}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} /> {e.date}
                    </span>
                    {e.attendance && (
                      <span className="inline-flex items-center gap-1">
                        <Users size={11} /> {e.attendance}
                      </span>
                    )}
                  </div>
                  {e.objectives && (
                    <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-2">{e.objectives}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-5">
        <Sparkles size={18} className="shrink-0 text-[#ff9d4d]" />
        <p className="max-w-2xl text-[12.5px] leading-relaxed text-2">
          CampusX is a real Fireblaze ambassador programme. Task points, referral counts and campus
          tiers shown here are <span className="font-semibold text-1">sample data</span> used to
          demonstrate the command center concept.
        </p>
      </GlassCard>
    </div>
  )
}
