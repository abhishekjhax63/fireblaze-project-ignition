import type { ElementType, ReactNode } from 'react'
import { cn, seedIndex } from '@/lib/cn'

/* ---------------------------------------------------------- GlassCard */
export function GlassCard({
  children,
  className,
  interactive,
  strong,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
  strong?: boolean
  as?: ElementType
}) {
  return (
    <Tag
      className={cn(
        strong ? 'glass-strong' : 'glass',
        'edge-light relative overflow-hidden rounded-3xl',
        interactive &&
          'transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--hairline-strong)]',
        className,
      )}
    >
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
    blaze: 'bg-[rgba(255,129,40,.14)] text-[#ffb16b] border-[rgba(255,129,40,.3)]',
    outline: 'bg-transparent text-2 border-[var(--hairline-strong)]',
    muted: 'bg-[var(--hairline)] text-3 border-transparent',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em]',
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
    <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(255,129,40,.3)] bg-[rgba(255,129,40,.1)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ffb16b]">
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
  return (
    <div
      className={cn('h-1.5 w-full overflow-hidden rounded-full bg-[var(--hairline-strong)]', className)}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          'h-full rounded-full transition-[width] duration-700 ease-out',
          tone === 'blaze'
            ? 'bg-[linear-gradient(90deg,#FFB16B,#FF8128)]'
            : 'bg-[var(--text-1)]',
        )}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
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
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--hairline-strong)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          className="transition-[stroke-dasharray] duration-700"
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFB16B" />
            <stop offset="100%" stopColor="#E85D16" />
          </linearGradient>
        </defs>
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
    <div className={cn(align === 'center' && 'text-center mx-auto max-w-2xl', 'max-w-3xl', className)}>
      {eyebrow && (
        <div
          className={cn(
            'mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-[#ff8128]',
            align === 'center' && 'justify-center',
          )}
        >
          <span className="h-px w-6 bg-[rgba(255,129,40,.5)]" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-[clamp(1.6rem,5.4vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.02em] text-1">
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
      <div className="font-display text-2xl font-bold tracking-[-0.02em] text-1 sm:text-3xl">{value}</div>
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
  ['#FF8128', '#E85D16'],
  ['#FFB16B', '#FF8128'],
  ['#E85D16', '#7a2e08'],
  ['#FFC79A', '#E85D16'],
  ['#FF8128', '#101010'],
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
        'inline-grid shrink-0 place-items-center rounded-full font-display font-bold text-[#1a0d02]',
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(140deg, ${a}, ${b})`,
      }}
      aria-hidden
    >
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
        'inline-flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--glass-bg)] p-1',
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
                ? 'bg-[linear-gradient(180deg,#FFB16B,#FF8128_60%,#E85D16)] text-[#1a0d02] shadow-[0_8px_20px_-10px_rgba(255,129,40,.8)]'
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
