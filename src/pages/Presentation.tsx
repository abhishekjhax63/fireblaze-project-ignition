import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Play,
  TrendingUp,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Compass,
  Target,
  CheckCircle2,
  Circle,
  Presentation as PresentationIcon,
  ExternalLink,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { GlassCard, Chip, SampleBadge, SectionHeading, Stat } from '@/components/ui/primitives'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { BRAND, CREATOR, DISCLAIMER, OFFICIAL_LINKS } from '@/lib/brand'
import { TOUR_STOPS, useTour } from '@/store/tour'

const VALUE = [
  {
    icon: TrendingUp,
    title: 'Retention through daily habit',
    body: 'Streaks, daily challenges and an energy core that responds to progress give learners a reason to return — the single hardest problem for any learning platform.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-first by default',
    body: 'A floating glass dock and thumb-reachable flows treat the phone as the primary device, where most students actually live.',
  },
  {
    icon: Layers,
    title: 'One coherent ecosystem',
    body: 'School, Tech League, CampusX and the company products finally share one design language and one navigation model.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust through honesty',
    body: 'Sample and proposed features are labelled in place, so the experience can be shown to leadership without overclaiming a single figure.',
  },
]

const EXISTING = [
  'Course catalogue and flagship programmes',
  'Fireblaze Tech League hackathon format',
  'CampusX ambassador programme',
  'Shiksha Saarathi & Mera Udyog products',
  'Training since 2017 · 3 Nagpur centres',
]

const PROPOSED = [
  'Unified mobile-first product experience',
  'The Ignition Core progress engine',
  'The Skill Universe knowledge map',
  'Daily challenges, XP, streaks & rewards',
  'BLAZE AI assistant & editorial community',
]

const FEATURES = [
  { title: 'Cinematic brand ignition', body: 'Five-block logo assembly on first load.' },
  { title: 'Liquid glass design system', body: 'Buttons, cards and surfaces with real depth.' },
  { title: 'Guided product tour', body: 'A one-tap walkthrough of the whole experience.' },
  { title: 'Dual themes', body: 'Obsidian and Crystal, designed independently.' },
]

