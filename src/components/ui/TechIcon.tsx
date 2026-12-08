import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/* ============================================================
   CUSTOM TECHNOLOGY ICON LIBRARY — §11
   A coherent set of sculptural, original glyphs. Each icon is a
   layered glass tile: ceramic core plate, chrome rim, orange
   internal illumination and a dimensional inner glyph. No stock
   illustrations and no emoji — every path is drawn here.
   ============================================================ */

export type TechKey =
  | 'ai'
  | 'python'
  | 'web'
  | 'data'
  | 'cloud'
  | 'ml'
  | 'hackathons'
  | 'community'
  | 'achievements'
  | 'career'

const GLYPHS: Record<TechKey, ReactNode> = {
  /* neural core — hexagonal shell + linked nodes */
  ai: (
    <>
      <path d="M12 3.2 18.8 7v8L12 18.8 5.2 15V7z" />
      <circle cx="12" cy="11" r="2.3" />
      <path d="M12 3.2v5.5M5.2 7 9.7 9.6M18.8 7l-4.5 2.6M12 18.8v-5.5" />
    </>
  ),
  /* interlocked loop — the language mark */
  python: (
    <>
      <path d="M12 3.5c-3.6 0-4.5 1.4-4.5 3.4v2.6h5.4v1H5.6C3.4 10.5 2.6 12 2.6 15s1 4.5 3 4.5h1.8v-3c0-2 1.2-3.4 3.3-3.4h4.4c1.9 0 3.3-1.3 3.3-3.2V6.9c0-2-1.5-3.4-3.6-3.4z" />
      <circle cx="9.4" cy="6.4" r="0.5" />
      <circle cx="14.6" cy="17.6" r="0.5" />
    </>
  ),
  /* browser frame with orbit */
  web: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.4" />
      <path d="M3 8.6h18" />
      <circle cx="6" cy="6.6" r="0.5" />
      <path d="M9.5 15.5l-2-2 2-2M14.5 11.5l2 2-2 2M12.9 11.2l-1.8 4.6" />
    </>
  ),
  /* bar chart + trend */
  data: (
    <>
      <path d="M4.2 20V11M9 20V6.5M13.8 20v-6M18.6 20V9" />
      <path d="M3 20h18" />
      <path d="M4.5 8.4 9.2 5l4.6 2.6 5.2-4.2" />
    </>
  ),
  /* cloud + nodes */
  cloud: (
    <>
      <path d="M7.2 18.4a4 4 0 0 1 .3-8 5.1 5.1 0 0 1 9.7-1.3 3.6 3.6 0 0 1 .2 9.3z" />
      <circle cx="9" cy="14.5" r="0.6" />
      <circle cx="13" cy="12.8" r="0.6" />
      <circle cx="14.6" cy="16" r="0.6" />
      <path d="M9.5 14.2 12.6 13M13.4 13.4l.9 2.2" />
    </>
  ),
  /* neural network graph */
  ml: (
    <>
      <circle cx="5" cy="7" r="1.6" />
      <circle cx="5" cy="17" r="1.6" />
      <circle cx="12" cy="5" r="1.6" />
      <circle cx="12" cy="19" r="1.6" />
      <circle cx="19" cy="10" r="1.9" />
      <circle cx="19" cy="15" r="1.9" />
      <path d="M6.5 7.6 10.6 5.6M6.5 16.6 10.6 18.4M6.6 7.8 10.5 17.6M6.5 16.3 10.5 6.2M13.5 6.2 17.4 9.4M13.5 17.6 17.4 15M13.4 5.5 17.3 13.9M13.4 18.4 17.3 11" />
    </>
  ),
  /* trophy / bracket */
  hackathons: (
    <>
      <path d="M8 4h8v3.6a4 4 0 0 1-8 0z" />
      <path d="M8 5.2H5.2a2.8 2.8 0 0 0 2.8 2.8M16 5.2h2.8a2.8 2.8 0 0 1-2.8 2.8" />
      <path d="M12 11.6v3.4M9.4 18.5h5.2M10.2 18.5c0-2 .8-3.5 1.8-3.5s1.8 1.5 1.8 3.5" />
    </>
  ),
  /* three connected people nodes */
  community: (
    <>
      <circle cx="12" cy="6.4" r="2.4" />
      <circle cx="5.4" cy="16.4" r="2.1" />
      <circle cx="18.6" cy="16.4" r="2.1" />
      <path d="M7.7 15.1 10.3 8.3M16.3 15.1 13.7 8.3M7.5 16.4h9" />
    </>
  ),
  /* medal / crystal collectible */
  achievements: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M12 6.4l1 2.2 2.3.2-1.7 1.6.5 2.3-2.1-1.2-2.1 1.2.5-2.3L8.7 8.8l2.3-.2z" />
      <path d="M9 13.4 7 20l5-2.6L17 20l-2-6.6" />
    </>
  ),
  /* rising trajectory + nodes */
  career: (
    <>
      <path d="M3.5 18.5 9 13l3.6 2.6L20 8" />
      <path d="M15.6 8H20v4.4" />
      <circle cx="9" cy="13" r="1.5" />
      <circle cx="12.6" cy="15.6" r="1.5" />
    </>
  ),
}

