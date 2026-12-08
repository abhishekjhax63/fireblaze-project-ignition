import { useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Trophy, Lock, Sparkles, CheckCircle2, Zap, Award } from 'lucide-react'
import { GlassCard, Progress, Ring, SampleBadge, SectionHeading, Stat } from '@/components/ui/primitives'
import { GlassButton } from '@/components/ui/GlassButton'
import { ACHIEVEMENTS, type Achievement } from '@/data/fireblaze'
import { LEVELS, LOGO_BLOCKS } from '@/lib/brand'
import { useApp } from '@/store/app'
import { cn } from '@/lib/cn'

/** Per-material gradient stops (light → base → shadow). */
const MATERIAL_STOPS: Record<string, [string, string, string]> = {
  Bronze: ['#EFC593', '#C08A5A', '#7E552B'],
  'Brushed metal': ['#FBFAF8', '#D7D2CC', '#938D85'],
  'Orange crystal': ['#FFD9B3', '#FF8128', '#B84A0C'],
  'Liquid gold': ['#FFF2CF', '#FFB16B', '#C27A22'],
  'Polished titanium': ['#EEF2F6', '#B9C2CC', '#6C7581'],
  'Illuminated obsidian': ['#4A4A50', '#18181C', '#000000'],
}

/* ------------------------------------------------------------
   A dimensional badge built from the same five-block geometry
   used everywhere else — the reward system is the brand.
   ------------------------------------------------------------ */
