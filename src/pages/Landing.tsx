import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Trophy,
  Network,
  GraduationCap,
  Swords,
  Users,
  TrendingUp,
  Play,
} from 'lucide-react'
import { HeroEmblem } from '@/components/three/HeroEmblem'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { GlassButton } from '@/components/ui/GlassButton'
import { Chip, GlassCard, SampleBadge, SectionHeading, Stat } from '@/components/ui/primitives'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Footer } from '@/components/layout/Footer'
import { CourseCard } from '@/components/cards/CourseCard'
import { COMPANY_STATS as STATS, COURSES } from '@/data/fireblaze'
import { BRAND, JOURNEY } from '@/lib/brand'
import { cn } from '@/lib/cn'

/* ---------------------------------------------------------- public nav */
function PublicNav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header
      className={cn(
        'safe-top fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid ? 'border-b border-[var(--hairline)] bg-[color-mix(in_srgb,var(--canvas)_78%,transparent)] backdrop-blur-xl' : '',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2.5" aria-label="Fireblaze">
          <FireblazeMark size={32} />
          <span className="font-display text-[14px] font-bold tracking-[0.16em] text-1">
            FIREBLAZE
          </span>
        </NavLink>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Marketing">
          {[
            { href: '#journey', label: 'Journey' },
            { href: '#programs', label: 'Programs' },
            { href: '#compete', label: 'Compete' },
            { href: '#campus', label: 'CampusX' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-2 transition-colors hover:text-1"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <NavLink to="/dashboard" className="hidden sm:block">
            <GlassButton size="sm" iconRight={<ArrowRight size={14} />}>
              Enter platform
            </GlassButton>
          </NavLink>
        </div>
      </div>
    </header>
  )
}

/* ---------------------------------------------------------- hero */
function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Chip tone="blaze">
              <Sparkles size={12} /> Independent redesign concept
            </Chip>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[clamp(2.1rem,8.4vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.035em] text-1"
          >
            Don&apos;t Just Learn.
            <br />
            <span className="text-molten">Ignite Your Potential.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-2 sm:text-[16.5px]"
          >
            {BRAND.support}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <NavLink to="/dashboard">
              <GlassButton size="lg" iconRight={<ArrowRight size={17} />}>
                Start Your Journey
              </GlassButton>
            </NavLink>
            <a href="#journey">
              <GlassButton size="lg" variant="secondary" iconLeft={<Play size={15} />}>
                Explore Fireblaze
              </GlassButton>
            </a>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-3">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#ff9d4d]" /> Mobile-first prototype
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={13} className="text-[#ff9d4d]" /> Demo data, not official systems
            </span>
          </div>
        </div>

        {/* interactive emblem */}
        <div className="relative">
          <div className="glass edge-light relative overflow-hidden rounded-[2rem] p-2">
            <HeroEmblem className="h-[clamp(280px,46vw,420px)] w-full" />
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-2xl border border-[var(--hairline)] bg-[var(--glass-bg)] px-3 py-2 backdrop-blur">
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-3">
                Five-block identity
              </div>
              <div className="font-display text-[12px] font-semibold text-1">
                The mark, as a physical object
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- journey scroll */
const JOURNEY_COPY = [
  { title: 'Learn', icon: GraduationCap, blurb: 'Structured programs and self-paced courses built around projects — from Excel and SQL through to Machine Learning.', stake: 'Knowledge' },
  { title: 'Build', icon: TrendingUp, blurb: 'Capstones and guided builds turn concepts into artefacts you can put in front of an interviewer.', stake: 'Skills' },
  { title: 'Compete', icon: Swords, blurb: 'Daily challenges and the monthly Tech League brief give every skill a deadline and a judge.', stake: 'Consistency' },
  { title: 'Connect', icon: Users, blurb: 'A professional community and a campus ambassador network that puts your work in front of people.', stake: 'Community' },
  { title: 'Grow', icon: Trophy, blurb: 'A visible progression from Spark to Fireblaze Elite, with achievements tied to real milestones.', stake: 'Achievements' },
]

function JourneyScroll() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i)
            setActive(i)
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    refs.current.forEach((r) => r && io.observe(r))
    return () => io.disconnect()
  }, [])

  return (
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="One identity, five stages"
        title={
          <>
            The five blocks are not decoration.
            <br />
            They are the student journey.
          </>
        }
        sub="As you scroll, the assembled mark separates into the five stages of the Fireblaze experience — and becomes the progression system across the whole platform."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass edge-light relative mx-auto grid max-w-sm place-items-center overflow-hidden rounded-[2rem] p-8">
            <motion.div
              animate={{ scale: 1 + active * 0.01 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="relative"
            >
              <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.4),transparent_70%)] blur-2xl" />
              <FireblazeMark size={200} active={[JOURNEY[active]]} />
            </motion.div>
            <div className="mt-6 text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-3">
                Stage {active + 1} of 5
              </div>
              <div className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-1">
                {JOURNEY_COPY[active].title}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {JOURNEY_COPY.map((s, i) => {
            const Icon = s.icon
            const on = i === active
            return (
              <div
                key={s.title}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el
                }}
                className={cn(
                  'glass edge-light rounded-3xl p-5 transition-[transform,opacity,border-color] duration-500 sm:p-6',
                  on ? 'border-[rgba(255,129,40,.4)] opacity-100' : 'opacity-70',
                )}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      'grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-colors',
                      on
                        ? 'bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]'
                        : 'bg-[var(--hairline)] text-2',
                    )}
                  >
                    <Icon size={19} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-[17px] font-bold tracking-[-0.01em] text-1">
                        {s.title}
                      </h3>
                      <Chip tone="muted">Block {i + 1} · {s.stake}</Chip>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-2">{s.blurb}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- stats */
function Proof() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <GlassCard className="p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading
            eyebrow="Verified from public Fireblaze sources"
            title="A real training ecosystem, not a mock-up"
            className="max-w-xl"
          />
          <SampleBadge label="Public figures" />
        </div>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
        <p className="mt-6 text-[11.5px] text-3">
          Figures reported on fireblazeaischool.in. {STATS.length} indicators shown. No
          projected or invented metrics are used anywhere in this concept.
        </p>
      </GlassCard>
    </section>
  )
}