const LABELS: Record<TechKey, string> = {
  ai: 'Artificial Intelligence',
  python: 'Python',
  web: 'Web Development',
  data: 'Data Science',
  cloud: 'Cloud Computing',
  ml: 'Machine Learning',
  hackathons: 'Hackathons',
  community: 'Community',
  achievements: 'Achievements',
  career: 'Career',
}

const SIZES = {
  sm: { box: 'h-9 w-9 rounded-xl', glyph: 18 },
  md: { box: 'h-12 w-12 rounded-2xl', glyph: 24 },
  lg: { box: 'h-16 w-16 rounded-[1.25rem]', glyph: 32 },
} as const

/**
 * A sculptural technology icon. Renders as a layered glass tile with a
 * ceramic core, a chrome rim and orange internal illumination — the same
 * material language as the rest of the BlazeGlass system.
 */
export function TechIcon({
  name,
  size = 'md',
  className,
  muted = false,
}: {
  name: TechKey
  size?: keyof typeof SIZES
  className?: string
  /** dim the illumination (for locked / inactive states) */
  muted?: boolean
}) {
  const s = SIZES[size]
  return (
    <span
      role="img"
      aria-label={LABELS[name]}
      className={cn(
        'tech-tile relative inline-grid shrink-0 place-items-center',
        s.box,
        muted && 'tech-tile-muted',
        className,
      )}
    >
      {/* ceramic core plate */}
      <span className="tech-core absolute inset-[3px] rounded-[inherit]" aria-hidden />
      {/* dimensional glyph */}
      <svg
        width={s.glyph}
        height={s.glyph}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative text-[#ffb16b]"
        aria-hidden
      >
        {GLYPHS[name]}
      </svg>
    </span>
  )
}

/** Small labelled chip — icon + technology name. */
export function TechTag({ name, className }: { name: TechKey; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] py-1 pl-1 pr-3 text-[12px] font-semibold text-1 backdrop-blur-sm',
        className,
      )}
    >
      <TechIcon name={name} size="sm" className="!h-6 !w-6 !rounded-lg" />
      {LABELS[name]}
    </span>
  )
}

/** Resolve an arbitrary technology string to a library key, if one exists. */
export function techKeyFor(label: string): TechKey | null {
  const l = label.toLowerCase()
  if (l.includes('ai') || l.includes('artificial intelligence') || l.includes('genai')) return 'ai'
  if (l.includes('python')) return 'python'
  if (l.includes('web') || l.includes('react') || l.includes('front') || l.includes('full stack')) return 'web'
  if (l.includes('data') || l.includes('sql') || l.includes('analytics') || l.includes('pandas')) return 'data'
  if (l.includes('cloud') || l.includes('aws') || l.includes('devops')) return 'cloud'
  if (l.includes('machine learning') || l === 'ml') return 'ml'
  return null
}
