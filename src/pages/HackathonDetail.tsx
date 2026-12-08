import { useMemo, useState } from 'react'
import { Navigate, NavLink, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Trophy,
  Users,
  UserPlus,
  X,
  ArrowLeft,
  MapPin,
  Clock,
  ListChecks,
  Send,
  Rocket,
  Info,
  CheckCircle2,
  Crown,
  UserMinus,
  Link2,
  Sparkles,
  ScrollText,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { Countdown } from '@/components/ui/Countdown'
import { Chip, GlassCard, SampleBadge, SectionHeading } from '@/components/ui/primitives'
import { Field, TextInput, Select } from '@/components/ui/form'
import { getHackathon } from '@/data/fireblaze'
import { useApp } from '@/store/app'
import { cn } from '@/lib/cn'

const SAMPLE_TEAMS = [
  { id: 'tm1', name: 'Null Pointers', members: 3, college: 'Sample · Pune', need: '1 ML engineer' },
  { id: 'tm2', name: 'Gradient Ascent', members: 2, college: 'Sample · Kochi', need: '1 front-end' },
  { id: 'tm3', name: 'Cold Chain Crew', members: 4, college: 'Fireblaze · Nagpur', need: 'Full' },
]

export default function HackathonDetail() {
  const { id } = useParams()
  const hackathon = id ? getHackathon(id) : undefined
  const { submission, setSubmission, xp } = useApp()

  const [team, setTeam] = useState<{ name: string; members: string[] } | null>(null)
  const [joinForm, setJoinForm] = useState({ team: SAMPLE_TEAMS[0].id, name: '' })
  const [membersDraft, setMembersDraft] = useState('')
  const [project, setProject] = useState(submission?.project ?? '')
  const [repo, setRepo] = useState('')

  const target = useMemo(
    () => (hackathon?.status === 'past' ? Date.now() - 86400000 : Date.now() + 21 * 86400000),
    [hackathon?.status],
  )

  if (!hackathon) return <Navigate to="/hackathons" replace />

  const full = team && team.members.length >= 4

  return (
    <div className="flex flex-col gap-7 pt-2">
      <NavLink
        to="/hackathons"
        className="inline-flex w-fit items-center gap-1.5 text-[12.5px] font-semibold text-2 transition-colors hover:text-1"
      >
        <ArrowLeft size={14} /> All seasons
      </NavLink>

      {/* banner */}
      <GlassCard strong className="relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_10%_-20%,rgba(255,129,40,.28),transparent_60%)]" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="blaze">{hackathon.season}</Chip>
            <span
              className={cn(
                'rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em]',
                hackathon.status === 'past'
                  ? 'border-[var(--hairline-strong)] bg-[var(--hairline)] text-3'
                  : 'border-[rgba(125,220,154,.35)] bg-[rgba(125,220,154,.1)] text-[#7ddc9a]',
              )}
            >
              {hackathon.status === 'past' ? 'Concluded' : 'Registration open'}
            </span>
          </div>
          <h1 className="mt-4 font-display text-[clamp(1.6rem,5.8vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.03em] text-1">
            {hackathon.theme}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-3">
            <span className="inline-flex items-center gap-1.5">
              <Users size={13} /> {hackathon.teamSize}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} /> {hackathon.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} /> {hackathon.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Trophy size={13} /> {hackathon.prize}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Countdown target={target} doneLabel="Concluded" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
              Sample timeline
            </span>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5">
          {/* problem */}
          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <ScrollText size={16} className="text-[#ff9d4d]" />
              <h2 className="font-display text-[15px] font-bold text-1">The brief</h2>
            </div>
            <p className="mt-3 whitespace-pre-line text-[13.5px] leading-relaxed text-2">
              {hackathon.problem}
            </p>
            <div className="mt-4 grid gap-3 border-t border-[var(--hairline)] pt-4 sm:grid-cols-3">
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-3">Format</div>
                <div className="mt-1 text-[13px] font-semibold text-1">{hackathon.format}</div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-3">Duration</div>
                <div className="mt-1 text-[13px] font-semibold text-1">{hackathon.duration}</div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-3">Judged by</div>
                <div className="mt-1 text-[13px] font-semibold text-1">{hackathon.judges.join(' · ')}</div>
              </div>
            </div>
          </GlassCard>

          {/* timeline */}
          <GlassCard className="p-5">
            <h2 className="font-display text-[15px] font-bold text-1">Timeline</h2>
            <ol className="mt-4 flex flex-col">
              {hackathon.timeline.map((step, i) => (
                <li key={step.label} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[linear-gradient(180deg,#FFB16B,#E85D16)] font-mono text-[11px] font-bold text-[#1a0d02]">
                      {i + 1}
                    </span>
                    {i < hackathon.timeline.length - 1 && (
                      <span className="my-1 w-px flex-1 bg-[var(--hairline-strong)]" />
                    )}
                  </div>
                  <div className="pb-5">
                    <div className="text-[13.5px] font-semibold text-1">{step.label}</div>
                    <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-3">
                      {step.date}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </GlassCard>

          {/* rules */}
          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <ListChecks size={16} className="text-[#ff9d4d]" />
              <h2 className="font-display text-[15px] font-bold text-1">Rules</h2>
            </div>
            <ul className="mt-3.5 flex flex-col gap-2.5">
              {hackathon.rules.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-[13px] text-2">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#7ddc9a]" />
                  {r}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* team workspace */}
        <div className="flex flex-col gap-5">
          <GlassCard className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-[15px] font-bold text-1">Team workspace</h2>
              <SampleBadge label="Prototype actions" />
            </div>

            {!team ? (
              <div className="mt-4 flex flex-col gap-5">
                <div className="rounded-2xl border border-[var(--hairline)] p-4">
                  <div className="text-[13.5px] font-semibold text-1">Create a new team</div>
                  <p className="mt-1 text-[12px] text-3">
                    Name your team, then invite members from your campus.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <TextInput
                      placeholder="Team name"
                      value={joinForm.name}
                      onChange={(e) => setJoinForm((f) => ({ ...f, name: e.target.value }))}
                      aria-label="Team name"
                    />
                    <GlassButton
                      disabled={!joinForm.name.trim()}
                      onClick={() => setTeam({ name: joinForm.name.trim(), members: ['You'] })}
                    >
                      Create
                    </GlassButton>
                  </div>
                </div>

                <div>
                  <div className="text-[13.5px] font-semibold text-1">Or join an existing team</div>
                  <div className="mt-3 flex flex-col gap-2.5">
                    {SAMPLE_TEAMS.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] p-3"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--hairline)]">
                          <Users size={16} className="text-[#ff9d4d]" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13px] font-semibold text-1">{t.name}</div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                            {t.members}/4 · {t.college} · {t.need}
                          </div>
                        </div>
                        <GlassButton
                          size="sm"
                          variant="secondary"
                          disabled={t.need === 'Full'}
                          onClick={() => setTeam({ name: t.name, members: ['You', 'Sample A', 'Sample B'].slice(0, t.members + 1) })}
                        >
                          Join
                        </GlassButton>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display text-[16px] font-bold text-1">{team.name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                      {team.members.length}/4 members · {full ? 'Full' : 'Recruiting'}
                    </div>
                  </div>
                  <GlassButton
                    size="sm"
                    variant="ghost"
                    onClick={() => setTeam(null)}
                    iconLeft={<X size={14} />}
                  >
                    Leave
                  </GlassButton>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  {team.members.map((m, i) => (
                    <div
                      key={`${m}-${i}`}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--hairline)] px-3 py-2.5"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(140deg,#FF8128,#E85D16)] text-[12px] font-bold text-[#1a0d02]">
                        {m.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="flex-1 truncate text-[13px] font-semibold text-1">{m}</span>
                      {i === 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#ff9d4d]">
                          <Crown size={11} /> Captain
                        </span>
                      )}
                      {i > 0 && (
                        <button
                          aria-label={`Remove ${m}`}
                          onClick={() =>
                            setTeam((t) => (t ? { ...t, members: t.members.filter((_, k) => k !== i) } : t))
                          }
                          className="grid h-7 w-7 place-items-center rounded-full text-3 transition-colors hover:text-[#ff8a7a]"
                        >
                          <UserMinus size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {!full && (
                  <div className="mt-3 flex gap-2">
                    <TextInput
                      placeholder="Add a member name"
                      value={membersDraft}
                      onChange={(e) => setMembersDraft(e.target.value)}
                      aria-label="New member name"
                    />
                    <GlassButton
                      variant="secondary"
                      iconLeft={<UserPlus size={15} />}
                      disabled={!membersDraft.trim()}
                      onClick={() => {
                        setTeam((t) => (t ? { ...t, members: [...t.members, membersDraft.trim()] } : t))
                        setMembersDraft('')
                      }}
                    >
                      Add
                    </GlassButton>
                  </div>
                )}
              </div>
            )}

            <p className="mt-4 flex items-start gap-2 border-t border-[var(--hairline)] pt-3 text-[11px] leading-relaxed text-3">
              <Info size={13} className="mt-0.5 shrink-0" />
              These team actions run entirely in your browser for the prototype. They do not register
              a team or reserve a slot with Fireblaze.
            </p>
          </GlassCard>

          {/* submission */}
          <GlassCard className="p-5">
            <h2 className="font-display text-[15px] font-bold text-1">Submission</h2>
            <div className="mt-4 flex flex-col gap-3.5">
              <Field label="Project title">
                <TextInput
                  value={project}
                  placeholder="e.g. StockFlow — district rebalancer"
                  onChange={(e) => setProject(e.target.value)}
                />
              </Field>
              <Field label="Repository or demo link" hint="Demo field — no link is published anywhere.">
                <TextInput type="url" value={repo} placeholder="https://github.com/…" onChange={(e) => setRepo(e.target.value)} />
              </Field>
              <Field label="Track" hint="Which problem thread your team tackled.">
                <Select defaultValue="core">
                  <option value="core">Core brief</option>
                  <option value="open">Open innovation</option>
                  <option value="social">Social impact</option>
                </Select>
              </Field>

              <div className="flex flex-wrap items-center gap-2">
                <GlassButton
                  variant="secondary"
                  iconLeft={<Link2 size={15} />}
                  onClick={() =>
                    setSubmission({
                      hackathonId: hackathon.id,
                      teamName: team?.name ?? 'Solo entry',
                      project: project || 'Untitled draft',
                      status: 'draft',
                      updatedAt: new Date().toISOString(),
                    })
                  }
                >
                  Save draft
                </GlassButton>
                <GlassButton
                  iconLeft={<Send size={15} />}
                  disabled={!project.trim()}
                  onClick={() =>
                    setSubmission({
                      hackathonId: hackathon.id,
                      teamName: team?.name ?? 'Solo entry',
                      project,
                      status: 'submitted',
                      updatedAt: new Date().toISOString(),
                    })
                  }
                >
                  Submit entry
                </GlassButton>
              </div>

              {submission && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-[rgba(255,129,40,.3)] bg-[rgba(255,129,40,.08)] p-4"
                >
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-1">
                    <Rocket size={15} className="text-[#ff9d4d]" />
                    {submission.status === 'submitted' ? 'Entry staged' : 'Draft saved'}
                  </div>
                  <div className="mt-2 text-[12.5px] text-2">
                    <span className="font-semibold text-1">{submission.project}</span> · team{' '}
                    {submission.teamName}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                    Updated {new Date(submission.updatedAt).toLocaleString()}
                  </div>
                </motion.div>
              )}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[#ff9d4d]" />
              <span className="text-[12.5px] text-2">
                You currently hold{' '}
                <span className="font-semibold text-[#ff9d4d]">{xp.toLocaleString()} XP</span>. Demo
                gamification only.
              </span>
            </div>
          </GlassCard>
        </div>
      </div>

      <SectionHeading
        eyebrow="Honest by design"
        title="Prototype vs. the real Tech League"
        sub="Everything in this workspace is a demonstration of the experience. Real registration, judging and results happen through official Fireblaze channels."
      />
    </div>
  )
}
