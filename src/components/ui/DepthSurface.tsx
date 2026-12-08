import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { useDepthTilt } from '@/lib/useDepthTilt'

/* ============================================================
   DepthSurface (spec §2)
   Wraps a material surface so it tilts toward the pointer, carries
   a specular sheet that follows the light, and can run a molten
   energy pulse along its top edge.

   `surface` is one of the Inferno material classes; `className`
   carries the layout the call site needs.

   Layout note: when this is used as a grid item, keep the outer
   element in the grid and give this one `h-full`.
   ============================================================ */

export function DepthSurface({
  children,
  className,
  surface = 'glass',
  energy = false,
  tilt = 6,
}: {
  children: ReactNode
  className?: string
  surface?: string
  /** molten pulse travelling along the top edge */
  energy?: boolean
  /** maximum tilt in degrees */
  tilt?: number
}) {
  const ref = useDepthTilt<HTMLDivElement>(tilt)

  return (
    <div
      ref={ref}
      className={cn(surface, 'depth-card relative', className)}
    >
      <span aria-hidden className="depth-specular" />
      {energy && <span aria-hidden className="energy-pulse" />}
      {children}
    </div>
  )
}
