import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DOCK_ITEMS } from './nav'
import { cn } from '@/lib/cn'

/**
 * Floating liquid-glass navigation dock (primary mobile navigation) — §9.
 *
 * The dock is built from stacked glass surfaces: a base tint, a curved
 * specular sheen, an inner molten illumination band and a metallic rim.
 * Selecting a destination lifts the icon while an illuminated
 * liquid-glass surface slides underneath it (shared layoutId), so the
 * whole bar feels like one continuous physical material.
 */
export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(10px,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="dock-glass edge-light pointer-events-auto relative flex w-full max-w-[31rem] items-stretch justify-between gap-0.5 rounded-[30px] p-2">
        {/* molten illumination that travels under the active destination */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-6 bottom-1.5 -z-10 h-8 rounded-full bg-[radial-gradient(60%_100%_at_50%_100%,rgba(255,129,40,.28),transparent_72%)] blur-[10px]"
        />

        {DOCK_ITEMS.map((item) => {
          const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              className="relative flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[22px] px-1 pb-1.5 pt-1"
            >
              {active && (
                <>
                  {/* illuminated liquid-glass surface sliding underneath */}
                  <motion.span
                    layoutId="dock-highlight"
                    transition={{ type: 'spring', stiffness: 430, damping: 34 }}
                    className="absolute inset-0 -z-10 overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,rgba(255,177,107,.26),rgba(232,93,22,.14))] ring-1 ring-inset ring-[rgba(255,129,40,.4)] backdrop-blur"
                  >
                    <span className="absolute inset-x-2 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,205,160,.85),transparent)]" />
                    <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(70%_100%_at_50%_100%,rgba(255,129,40,.4),transparent)]" />
                  </motion.span>
                </>
              )}

              <motion.span
                animate={active ? { y: -3, scale: 1.06 } : { y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="relative grid place-items-center"
              >
                {active && (
                  <span className="absolute -inset-2 -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.5),transparent_70%)] blur-[7px]" />
                )}
                <Icon
                  size={21}
                  strokeWidth={active ? 2.4 : 1.9}
                  className={cn('transition-colors', active ? 'text-accent' : 'text-3')}
                />
              </motion.span>

              <span
                className={cn(
                  'max-w-full truncate text-[10px] font-semibold tracking-[0.01em] transition-colors',
                  active ? 'text-1' : 'text-3',
                )}
              >
                {item.label}
              </span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