function BlazeBadge({
  tone,
  material,
  size = 108,
  locked,
  className,
}: {
  tone: string
  material: string
  size?: number
  locked?: boolean
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const [light, base, dark] = MATERIAL_STOPS[material] ?? [light2(tone), tone, '#3a2410']

  return (
    <svg
      viewBox="-10 -10 120 120"
      width={size}
      height={size}
      className={cn(locked && 'opacity-45 grayscale', className)}
      role="img"
      aria-label={`${material} badge`}
    >
      <defs>
        <linearGradient id={`face-${uid}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="52%" stopColor={base} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`plate-${uid}`}>
          <stop offset="0%" stopColor={light} stopOpacity="0.32" />
          <stop offset="100%" stopColor={base} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* plate */}
      <circle cx="50" cy="50" r="52" fill={`url(#plate-${uid})`} />
      <circle cx="50" cy="50" r="48" fill="none" stroke={base} strokeOpacity="0.35" strokeWidth="1.4" />

      {/* extruded blocks — shadow layer offset for depth */}
      {LOGO_BLOCKS.map((b) => (
        <rect
          key={`${b.id}-depth`}
          x={b.x + 3.2}
          y={b.y + 3.2}
          width={b.w}
          height={b.h}
          rx="2"
          fill="rgba(0,0,0,.42)"
        />
      ))}
      {LOGO_BLOCKS.map((b) => (
        <rect key={b.id} x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill={`url(#face-${uid})`} />
      ))}
      {LOGO_BLOCKS.map((b) => (
        <rect
          key={`${b.id}-hl`}
          x={b.x + 1}
          y={b.y + 1}
          width={b.w - 2}
          height={Math.max(2, b.h * 0.28)}
          rx="1.4"
          fill="#fff5ec"
          opacity="0.32"
        />
      ))}
    </svg>
  )
}

function light2(tone: string) {
  // naive lighten fallback for materials not in the map
  return tone === '#101010' ? '#4a4a50' : '#ffe4c8'
}

function levelFor(xp: number) {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  const next = LEVELS[idx + 1]
  const span = next ? next.min - LEVELS[idx].min : 1
  const into = xp - LEVELS[idx].min
  return { idx, next, pct: next ? (into / span) * 100 : 100 }
}

/**
 * A physical collectible in the gallery. Tilts toward the pointer like a
 * held object and plays a short cinematic burst when it unlocks.
 */
function BadgeCard({
  a,
  owned,
  onUnlock,
}: {
  a: Achievement
  owned: boolean
  onUnlock: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 220, damping: 20 })
  const sry = useSpring(ry, { stiffness: 220, damping: 20 })
  const rotateX = useTransform(srx, (v) => `${v}deg`)
  const rotateY = useTransform(sry, (v) => `${v}deg`)
  const [burst, setBurst] = useState(false)

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -14)
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 16)
  }
  function handleLeave() {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      style={{ perspective: 900 }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
        <GlassCard shape="plate" className="flex h-full flex-col items-center p-6 text-center">
          <div className="relative" style={{ transform: 'translateZ(38px)' }}>
            <BlazeBadge tone={a.tone} material={a.material} size={116} locked={!owned} />

            {/* cinematic unlock burst */}
            <AnimatePresence>
              {burst && (
                <>
                  <motion.span
                    initial={{ opacity: 0.9, scale: 0.3 }}
                    animate={{ opacity: 0, scale: 2.1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#ffb16b]"
                  />
                  <motion.span
                    initial={{ opacity: 0.7, scale: 0.2 }}
                    animate={{ opacity: 0, scale: 2.6 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.6),transparent_65%)]"
                  />
                </>
              )}
            </AnimatePresence>

            {!owned && (
              <span className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)] text-3">
                <Lock size={14} />
              </span>
            )}
            {owned && (
              <span className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full bg-[#7ddc9a] text-[#08301c]">
                <CheckCircle2 size={15} />
              </span>
            )}
          </div>

          <div className="mt-4 font-display text-[14.5px] font-bold text-1">{a.title}</div>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-3">
            {a.level} · {a.material}
          </div>
          <p className="mt-2.5 text-[12.5px] leading-relaxed text-2">{a.detail}</p>

          <div className="mt-auto w-full pt-4">
            {owned ? (
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#7ddc9a]">
                <Trophy size={14} /> Earned · +{a.xp} XP
              </div>
            ) : (
              <GlassButton
                size="sm"
                variant="secondary"
                full
                iconLeft={<Zap size={14} />}
                onClick={() => {
                  onUnlock()
                  setBurst(true)
                  window.setTimeout(() => setBurst(false), 1200)
                }}
              >
                Unlock (demo)
              </GlassButton>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default function Achievements() {
  const { xp, unlocked, unlock, addXp } = useApp()
  const lvl = useMemo(() => levelFor(xp), [xp])
  const current = LEVELS[lvl.idx]

  return (
    <div className="flex flex-col gap-8 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Grow"
          title="Blaze Reward System"
          sub="A proposed motivation layer: dimensional achievement badges milled from the five-block Fireblaze geometry, each cast in a distinct material."
        />
        <SampleBadge label="Proposed reward system" />
      </div>

      {/* current standing */}
      <GlassCard strong className="relative overflow-hidden p-6 sm:p-7">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_120%_at_85%_0%,rgba(255,129,40,.22),transparent_60%)]" />
        <div className="relative grid items-center gap-7 lg:grid-cols-[auto_1fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            className="mx-auto flex flex-col items-center gap-3"
          >
            <BlazeBadge tone={current.tone} material={current.material} size={168} />
            <div className="text-center">
              <div className="font-display text-lg font-bold text-1">{current.name}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
                {current.material}
              </div>
            </div>
          </motion.div>

          <div>
            <div className="flex items-center gap-2">
              <Award size={16} className="text-[#ff9d4d]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">
                Current standing
              </span>
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.4rem,5vw,2.1rem)] font-bold tracking-[-0.02em] text-1">
              {current.name} tier · {xp.toLocaleString()} XP
            </h2>
            {lvl.next ? (
              <p className="mt-1.5 text-[13.5px] text-2">
                {(lvl.next.min - xp).toLocaleString()} XP to reach{' '}
                <span className="font-semibold text-[#ff9d4d]">{lvl.next.name}</span>.
              </p>
            ) : (
              <p className="mt-1.5 text-[13.5px] text-2">You have reached the highest tier.</p>
            )}

            <div className="mt-5">
              <Progress value={lvl.pct} />
              <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                <span>{current.name}</span>
                <span>{lvl.next ? lvl.next.name : 'Max'}</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-5 border-t border-[var(--hairline)] pt-5">
              <Stat value={`${unlocked.length}/${ACHIEVEMENTS.length}`} label="Badges earned" />
              <Stat value={String(lvl.idx + 1)} label="Tier" />
              <Stat value={xp.toLocaleString()} label="Total XP" />
            </div>
          </div>
        </div>
      </GlassCard>

      {/* badge grid */}
      <div className="flex flex-col gap-5">
        <SectionHeading
          eyebrow="Gallery"
          title="The collectible cabinet"
          sub="Each badge is a physical object milled from the five-block Fireblaze geometry and cast in a distinct material. Move your pointer over one to inspect it."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const owned = unlocked.includes(a.id)
            return (
              <BadgeCard
                key={a.id}
                a={a}
                owned={owned}
                onUnlock={() => {
                  unlock(a.id)
                  addXp(a.xp)
                }}
              />
            )
          })}
        </div>
      </div>

      {/* level ladder */}
      <div className="flex flex-col gap-5">
        <SectionHeading eyebrow="Progression" title="The tier ladder" />
        <GlassCard className="p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEVELS.map((l, i) => {
              const reached = xp >= l.min
              return (
                <div
                  key={l.name}
                  className={cn(
                    'flex items-center gap-4 rounded-2xl border p-3.5',
                    i === lvl.idx
                      ? 'border-[rgba(255,129,40,.45)] bg-[rgba(255,129,40,.06)]'
                      : 'border-[var(--hairline)]',
                  )}
                >
                  <BlazeBadge tone={l.tone} material={l.material} size={52} locked={!reached} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[13.5px] font-semibold text-1">{l.name}</span>
                      {i === lvl.idx && (
                        <span className="rounded-full bg-[rgba(255,129,40,.16)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#ffb16b]">
                          You
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                      {l.material} · {l.min.toLocaleString()}+ XP
                    </div>
                  </div>
                  {reached && <CheckCircle2 size={15} className="shrink-0 text-[#7ddc9a]" />}
                </div>
              )
            })}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-5">
        <Sparkles size={18} className="shrink-0 text-[#ff9d4d]" />
        <p className="max-w-2xl text-[12.5px] leading-relaxed text-2">
          The entire reward system is a <span className="font-semibold text-1">proposed</span> concept.
          Badge unlocks here are demo interactions on sample data and are not an official Fireblaze
          programme.
        </p>
        <Ring value={lvl.pct} size={44} stroke={4}>
          <span className="font-mono text-[10px] text-1">{Math.round(lvl.pct)}</span>
        </Ring>
      </GlassCard>
    </div>
  )
}
