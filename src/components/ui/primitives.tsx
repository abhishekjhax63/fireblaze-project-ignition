import type { ElementType, ReactNode } from 'react'
import { cn, seedIndex } from '@/lib/cn'

/* ---------------------------------------------------------- GlassCard */
type Shape = 'panel' | 'plate' | 'capsule'

const SHAPES: Record<Shape, string> = {
  panel: 'rounded-3xl',
  // asymmetric editorial plate — one soft-cut corner
  plate: 'rounded-[2rem] [border-bottom-right-radius:0.6rem]',
  capsule: 'rounded-full',
}

export function GlassCard({
  children,
  className,
  interactive,
  strong,
  shape = 'panel',
  sheen = true,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
  strong?: boolean
  shape?: Shape
  /** travelling specular streak across the surface */
  sheen?: boolean
  as?: ElementType
}) {
  return (
    <Tag
      className={cn(
        strong ? 'glass-strong' : 'glass',
        'group/blaze relative overflow-hidden',
        SHAPES[shape],
        interactive &&
          'transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--hairline-strong)]',
        className,
      )}
    >
      {/* travelling specular streak — reads as light moving over glass */}
      {sheen && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/3 -z-10 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--glass-highlight)_60%,transparent),transparent)] opacity-0 transition-opacity duration-300 group-hover/blaze:opacity-100 group-hover/blaze:animate-[light-sweep_1.6s_ease-out]"
        />
      )}
      {children}
    </Tag>
  )
}

/* ---------------------------------------------------------- BlazePanel
   Asymmetric editorial information plate with a molten top channel. */
export function BlazePanel({
  children,
  className,
  molten = true,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  molten?: boolean
  as?: ElementType
}) {
  return (
    <Tag className={cn('blaze-plate overflow-hidden', molten && 'molten-channel', className)}>
      {children}
    </Tag>
  )
}

/* ---------------------------------------------------------- Chip / Tag */
export function Chip({
  children,
  className,
  tone = 'default',
}: {
  children: ReactNode
  className?: string
  tone?: 'default' | 'blaze' | 'outline' | 'muted'
}) {
  const tones = {
    default: 'bg-[var(--glass-bg)] text-2 border-[var(--glass-border)]',
    blaze:
      'bg-[linear-gradient(180deg,rgba(255,194,138,.20),rgba(255,69,0,.10))] text-[var(--accent-ink)] border-[rgba(255,121,31,.34)]',
    outline: 'bg-transparent text-2 border-[var(--hairline-strong)]',
    muted: 'bg-[var(--hairline)] text-3 border-transparent',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] backdrop-blur-sm',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Clearly-labelled marker for prototype / sample data (no fabricated claims). */
export function SampleBadge({ label = 'Sample data' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(255,121,31,.3)] bg-[rgba(255,121,31,.1)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-ink)]">
      {label}
    </span>
  )
}

/* ---------------------------------------------------------- Progress */
export function Progress({
  value,
  className,
  tone = 'blaze',
}: {
  value: number
  className?: string
  tone?: 'blaze' | 'crystal'
}) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div
      className={cn(
        'relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--hairline-strong)]',
        className,
      )}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          'relative h-full rounded-full transition-[width] duration-700 ease-out',
          tone === 'blaze'
            ? 'bg-[linear-gradient(90deg,#FF791F,#FF4500)] shadow-[0_0_12px_rgba(255,121,31,.55)]'
            : 'bg-[var(--text-1)]',
        )}
        style={{ width: `${pct}%` }}
      >
        {tone === 'blaze' && (
          <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#ffc28a] shadow-[0_0_12px_3px_rgba(255,121,31,.9)]" />
        )}
      </div>
    </div>
  )
}

