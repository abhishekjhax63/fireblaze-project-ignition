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
  /** 0–1: detach the blocks from the assembled mark */
  spread?: number
  /** index of the block that is the current focus while spread */
  focus?: number | null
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
  spread = 0,
  focus = null,
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={cn('block overflow-visible', className)}
      role="img"
      aria-label="Fireblaze"
    >
      {plate !== 'transparent' && (
        <rect x="0" y="0" width="100" height="100" rx={plate12 ? 20 : 0} fill={plate} />
      )}
      {LOGO_BLOCKS.map((b, i) => {
        const on = active.length === 0 || active.includes(b.module) || active.includes(b.core)
        // Outward vector from the mark's centre, so the blocks fan apart
        // like the assembled sculpture separating into its five origins.
        let dx = 0
        let dy = 0
        if (spread > 0) {
          const vx = b.x + b.w / 2 - 50
          const vy = b.y + b.h / 2 - 50
          const len = Math.hypot(vx, vy) || 1
          const k = (focus === i ? 24 : 7) * spread
          dx = (vx / len) * k
          dy = (vy / len) * k
        }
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
            style={{
              transition: 'opacity .5s ease, transform .7s cubic-bezier(.22,1,.36,1)',
              transform: `translate(${dx}px, ${dy}px)`,
            }}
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
