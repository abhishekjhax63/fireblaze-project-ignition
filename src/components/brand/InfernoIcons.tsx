import { useId } from 'react'
import { cn } from '@/lib/cn'

/* ============================================================
   INFERNO ICONS — §8
   A small library of sculptural, pre-rendered (SVG) icons built
   from the same materials as the rest of the system: platinum
   ceramic bodies, orange crystal cores and titanium bases.
   These are not generic outline glyphs — each object reads as a
   physical miniature with a lit edge and a molten core.
   ============================================================ */

type IconProps = {
  size?: number
  className?: string
  /** dim the object (e.g. a locked achievement) */
  muted?: boolean
}

const CRYSTAL_A = '#FFC28A'
const CRYSTAL_M = '#FF791F'
const CRYSTAL_B = '#FF4500'
const PLATINUM_A = '#FFFFFF'
const PLATINUM_B = '#D9DBE2'
const TITANIUM_A = '#3A3A44'
const TITANIUM_B = '#14141A'

/* ---------------------------------------------------------- Flame (streak) */
export function SculptFlame({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Streak"
    >
      <defs>
        <radialGradient id={`${id}-outer`} cx="50%" cy="72%" r="72%">
          <stop offset="0%" stopColor={CRYSTAL_A} />
          <stop offset="52%" stopColor={CRYSTAL_M} />
          <stop offset="100%" stopColor={CRYSTAL_B} />
        </radialGradient>
        <radialGradient id={`${id}-core`} cx="50%" cy="80%" r="60%">
          <stop offset="0%" stopColor="#FFF3E4" />
          <stop offset="60%" stopColor={CRYSTAL_A} />
          <stop offset="100%" stopColor={CRYSTAL_M} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* outer flame */}
      <path
        d="M32 4c6 10 16 15 16 28a16 16 0 0 1-32 0C16 20 26 14 32 4Z"
        fill={`url(#${id}-outer)`}
        opacity={muted ? 0.4 : 1}
      />
      {/* lit leading edge */}
      <path
        d="M32 4c6 10 16 15 16 28a16 16 0 0 1-32 0C16 20 26 14 32 4Z"
        fill="none"
        stroke="#FFE0BE"
        strokeOpacity=".55"
        strokeWidth="1.4"
      />
      {/* inner molten core */}
      <path
        d="M32 26c3 5 8 8 8 15a8 8 0 0 1-16 0c0-7 5-10 8-15Z"
        fill={`url(#${id}-core)`}
        opacity={muted ? 0.5 : 0.95}
      />
    </svg>
  )
}

/* ---------------------------------------------------------- Energy crystal (XP) */
export function EnergyCrystal({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Experience"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={CRYSTAL_A} />
          <stop offset="48%" stopColor={CRYSTAL_M} />
          <stop offset="100%" stopColor={CRYSTAL_B} />
        </linearGradient>
      </defs>
      {/* crystal body */}
      <path
        d="M32 5 50 22 32 59 14 22Z"
        fill={`url(#${id}-g)`}
        opacity={muted ? 0.4 : 1}
      />
      {/* facet — left light plane */}
      <path d="M32 5 14 22 32 59Z" fill="#FFFFFF" opacity=".16" />
      {/* facet — right shadow plane */}
      <path d="M32 5 50 22 32 59Z" fill="#000000" opacity=".22" />
      {/* rim light */}
      <path d="M32 5 50 22 32 59 14 22Z" fill="none" stroke={CRYSTAL_A} strokeOpacity=".6" strokeWidth="1.2" />
    </svg>
  )
}

/* ---------------------------------------------------------- Glass book (learning) */
export function GlassBook({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Learning"
    >
      <defs>
        <linearGradient id={`${id}-cover`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={PLATINUM_A} />
          <stop offset="70%" stopColor={PLATINUM_B} />
          <stop offset="100%" stopColor="#Aeb3bf" />
        </linearGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1}>
        {/* back cover (titanium) */}
        <path d="M14 12h30a4 4 0 0 1 4 4v34a4 4 0 0 0-4-4H14Z" fill={TITANIUM_A} />
        {/* front cover (platinum) */}
        <path d="M16 10h28a5 5 0 0 1 5 5v30a5 5 0 0 0-5-5H16Z" fill={`url(#${id}-cover)`} />
        {/* spine energy seam */}
        <path d="M16 10v30" stroke={CRYSTAL_M} strokeWidth="2.4" strokeLinecap="round" />
        {/* pages */}
        <path d="M22 16h20M22 22h16M22 28h20M22 34h12" stroke="#B9BECB" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
        {/* cover rim light */}
        <path d="M16 10h28a5 5 0 0 1 5 5" fill="none" stroke="#FFFFFF" strokeOpacity=".8" strokeWidth="1.4" />
      </g>
    </svg>
  )
}