export default function Presentation() {
  const { start, stop, index } = useTour()

  return (
    <div className="flex flex-col gap-9 pt-2">
      {/* hero */}
      <GlassCard strong className="relative overflow-hidden p-6 sm:p-9">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_-15%,rgba(255,129,40,.28),transparent_62%)]" />
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,129,40,.35)] bg-[rgba(255,129,40,.1)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ffb16b]">
                <PresentationIcon size={12} /> Executive case study
              </span>
              <SampleBadge label="Independent concept" />
            </div>
            <h1 className="mt-4 font-display text-[clamp(1.9rem,6.6vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-1">
              {BRAND.wordmark} — Project Ignition
            </h1>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-2">
              A complete redesign concept for the Fireblaze learning ecosystem: mobile-first, cinematic
              and honest. {BRAND.promise}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <GlassButton size="lg" iconLeft={<Play size={16} />} onClick={start}>
                {index === null ? 'Start product tour' : 'Restart product tour'}
              </GlassButton>
              <a href="#brief">
                <GlassButton size="lg" variant="secondary" iconRight={<ArrowRight size={16} />}>
                  Read the brief
                </GlassButton>
              </a>
            </div>
          </div>
          <div className="hidden shrink-0 sm:block">
            <FireblazeMark size={104} />
          </div>
        </div>
      </GlassCard>

      {/* business value */}
      <div id="brief" className="flex flex-col gap-5">
        <SectionHeading
          eyebrow="Business value"
          title="Why this concept matters"
          sub="Described qualitatively and honestly — no invented growth percentages or engagement figures."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {VALUE.map((v, i) => {
            const Icon = v.icon
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <GlassCard className="flex h-full gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-1">{v.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-2">{v.body}</p>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* existing vs proposed */}
      <div className="flex flex-col gap-5">
        <SectionHeading
          eyebrow="Clarity"
          title="What exists vs. what is proposed"
          sub="A deliberate line between verified Fireblaze offerings and the ideas introduced by this concept."
        />
        <div className="grid gap-5 md:grid-cols-2">
          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#7ddc9a]" />
              <h3 className="font-display text-[15px] font-bold text-1">Existing — verified Fireblaze</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {EXISTING.map((e) => (
                <li key={e} className="flex items-start gap-2.5 text-[13px] text-2">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#7ddc9a]" />
                  {e}
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <Circle size={16} className="text-[#ff9d4d]" />
              <h3 className="font-display text-[15px] font-bold text-1">Proposed — this concept</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {PROPOSED.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[13px] text-2">
                  <Sparkles size={15} className="mt-0.5 shrink-0 text-[#ff9d4d]" />
                  {p}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>

      {/* signature features */}
      <div className="flex flex-col gap-5">
        <SectionHeading eyebrow="Signature moments" title="What makes it feel different" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <GlassCard key={f.title} className="p-5">
              <Compass size={18} className="text-[#ff9d4d]" />
              <h3 className="mt-3 font-display text-[14.5px] font-bold text-1">{f.title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-2">{f.body}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* tour stops */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Guided tour" title="Tour the experience" />
          <GlassButton variant="secondary" size="sm" iconLeft={<Play size={14} />} onClick={start}>
            Start tour
          </GlassButton>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOUR_STOPS.map((s, i) => (
            <button
              key={s.path}
              onClick={() => stop(i)}
              className="glass edge-light group flex items-center gap-3 rounded-2xl p-4 text-left transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--hairline-strong)]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hairline)] font-mono text-[12px] text-[#ff9d4d]">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-semibold text-1">{s.title}</span>
                <span className="block truncate text-[11.5px] text-3">{s.blurb}</span>
              </span>
              <ArrowRight size={15} className="shrink-0 text-3 transition-transform group-hover:translate-x-0.5" />
            </button>
          ))}
        </div>
      </div>

      {/* honesty + scale */}
      <GlassCard className="p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Target size={16} className="text-[#ff9d4d]" />
          <h2 className="font-display text-[15px] font-bold text-1">Honesty &amp; boundaries</h2>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Stat value="28" label="Spec phases covered" />
          <Stat value="16" label="Routes in the prototype" />
          <Stat value="0" label="Fabricated statistics" />
        </div>
        <p className="mt-5 max-w-3xl border-t border-[var(--hairline)] pt-4 text-[12px] leading-relaxed text-3">
          {DISCLAIMER}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {OFFICIAL_LINKS.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener">
              <Chip tone="outline">
                {l.label}
                <ExternalLink size={11} />
              </Chip>
            </a>
          ))}
        </div>
      </GlassCard>

      {/* creator */}
      <GlassCard className="flex flex-wrap items-start justify-between gap-5 p-6">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">
            {CREATOR.role}
          </div>
          <div className="mt-1.5 font-display text-xl font-bold text-1">{CREATOR.name}</div>
          <div className="text-[13px] text-2">{CREATOR.titles}</div>
          <div className="text-[12.5px] text-3">{CREATOR.education}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={CREATOR.portfolio} target="_blank" rel="noreferrer noopener">
            <GlassButton variant="secondary" size="sm">
              Portfolio
            </GlassButton>
          </a>
          <a href={CREATOR.linkedin} target="_blank" rel="noreferrer noopener">
            <GlassButton variant="ghost" size="sm">
              LinkedIn
            </GlassButton>
          </a>
          <a href={CREATOR.github} target="_blank" rel="noreferrer noopener">
            <GlassButton variant="ghost" size="sm">
              GitHub
            </GlassButton>
          </a>
          <NavLink to="/dashboard">
            <GlassButton size="sm" iconRight={<ArrowRight size={14} />}>
              Enter the product
            </GlassButton>
          </NavLink>
        </div>
      </GlassCard>
    </div>
  )
}
