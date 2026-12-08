import { LOGO_BLOCKS, COLORS } from '@/lib/brand'
import { cn } from '@/lib/cn'

type Props = {
  /** rendered size in px (the mark is square) */
  size?: number
  /** show the wordmark beside the mark */
  withWordmark?: boolean
  /** colour of the mark tiles */
  tile?: string
  /** colour of the backing plate; pass 'transparent' for no plate */
  plate?: string
  className?: string
  /** highlight a subset of blocks (e.g. by journey stage) */
  active?: string[]
  /** gap between tiles, in viewBox units */
  plate12?: boolean
}

/**
 * The original five-block Fireblaze "F".
 * Geometry is shared with the 3D extrusion so the mark is identical
 * across SVG, loading sequence and the Ignition Core.
 */
export function FireblazeMark({
  size = 40,
  tile = '#FFFFFF',
  plate = COLORS.blaze,
  className,
  active = [],
  plate12 = true,
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={cn('block', className)}
      role="img"
      aria-label="Fireblaze"
    >
      {plate !== 'transparent' && (
        <rect x="0" y="0" width="100" height="100" rx={plate12 ? 20 : 0} fill={plate} />
      )}
      {LOGO_BLOCKS.map((b) => {
        const on = active.length === 0 || active.includes(b.module) || active.includes(b.core)
        return (
          <rect
            key={b.id}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={1.6}
            fill={tile}
            opacity={on ? 1 : 0.28}
            style={{ transition: 'opacity .5s ease' }}
          />
        )
      })}
    </svg>
  )
}

export function FireblazeLogo({
  size = 40,
  withWordmark = true,
  tile = '#FFFFFF',
  plate = COLORS.blaze,
  className,
  active,
}: Props) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <FireblazeMark size={size} tile={tile} plate={plate} active={active} />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display font-bold tracking-[0.16em] text-1"
            style={{ fontSize: size * 0.42 }}
          >
            FIREBLAZE
          </span>
          <span
            className="font-mono uppercase text-3"
            style={{ fontSize: size * 0.2, letterSpacing: '0.28em', marginTop: size * 0.09 }}
          >
            Ignite the future
          </span>
        </span>
      )}
    </span>
  )
}