export function Ring({
  value,
  size = 64,
  stroke = 6,
  children,
}: {
  value: number
  size?: number
  stroke?: number
  children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const dash = (c * Math.max(0, Math.min(100, value))) / 100
  return (
    <div
      className="relative inline-grid place-items-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90 overflow-visible">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFC28A" />
            <stop offset="55%" stopColor="#FF791F" />
            <stop offset="100%" stopColor="#FF4500" />
          </linearGradient>
          <filter id="ringGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--hairline-strong)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          filter="url(#ringGlow)"
          className="transition-[stroke-dasharray] duration-700"
        />
      </svg>
      <span className="absolute grid place-items-center">{children}</span>
    </div>
  )
}

/* ---------------------------------------------------------- Section heading */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = 'left',
  className,
}: {
  eyebrow?: string
  title: ReactNode
  sub?: ReactNode
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div
      className={cn(
        align === 'center' && 'mx-auto max-w-2xl text-center',
        'max-w-3xl',
        className,
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--accent-ink)]',
            align === 'center' && 'justify-center',
          )}
        >
          <span className="h-px w-6 bg-[linear-gradient(90deg,transparent,#ff791f)]" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-[clamp(1.6rem,5.4vw,2.6rem)] font-bold leading-[1.06] tracking-[-0.025em] text-1 text-sculpt">
        {title}
      </h2>
      {sub && <p className="mt-3 text-[15px] leading-relaxed text-2 sm:text-base">{sub}</p>}
    </div>
  )
}

/* ---------------------------------------------------------- Stat */
export function Stat({
  value,
  label,
  className,
}: {
  value: ReactNode
  label: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div className="font-display text-2xl font-bold tracking-[-0.02em] text-1 sm:text-3xl">
        {value}
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-3">{label}</div>
    </div>
  )
}

/* ---------------------------------------------------------- Skeleton */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-2xl bg-[linear-gradient(90deg,var(--hairline),var(--hairline-strong),var(--hairline))] bg-[length:200%_100%]',
        className,
      )}
    />
  )
}

/* ---------------------------------------------------------- Avatar */
const AVATAR_TONES = [
  ['#FF791F', '#B3300A'],
  ['#FFC28A', '#FF791F'],
  ['#FF4500', '#7A2408'],
  ['#FFC28A', '#FF4500'],
  ['#FF9E4A', '#5A1D05'],
]

export function Avatar({
  seed,
  name,
  size = 40,
  className,
}: {
  seed: string
  name: string
  size?: number
  className?: string
}) {
  const [a, b] = AVATAR_TONES[seedIndex(seed, AVATAR_TONES.length)]
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
  return (
    <span
      className={cn(
        'relative inline-grid shrink-0 place-items-center rounded-full font-display font-bold text-[#1a0d02]',
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(140deg, ${a}, ${b})`,
        boxShadow: `0 0 0 1px rgba(255,255,255,.28) inset, 0 6px 16px -8px ${a}`,
      }}
      aria-hidden
    >
      {/* crystal rim */}
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" />
      {initials}
    </span>
  )
}

/* ---------------------------------------------------------- Segmented control */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
  size = 'md',
}: {
  options: { value: T; label: string; icon?: ReactNode }[]
  value: T
  onChange: (v: T) => void
  className?: string
  size?: 'sm' | 'md'
}) {
  return (
    <div
      className={cn(
        'glass inline-flex items-center gap-1 rounded-full p-1',
        className,
      )}
      role="tablist"
    >
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full font-semibold transition-all duration-300',
              size === 'sm' ? 'px-3 py-1.5 text-[12px]' : 'px-4 py-2 text-[13px]',
              active
                ? 'bg-[linear-gradient(180deg,#FFC28A,#FF791F_52%,#FF4500)] text-[#1a0d02] shadow-[0_1px_0_rgba(255,255,255,.45)_inset,0_-2px_6px_rgba(150,60,0,.4)_inset,0_10px_24px_-12px_rgba(255,121,31,.9)]'
                : 'text-2 hover:text-1',
            )}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn('h-px w-full bg-[var(--hairline)]', className)} />
}
