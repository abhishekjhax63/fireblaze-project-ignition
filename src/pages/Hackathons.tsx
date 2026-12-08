import { useMemo } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Trophy,
  Users,
  ArrowRight,
  Rocket,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
  ChevronRight,
} from 'lucide-react'
import { TrophySculpture } from '@/components/three/TrophySculpture'
import { GlassButton } from '@/components/ui/GlassButton'
import { Countdown } from '@/components/ui/Countdown'
import {
  BlazePanel,
  Chip,
  GlassCard,
  SampleBadge,
  SectionHeading,
  Stat,
} from '@/components/ui/primitives'
import { HACKATHONS, type Hackathon } from '@/data/fireblaze'
import { cn } from '@/lib/cn'

const STATUS: Record<Hackathon['status'], { label: string; tone: string }> = {
  upcoming: { label: 'Registration open', tone: 'text-[#7ddc9a] border-[rgba(125,220,154,.35)] bg-[rgba(125,220,154,.1)]' },
  active: { label: 'In progress', tone: 'text-[#ffb16b] border-[rgba(255,177,107,.35)] bg-[rgba(255,177,107,.12)]' },
  past: { label: 'Concluded', tone: 'text-3 border-[var(--hairline-strong)] bg-[var(--hairline)]' },
}

export default function Hackathons() {
  const featured = HACKATHONS[0]
  // Sample target: a fixed future window so the countdown is always meaningful.
  const target = useMemo(() => Date.now() + 21 * 86400000, [])

  return (
    <div className="flex flex-col gap-8 pt-2">
      {/* header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Compete · Fireblaze Tech League"
          title="The Hackathon Arena"
          sub="A judged build week followed by a demo day — briefs drawn from real problems in health, logistics and agriculture."
        />
        <SampleBadge label="Schedule is sample data" />
      </div>

      {/* hero banner */}
      <BlazePanel className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_110%_at_85%_-10%,rgba(255,129,40,.28),transparent_60%)]" />
        <div className="relative grid items-center gap-2 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em]',
                  STATUS[featured.status].tone,
                )}
              >
                {STATUS[featured.status].label}
              </span>
              <Chip tone="blaze">{featured.season}</Chip>
            </div>

            <h1 className="mt-4 font-display text-[clamp(1.75rem,6.4vw,3rem)] font-bold leading-[1.02] tracking-[-0.035em] text-sculpt">
              {featured.theme}
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-2">{featured.problem}</p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Countdown target={target} />
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <NavLink to={`/hackathons/${featured.id}`}>
                <GlassButton size="lg" iconLeft={<Rocket size={16} />}>
                  Enter the arena
                </GlassButton>
              </NavLink>
              <a href="#seasons">
                <GlassButton size="lg" variant="secondary" iconRight={<ArrowRight size={16} />}>
                  Past seasons
                </GlassButton>
              </a>
            </div>

            <div className="mt-7 grid max-w-lg grid-cols-2 gap-5 border-t border-[var(--hairline)] pt-5 sm:grid-cols-4">
              <Stat value={featured.teamSize} label="Team size" />
              <Stat value={featured.duration.split('·')[0].trim()} label="Build window" />
              <Stat value="8.5h" label="Finals" />
              <Stat value="Hybrid" label="Format" />
            </div>
          </motion.div>

          <div className="relative order-first h-[260px] sm:h-[340px] lg:order-none lg:h-[460px]">
            <TrophySculpture className="h-full w-full" />
          </div>
        </div>
      </BlazePanel>

      {/* format strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: 'One brief, real constraints',
            body: 'Every season poses a problem drawn from healthcare, logistics, mining or agriculture — judged on the working prototype.',
          },
          {
            icon: Users,
            title: 'Teams of 2 to 4',
            body: 'Form a team, split the build, and present together on demo day in front of a faculty and industry panel.',
          },
          {
            icon: Trophy,
            title: 'Outcome that lasts',
            body: 'Certificates, faculty mentorship and a fair shot at the internship track — never a fabricated placement guarantee.',
          },
        ].map((f) => {
          const Icon = f.icon
          return (
            <GlassCard key={f.title} className="p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--hairline)] text-[#ff9d4d]">
                <Icon size={19} />
              </span>
              <h3 className="mt-3.5 font-display text-[15px] font-bold text-1">{f.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-2">{f.body}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* seasons */}
      <div id="seasons" className="flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Tech League" title="Seasons" />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-3 sm:block">
            {HACKATHONS.length} editions
          </span>
        </div>

        <div className="flex flex-col gap-3.5">
          {HACKATHONS.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <NavLink
                to={`/hackathons/${h.id}`}
                className="glass edge-light group flex flex-col gap-4 rounded-3xl p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--hairline-strong)] sm:flex-row sm:items-center"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
                  <Trophy size={24} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Chip tone="muted">{h.season}</Chip>
                    <span
                      className={cn(
                        'rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em]',
                        STATUS[h.status].tone,
                      )}
                    >
                      {STATUS[h.status].label}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-[16.5px] font-bold tracking-[-0.01em] text-1">
                    {h.theme}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-3">
                    <span className="inline-flex items-center gap-1">
                      <Users size={12} /> {h.teamSize}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} /> {h.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {h.location}
                    </span>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-[#ff9d4d]">
                  {h.status === 'past' ? 'Review' : 'Open'}
                  <ChevronRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
              </NavLink>
            </motion.div>
          ))}
        </div>
      </div>

      <GlassCard className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-start gap-3">
          <Sparkles size={18} className="mt-0.5 shrink-0 text-[#ff9d4d]" />
          <p className="max-w-2xl text-[12.5px] leading-relaxed text-2">
            The Tech League is a real Fireblaze format. Season dates, team counts and standings shown
            in this prototype are clearly-labelled samples so nothing is presented as an official
            figure.
          </p>
        </div>
        <a href="https://fireblazeaischool.in/tech-league/" target="_blank" rel="noreferrer noopener">
          <GlassButton variant="secondary" size="sm" iconRight={<ArrowRight size={14} />}>
            Official Tech League
          </GlassButton>
        </a>
      </GlassCard>
    </div>
  )
}