/* ---------------------------------------------------------- programs */
function Programs() {
  const featured = [COURSES[0], COURSES[1], COURSES[5], COURSES[4]]
  return (
    <section id="programs" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Career programs"
          title="Paths that lead somewhere"
          sub="Verified Fireblaze AI School career programs, presented with clearer structure, outcomes and progression."
        />
        <NavLink to="/learn">
          <GlassButton variant="secondary" iconRight={<ArrowRight size={15} />}>
            All programs
          </GlassButton>
        </NavLink>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- compete */
function Compete() {
  return (
    <section id="compete" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Hackathon Arena"
            title="A monthly AI build competition"
            sub="Fireblaze Tech League takes one real industry problem per season and gives student teams 21 days to build a working AI solution, ending in a judged demo day."
          />
          <ul className="mt-6 flex flex-col gap-3">
            {[
              'One industry problem statement per season',
              '21 days to design and build',
              'Full day of demos judged by working professionals',
              'Opens to students beyond Fireblaze from Season 6',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[13.5px] text-2">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#ff9d4d]" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <NavLink to="/hackathons">
              <GlassButton iconRight={<ArrowRight size={16} />}>Enter the Arena</GlassButton>
            </NavLink>
            <a href="https://fireblazeaischool.in/tech-league/" target="_blank" rel="noreferrer noopener">
              <GlassButton variant="secondary">Official Tech League</GlassButton>
            </a>
          </div>
        </div>

        <GlassCard className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
                <Trophy size={18} />
              </span>
              <div>
                <div className="font-display text-[14px] font-bold text-1">Tech League</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
                  Season format
                </div>
              </div>
            </div>
            <SampleBadge label="Sample schedule" />
          </div>
          <div className="mt-5 flex flex-col gap-3">
            {['Registrations', 'Problem statement', 'Build week', 'Demo day'].map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-[var(--hairline-strong)] font-mono text-[11px] text-2">
                  {i + 1}
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--hairline-strong)]">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#FFB16B,#E85D16)]"
                    style={{ width: `${25 * (i + 1)}%` }}
                  />
                </div>
                <span className="w-28 text-right text-[12px] text-2">{s}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- campusx */
function CampusX() {
  return (
    <section id="campus" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <GlassCard className="overflow-hidden p-0">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-9">
            <Chip tone="blaze">
              <Network size={12} /> CampusX Ambassadors
            </Chip>
            <h2 className="mt-4 font-display text-[clamp(1.5rem,5vw,2.2rem)] font-bold leading-[1.08] tracking-[-0.02em] text-1">
              Build your campus. Lead the next generation.
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-2">
              Bring AI, technology and real-world learning to your college. Open to students across
              India — no application fee, any branch of study.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { v: '2–3 hrs', l: 'a week' },
                { v: '6 months', l: 'building' },
                { v: 'Certificate', l: 'on completion' },
                { v: '₹10,000', l: 'courses, 100% off' },
              ].map((s) => (
                <Stat key={s.l} value={s.v} label={s.l} />
              ))}
            </div>
            <div className="mt-7">
              <NavLink to="/campusx">
                <GlassButton iconRight={<ArrowRight size={16} />}>Open Command Center</GlassButton>
              </NavLink>
            </div>
          </div>
          <div className="relative min-h-[260px] overflow-hidden border-t border-[var(--hairline)] bg-[radial-gradient(120%_120%_at_80%_0%,rgba(255,129,40,.28),transparent_60%)] lg:border-l lg:border-t-0">
            <div className="absolute inset-0 grid place-items-center p-8">
              <div className="relative grid h-44 w-full max-w-xs grid-cols-3 gap-2.5">
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 200 }}
                    className="rounded-xl border border-[var(--hairline)] bg-[var(--glass-bg)]"
                    style={{ opacity: 0.4 + (i % 4) * 0.18 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

/* ---------------------------------------------------------- CTA */
function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <GlassCard className="relative overflow-hidden p-8 text-center sm:p-14">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.35),transparent_70%)] blur-2xl" />
        <div className="relative">
          <FireblazeMark size={56} className="mx-auto" />
          <h2 className="mt-6 font-display text-[clamp(1.6rem,6vw,2.8rem)] font-bold leading-[1.06] tracking-[-0.03em] text-1">
            The complete product experience is behind this button.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[14.5px] text-2">
            Dashboard, learning paths, hackathon arena, community, achievements and the executive
            case study — all interactive, all mobile-first.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <NavLink to="/dashboard">
              <GlassButton size="lg" iconRight={<ArrowRight size={17} />}>
                Enter the platform
              </GlassButton>
            </NavLink>
            <NavLink to="/presentation">
              <GlassButton size="lg" variant="secondary">
                View case study
              </GlassButton>
            </NavLink>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

export default function Landing() {
  return (
    <div className="grain relative">
      <PublicNav />
      <Hero />
      <JourneyScroll />
      <Proof />
      <Programs />
      <Compete />
      <CampusX />
      <CTA />
      <Footer />
    </div>
  )
}