/* ---------------------------------------------------------- Code brackets (coding) */
export function CodeBrackets({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Coding"
    >
      <defs>
        <linearGradient id={`${id}-m`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor={CRYSTAL_A} />
          <stop offset="100%" stopColor={CRYSTAL_B} />
        </linearGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* titanium slab */}
        <rect x="8" y="14" width="48" height="36" rx="7" fill={TITANIUM_B} stroke="#3A3A44" />
        <rect x="8" y="14" width="48" height="36" rx="7" fill="none" stroke="#FFFFFF" strokeOpacity=".12" />
        {/* extruded brackets */}
        <path d="M26 25l-7 7 7 7" stroke={`url(#${id}-m)`} strokeWidth="3.4" />
        <path d="M38 25l7 7-7 7" stroke={`url(#${id}-m)`} strokeWidth="3.4" />
        <path d="M34 22l-4 20" stroke={CRYSTAL_A} strokeWidth="2.4" opacity=".85" />
      </g>
    </svg>
  )
}

/* ---------------------------------------------------------- Neural core (AI) */
export function NeuralCore({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="AI"
    >
      <defs>
        <radialGradient id={`${id}-core`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#FFF0DC" />
          <stop offset="42%" stopColor={CRYSTAL_M} />
          <stop offset="100%" stopColor={CRYSTAL_B} />
        </radialGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1}>
        {/* neural links */}
        <g stroke={CRYSTAL_A} strokeOpacity=".7" strokeWidth="1.4">
          <path d="M32 20 16 30M32 20l16 10M16 30v10l16 8 16-8V30" />
        </g>
        {/* nodes */}
        <circle cx="32" cy="20" r="3.4" fill={PLATINUM_A} />
        <circle cx="16" cy="30" r="3" fill={CRYSTAL_A} />
        <circle cx="48" cy="30" r="3" fill={CRYSTAL_A} />
        <circle cx="32" cy="48" r="3" fill={CRYSTAL_A} />
        {/* illuminated core */}
        <circle cx="32" cy="34" r="8.5" fill={`url(#${id}-core)`} />
        <circle cx="32" cy="34" r="8.5" fill="none" stroke="#FFE0BE" strokeOpacity=".5" />
      </g>
    </svg>
  )
}

/* ---------------------------------------------------------- Trophy (hackathons) */
export function SculptTrophy({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Hackathon"
    >
      <defs>
        <linearGradient id={`${id}-cup`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={CRYSTAL_A} />
          <stop offset="55%" stopColor={CRYSTAL_M} />
          <stop offset="100%" stopColor={CRYSTAL_B} />
        </linearGradient>
        <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={TITANIUM_A} />
          <stop offset="100%" stopColor={TITANIUM_B} />
        </linearGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1}>
        {/* titanium base */}
        <rect x="22" y="50" width="20" height="6" rx="2" fill={`url(#${id}-base)`} />
        <rect x="27" y="44" width="10" height="8" fill={TITANIUM_A} />
        {/* crystal cup */}
        <path d="M18 12h28v10a14 14 0 0 1-28 0Z" fill={`url(#${id}-cup)`} />
        {/* handles */}
        <path d="M18 16h-5a6 6 0 0 0 6 6M46 16h5a6 6 0 0 1-6 6" fill="none" stroke={CRYSTAL_M} strokeWidth="2.6" strokeLinecap="round" />
        {/* rim light */}
        <path d="M18 12h28" stroke="#FFE0BE" strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/* ---------------------------------------------------------- Connected nodes (community) */
export function NodeGraph({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Community"
    >
      <defs>
        <linearGradient id={`${id}-n`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor={CRYSTAL_A} />
          <stop offset="100%" stopColor={CRYSTAL_B} />
        </linearGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1}>
        <g stroke={CRYSTAL_A} strokeOpacity=".55" strokeWidth="1.5">
          <path d="M18 20 44 16M18 20l6 22M44 16l-6 26M24 42h14" />
        </g>
        <circle cx="18" cy="20" r="6" fill={`url(#${id}-n)`} stroke="#FFE0BE" strokeOpacity=".5" />
        <circle cx="44" cy="16" r="4.6" fill={PLATINUM_A} />
        <circle cx="24" cy="42" r="5" fill={`url(#${id}-n)`} stroke="#FFE0BE" strokeOpacity=".4" />
        <circle cx="38" cy="42" r="5.6" fill={PLATINUM_B} />
      </g>
    </svg>
  )
}

/* ---------------------------------------------------------- Medal (achievements) */
export function SculptMedal({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Achievement"
    >
      <defs>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor={CRYSTAL_A} />
          <stop offset="60%" stopColor={CRYSTAL_M} />
          <stop offset="100%" stopColor={CRYSTAL_B} />
        </linearGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1}>
        {/* ribbons */}
        <path d="M24 8l8 16-8 6-6-14Z" fill={TITANIUM_A} />
        <path d="M40 8l-8 16 8 6 6-14Z" fill={TITANIUM_B} />
        {/* medal */}
        <circle cx="32" cy="40" r="14" fill={`url(#${id}-ring)`} />
        <circle cx="32" cy="40" r="14" fill="none" stroke="#FFE0BE" strokeOpacity=".55" />
        <circle cx="32" cy="40" r="9" fill="#1A0D02" opacity=".35" />
        <path d="M32 32l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8Z" fill="#FFF3E4" />
      </g>
    </svg>
  )
}

/* ---------------------------------------------------------- Certificate */
export function SculptCertificate({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Certificate"
    >
      <defs>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={PLATINUM_A} />
          <stop offset="100%" stopColor={PLATINUM_B} />
        </linearGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1}>
        <rect x="10" y="12" width="44" height="32" rx="5" fill={`url(#${id}-paper)`} />
        <rect x="10" y="12" width="44" height="32" rx="5" fill="none" stroke="#FFFFFF" strokeOpacity=".7" />
        <path d="M17 22h30M17 28h22M17 34h26" stroke="#Aeb3bf" strokeWidth="1.7" strokeLinecap="round" />
        {/* seal */}
        <circle cx="44" cy="42" r="8" fill={TITANIUM_B} stroke={CRYSTAL_M} strokeWidth="1.6" />
        <path d="M44 37l1.6 3.4 3.6.5-2.6 2.6.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.6 3.6-.5Z" fill={CRYSTAL_A} />
      </g>
    </svg>
  )
}

