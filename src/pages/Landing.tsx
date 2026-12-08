import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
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
import { HeroSculpture } from '@/components/three/HeroSculpture'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { GlassButton } from '@/components/ui/GlassButton'
import { Chip, GlassCard, SampleBadge, SectionHeading, Stat, BlazePanel } from '@/components/ui/primitives'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Footer } from '@/components/layout/Footer'
import { CourseCard } from '@/components/cards/CourseCard'
import { COMPANY_STATS as STATS, COURSES } from '@/data/fireblaze'
import { BRAND, JOURNEY } from '@/lib/brand'
import { useTheme } from '@/store/theme'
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
        solid
          ? 'border-b border-[var(--hairline)] bg-[color-mix(in_srgb,var(--canvas)_72%,transparent)] backdrop-blur-xl'
          : '',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2.5" aria-label="Fireblaze">
          <FireblazeMark size={30} plate="transparent" />
          <span className="font-display text-[14px] font-bold tracking-[0.16em] text-1">
            FIREBLAZE
          </span>
        </NavLink>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Marketing">
          {[
            { href: '#worlds', label: 'Worlds' },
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

/** Frames the sculpture so it reads as the hero object on phones too. */
function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

function useSculptureZoom() {
  const isPhone = useMediaQuery('(max-width: 639px)')
  const isTablet = useMediaQuery('(max-width: 1023px)')
  return isPhone ? 1.95 : isTablet ? 1.6 : 1
}

function CinematicHero() {
  const reduce = useTheme((s) => s.reducedMotion)
  const zoom = useSculptureZoom()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '38%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden lg:h-[100svh]"
      aria-label="Fireblaze — Ignite your potential"
    >
      {/* Layer 1 — deep environment wash */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_-10%,var(--env-1),transparent_58%),radial-gradient(90%_80%_at_80%_110%,var(--env-2),transparent_60%)]"
      />
      {/* Layer 2 — architectural glass panels */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {[14, 38, 64, 86].map((left, i) => (
          <div
            key={left}
            className="arch-glass absolute -top-1/4 h-[150%] w-[10vw] opacity-40"
            style={{ left: `${left}%`, transform: `rotate(${i % 2 ? 6 : -6}deg)` }}
          />
        ))}
      </div>

      {/* Layer 3 — decorative typography BEHIND the sculpture */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        <span
          className="select-none font-display text-[30vw] font-bold leading-none tracking-[-0.04em] text-transparent opacity-[0.055]"
          style={{ WebkitTextStroke: '1.5px var(--text-1)' }}
        >
          IGNITE
        </span>
      </div>

      {/* Layer 4 — the sculpture. On mobile it sits above the interface
          typography (no overlap); on desktop it becomes a full-bleed
          cinematic backdrop behind the text. */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none relative z-0 mt-[4svh] h-[38svh] w-full shrink-0 sm:h-[42svh] lg:absolute lg:inset-0 lg:mt-0 lg:h-full"
      >
        <HeroSculpture className="h-full w-full" reduce={reduce} zoom={zoom} />
      </motion.div>

      {/* readability gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-[linear-gradient(180deg,transparent,color-mix(in_srgb,var(--canvas)_88%,transparent))] sm:h-[62%] lg:h-[55%]"
      />

      {/* Layer 5 — interface typography. Flows under the sculpture on
          mobile; pinned to the baseline of the cinema frame on desktop. */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-4 pb-20 sm:px-6 sm:pb-20 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-24"
      >
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2"
            >
              <Chip tone="blaze">
                <Sparkles size={12} /> Independent redesign concept
              </Chip>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-3">
                {BRAND.wordmark} · {BRAND.tagline}
              </span>
            </motion.div>

            <h1 className="mt-4 font-display font-bold leading-[0.9] tracking-[-0.045em]">
              <motion.span
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(2.6rem,12vw,7rem)] text-sculpt"
              >
                IGNITE
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 block text-[clamp(1.4rem,5.4vw,3rem)] text-2"
              >
                your <span className="text-molten">potential.</span>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-2 sm:text-[16px]"
            >
              {BRAND.support}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <NavLink to="/dashboard">
                <GlassButton size="lg" iconRight={<ArrowRight size={17} />}>
                  Start Your Journey
                </GlassButton>
              </NavLink>
              <a href="#worlds">
                <GlassButton size="lg" variant="secondary" iconLeft={<Play size={15} />}>
                  Explore Fireblaze
                </GlassButton>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="hidden flex-col gap-2.5 lg:flex"
          >
            {[
              { icon: ShieldCheck, t: 'Mobile-first prototype' },
              { icon: Sparkles, t: 'Demo data — never official systems' },
              { icon: Trophy, t: 'Learn · Build · Compete · Connect · Grow' },
            ].map(({ icon: Icon, t }) => (
              <div
                key={t}
                className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-[12.5px] text-2"
              >
                <Icon size={15} className="shrink-0 text-[#ff9d4d]" />
                {t}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* scroll hint */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.34em] text-3">Scroll</span>
        <span className="h-8 w-px bg-[linear-gradient(180deg,var(--text-3),transparent)]" />
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- five worlds */
const WORLDS = [
  {
    title: 'Learn',
    icon: GraduationCap,
    stake: 'Knowledge',
    blurb:
      'A transparent glass knowledge structure — structured programs, learning paths and the symbols of the craft you are here to master.',
  },
  {
    title: 'Build',
    icon: TrendingUp,
    stake: 'Skills',
    blurb:
      'A futuristic creative workspace where concepts become artefacts: capstones, project interfaces and floating code panels.',
  },
  {
    title: 'Compete',
    icon: Swords,
    stake: 'Consistency',
    blurb:
      'A cinematic competition arena — daily challenges, the monthly Tech League brief, a trophy and a deadline that means something.',
  },
  {
    title: 'Connect',
    icon: Users,
    stake: 'Community',
    blurb:
      'A living network of students and campuses. Your work in front of people who can hire you, learn with you and build alongside you.',
  },
  {
    title: 'Grow',
    icon: Trophy,
    stake: 'Achievements',
    blurb:
      'A sculptural ascending progression system — from Spark to Fireblaze Elite — with achievements tied to real milestones.',
  },
]

function FiveWorlds() {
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
    <section id="worlds" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Five blocks · five worlds"
        title={
          <>
            The five blocks are not decoration.
            <br />
            They are five worlds.
          </>
        }
        sub="As you scroll past the hero, the assembled sculpture separates into its original components — and each one becomes a world inside the Fireblaze experience."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]">
        {/* sticky sculpture that lights one block per world */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <BlazePanel className="relative mx-auto grid max-w-sm place-items-center p-10">
            <div className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.28em] text-3">
              World {String(active + 1).padStart(2, '0')} / 05
            </div>
            <motion.div
              animate={{ scale: 1 + active * 0.012, rotate: (active - 2) * 1.5 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="relative"
            >
              <div className="absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.5),transparent_70%)] blur-3xl" />
              <FireblazeMark
                size={210}
                plate="transparent"
                tile="#FF8128"
                active={[JOURNEY[active]]}
                spread={1}
                focus={active}
              />
            </motion.div>
            <div className="mt-8 text-center">
              <div className="font-display text-3xl font-bold tracking-[-0.03em] text-1">
                {WORLDS[active].title}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.28em] text-[#ff9d4d]">
                Block {active + 1} · {WORLDS[active].stake}
              </div>
            </div>
            <div className="mt-6 flex gap-1.5">
              {WORLDS.map((w, i) => (
                <span
                  key={w.title}
                  className={cn(
                    'h-1 rounded-full transition-all duration-500',
                    i === active ? 'w-8 bg-[#ff8128]' : 'w-3 bg-[var(--hairline-strong)]',
                  )}
                />
              ))}
            </div>
          </BlazePanel>
        </div>

        {/* the worlds */}
        <div className="flex flex-col gap-5">
          {WORLDS.map((w, i) => {
            const Icon = w.icon
            const on = i === active
            return (
              <div
                key={w.title}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el
                }}
                className={cn(
                  'glass relative overflow-hidden rounded-[1.75rem] p-6 transition-[transform,opacity,border-color] duration-500 sm:p-8',
                  on
                    ? '-translate-x-0 border-[rgba(255,129,40,.4)] opacity-100 lg:translate-x-3'
                    : 'opacity-60',
                )}
              >
                <span
                  aria-hidden
                  className="absolute -right-4 -top-6 select-none font-display text-[7rem] font-bold leading-none text-[var(--text-1)] opacity-[0.05]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="relative flex items-start gap-5">
                  <span
                    className={cn(
                      'grid h-14 w-14 shrink-0 place-items-center rounded-2xl border transition-all duration-500',
                      on
                        ? 'border-[rgba(255,255,255,.4)] bg-[linear-gradient(180deg,#FFD9B3,#FF8128_55%,#E85D16)] text-[#2a1405] shadow-[0_14px_30px_-12px_rgba(255,129,40,.9)]'
                        : 'border-[var(--hairline)] bg-[var(--glass-bg)] text-2',
                    )}
                  >
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] text-1">
                      {w.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-2">{w.blurb}</p>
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
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <BlazePanel className="p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading
            eyebrow="Verified from public Fireblaze sources"
            title="A real training ecosystem, not a mock-up"
            className="max-w-xl"
          />
          <SampleBadge label="Public figures" />
        </div>
        <div className="mt-9 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s) => (
            <Stat key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
        <p className="mt-6 text-[11.5px] text-3">
          Figures reported on fireblazeaischool.in. {STATS.length} indicators shown. No
          projected or invented metrics are used anywhere in this concept.
        </p>
      </BlazePanel>
    </section>
  )
}

/* ---------------------------------------------------------- programs */
function Programs() {
  const featured = [COURSES[0], COURSES[1], COURSES[5], COURSES[4]]
  return (
    <section id="programs" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6">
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
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
    <section id="compete" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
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
            <a
              href="https://fireblazeaischool.in/tech-league/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <GlassButton variant="secondary">Official Tech League</GlassButton>
            </a>
          </div>
        </div>

        <BlazePanel className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFD9B3,#FF8128_55%,#E85D16)] text-[#2a1405] shadow-[0_12px_26px_-12px_rgba(255,129,40,.9)]">
                <Trophy size={18} />
              </span>
              <div>
                <div className="font-display text-[15px] font-bold text-1">Tech League</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
                  Season format
                </div>
              </div>
            </div>
            <SampleBadge label="Sample schedule" />
          </div>
          <div className="mt-6 flex flex-col gap-4">
            {['Registrations', 'Problem statement', 'Build week', 'Demo day'].map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-[var(--hairline-strong)] font-mono text-[11px] text-2">
                  {i + 1}
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--hairline-strong)]">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#FFB16B,#E85D16)] shadow-[0_0_12px_rgba(255,129,40,.7)]"
                    style={{ width: `${25 * (i + 1)}%` }}
                  />
                </div>
                <span className="w-28 text-right text-[12px] text-2">{s}</span>
              </div>
            ))}
          </div>
        </BlazePanel>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- campusx */
function CampusX() {
  return (
    <section id="campus" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6">
      <GlassCard shape="plate" className="p-0">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-10">
            <Chip tone="blaze">
              <Network size={12} /> CampusX Ambassadors
            </Chip>
            <h2 className="mt-4 font-display text-[clamp(1.5rem,5vw,2.3rem)] font-bold leading-[1.06] tracking-[-0.025em] text-1 text-sculpt">
              Build your campus. Lead the next generation.
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-2">
              Bring AI, technology and real-world learning to your college. Open to students across
              India — no application fee, any branch of study.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { v: '2–3 hrs', l: 'a week' },
                { v: '6 months', l: 'building' },
                { v: 'Certificate', l: 'on completion' },
                { v: '₹10,000', l: 'courses, 100% off' },
              ].map((s) => (
                <Stat key={s.l} value={s.v} label={s.l} />
              ))}
            </div>
            <div className="mt-8">
              <NavLink to="/campusx">
                <GlassButton iconRight={<ArrowRight size={16} />}>Open Command Center</GlassButton>
              </NavLink>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden border-t border-[var(--hairline)] bg-[radial-gradient(120%_120%_at_80%_0%,rgba(255,129,40,.3),transparent_60%)] lg:border-l lg:border-t-0">
            <div className="absolute inset-0 grid place-items-center p-8">
              <div className="relative grid h-48 w-full max-w-xs grid-cols-3 gap-2.5 [perspective:800px]">
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.7, rotateX: -20 }}
                    whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 200 }}
                    className="glass rounded-xl"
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
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <BlazePanel className="relative overflow-hidden p-8 text-center sm:p-16">
        <div className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.4),transparent_70%)] blur-3xl" />
        <div className="relative">
          <FireblazeMark size={54} className="mx-auto" plate="transparent" />
          <h2 className="mt-6 font-display text-[clamp(1.6rem,6vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-1 text-sculpt">
            The complete product experience is behind this button.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[14.5px] text-2">
            Dashboard, learning paths, hackathon arena, community, achievements and the executive
            case study — all interactive, all mobile-first.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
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
      </BlazePanel>
    </section>
  )
}

export default function Landing() {
  return (
    <div className="grain relative">
      <PublicNav />
      <CinematicHero />
      <FiveWorlds />
      <Proof />
      <Programs />
      <Compete />
      <CampusX />
      <CTA />
      <Footer />
    </div>
  )
}
