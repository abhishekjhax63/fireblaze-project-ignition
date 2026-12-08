import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import {
  Compass,
  Wrench,
  Hammer,
  Megaphone,
  Send,
  Briefcase,
  FileText,
  Route,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Info,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { Chip, GlassCard, SampleBadge, SectionHeading } from '@/components/ui/primitives'
import { CAREER_STAGES, CAREER_RESOURCES, COURSES } from '@/data/fireblaze'
import { cn } from '@/lib/cn'

const STAGE_ICON = [Compass, Wrench, Hammer, Megaphone, Send]
const KIND_TONE: Record<string, string> = {
  Guide: 'text-[#ffb16b] border-[rgba(255,177,107,.35)] bg-[rgba(255,177,107,.12)]',
  Track: 'text-[#9ec6ff] border-[rgba(158,198,255,.3)] bg-[rgba(158,198,255,.1)]',
  Template: 'text-[#7ddc9a] border-[rgba(125,220,154,.35)] bg-[rgba(125,220,154,.1)]',
  Roadmap: 'text-2 border-[var(--hairline-strong)] bg-[var(--hairline)]',
}

export default function Career() {
  const roles = Array.from(new Set(COURSES.flatMap((c) => c.leadsTo)))

  return (
    <div className="flex flex-col gap-8 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Grow · Career"
          title="Career & opportunities hub"
          sub="A single roadmap from learning to applying — built on your own projects and evidence, not on promises we cannot keep."
        />
        <SampleBadge label="No placement claims" />
      </div>

      {/* roadmap */}
      <div className="flex flex-col gap-5">
        <SectionHeading eyebrow="The path" title="Learn → Practice → Build → Showcase → Apply" />
        <div className="grid gap-4 md:grid-cols-5">
          {CAREER_STAGES.map((s, i) => {
            const Icon = STAGE_ICON[i] ?? Compass
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="relative"
              >
                <GlassCard className="flex h-full flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
                      <Icon size={19} />
                    </span>
                    <span className="font-mono text-[11px] text-3">0{i + 1}</span>
                  </div>
                  <h3 className="mt-3.5 font-display text-[15px] font-bold text-1">{s.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-2">{s.blurb}</p>
                  <ul className="mt-3 flex flex-col gap-1.5 border-t border-[var(--hairline)] pt-3">
                    {s.actions.map((a) => (
                      <li key={a} className="flex items-center gap-1.5 text-[11.5px] text-2">
                        <CheckCircle2 size={12} className="shrink-0 text-[#ff9d4d]" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
                {i < CAREER_STAGES.length - 1 && (
                  <ArrowRight
                    size={16}
                    className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-3 md:block"
                  />
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        {/* resources */}
        <GlassCard className="p-5">
          <div className="flex items-center gap-2">
            <Route size={16} className="text-[#ff9d4d]" />
            <h2 className="font-display text-[15px] font-bold text-1">Interview & portfolio resources</h2>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            {CAREER_RESOURCES.map((r) => (
              <div
                key={r.id}
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--hairline)] p-3.5 transition-colors hover:border-[var(--hairline-strong)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hairline)] text-[#ff9d4d]">
                  <FileText size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold text-1">{r.title}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                    {r.minutes} min read
                  </div>
                </div>
                <span
                  className={cn(
                    'shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em]',
                    KIND_TONE[r.kind],
                  )}
                >
                  {r.kind}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* where it leads */}
        <GlassCard className="p-5">
          <div className="flex items-center gap-2">
            <Briefcase size={16} className="text-[#ff9d4d]" />
            <h2 className="font-display text-[15px] font-bold text-1">Roles these paths target</h2>
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-2">
            The skill foundation for these roles — not a guarantee of employment.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {roles.map((r) => (
              <Chip key={r} tone="outline">
                {r}
              </Chip>
            ))}
          </div>
          <div className="mt-5 border-t border-[var(--hairline)] pt-4">
            <NavLink to="/learn">
              <GlassButton variant="secondary" size="sm" iconRight={<ArrowRight size={14} />}>
                Find your path
              </GlassButton>
            </NavLink>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="flex flex-wrap items-start gap-3 p-5">
        <Info size={18} className="mt-0.5 shrink-0 text-[#ff9d4d]" />
        <div>
          <div className="text-[13.5px] font-semibold text-1">An honest career hub</div>
          <p className="mt-1 max-w-3xl text-[12.5px] leading-relaxed text-2">
            This hub deliberately shows no placement percentages, salary figures or employer logos. It
            focuses on what a learner controls: skills, projects, evidence and preparation. Any
            outcome claims belong to official Fireblaze communication, not to a design prototype.
          </p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-3">
          <Sparkles size={12} /> Built on evidence
        </span>
      </GlassCard>
    </div>
  )
}