/* ---------------------------------------------------------- Cloud */
export function SculptCloud({ size = 40, className, muted }: IconProps) {
  const id = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Cloud"
    >
      <defs>
        <linearGradient id={`${id}-c`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor={PLATINUM_B} />
          <stop offset="100%" stopColor="#9fa6b4" />
        </linearGradient>
      </defs>
      <g opacity={muted ? 0.45 : 1}>
        <path
          d="M20 44a11 11 0 0 1 1-21.9 15 15 0 0 1 28 5.2A9.6 9.6 0 0 1 47 44Z"
          fill={`url(#${id}-c)`}
        />
        <path
          d="M20 44a11 11 0 0 1 1-21.9 15 15 0 0 1 28 5.2A9.6 9.6 0 0 1 47 44Z"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity=".8"
          strokeWidth="1.2"
        />
        {/* lit under-edge */}
        <path d="M20 44h27" stroke={CRYSTAL_M} strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/* ----------------------------------------------------------
   The custom 3D technology object shown on the featured
   Continue-learning surface (§5). A floating platinum slab with
   an illuminated orange data core — sculptural, not a flat glyph.
   ---------------------------------------------------------- */
export function FeatureObject({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg
      viewBox="0 0 320 200"
      className={cn('block h-full w-full', className)}
      role="img"
      aria-label="Featured course object"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#141419" />
          <stop offset="60%" stopColor="#0c0c10" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="62%" cy="42%" r="58%">
          <stop offset="0%" stopColor="rgba(255,121,31,.55)" />
          <stop offset="60%" stopColor="rgba(255,69,0,.12)" />
          <stop offset="100%" stopColor="rgba(255,69,0,0)" />
        </radialGradient>
        <linearGradient id={`${id}-slab`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#2A2A33" />
          <stop offset="100%" stopColor="#101015" />
        </linearGradient>
        <linearGradient id={`${id}-core`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFC28A" />
          <stop offset="55%" stopColor="#FF791F" />
          <stop offset="100%" stopColor="#FF4500" />
        </linearGradient>
      </defs>

      <rect width="320" height="200" fill={`url(#${id}-bg)`} />
      <rect width="320" height="200" fill={`url(#${id}-glow)`} />

      {/* orbit ring */}
      <ellipse cx="210" cy="92" rx="96" ry="40" fill="none" stroke="#FF791F" strokeOpacity=".28" strokeWidth="1.4" transform="rotate(-16 210 92)" />
      <ellipse cx="210" cy="92" rx="74" ry="30" fill="none" stroke="#FFC28A" strokeOpacity=".2" strokeWidth="1.2" transform="rotate(-16 210 92)" />

      {/* floating slab */}
      <g transform="rotate(-12 200 96)">
        <rect x="150" y="46" width="104" height="104" rx="16" fill={`url(#${id}-slab)`} />
        <rect x="150" y="46" width="104" height="104" rx="16" fill="none" stroke="#FFFFFF" strokeOpacity=".14" />
        <rect x="150" y="46" width="104" height="6" rx="3" fill="#FFFFFF" opacity=".16" />
        {/* illuminated data bars */}
        <rect x="170" y="112" width="12" height="22" rx="3" fill={`url(#${id}-core)`} />
        <rect x="188" y="96" width="12" height="38" rx="3" fill={`url(#${id}-core)`} opacity=".9" />
        <rect x="206" y="80" width="12" height="54" rx="3" fill={`url(#${id}-core)`} />
        <rect x="224" y="104" width="12" height="30" rx="3" fill={`url(#${id}-core)`} opacity=".8" />
        {/* rising line */}
        <path d="M172 74 L196 62 L214 70 L236 52" fill="none" stroke="#FFC28A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="236" cy="52" r="3.6" fill="#FFF3E4" />
      </g>

      {/* floating satellite nodes */}
      <circle cx="96" cy="60" r="6" fill="#222228" stroke="#FF791F" strokeOpacity=".6" />
      <circle cx="84" cy="132" r="4" fill="#222228" stroke="#FFC28A" strokeOpacity=".5" />
      <circle cx="120" cy="158" r="3" fill="#FF791F" opacity=".7" />
    </svg>
  )
}
