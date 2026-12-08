import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DOCK_ITEMS } from './nav'
import { cn } from '@/lib/cn'

/**
 * Floating glass navigation dock (primary mobile navigation).
 * The active item's icon lifts and an orange liquid-glass highlight
 * slides beneath it via a shared layoutId.
 */
export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(10px,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="glass-strong edge-light pointer-events-auto relative flex w-full max-w-[30rem] items-stretch justify-between gap-0.5 rounded-[26px] p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,.7)]">
        {DOCK_ITEMS.map((item) => {
          const active = pathname.startsWith(item.to)
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              className="relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[20px] px-1 py-2.5"
            >
              {active && (
                <motion.span
                  layoutId="dock-highlight"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-[20px] bg-[linear-gradient(180deg,rgba(255,177,107,.22),rgba(232,93,22,.16))] ring-1 ring-inset ring-[rgba(255,129,40,.35)] backdrop-blur"
                />
              )}
              <motion.span
                animate={active ? { y: -2, scale: 1.05 } : { y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="relative grid place-items-center"
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 2.4 : 1.9}
                  className={cn(
                    'transition-colors',
                    active ? 'text-[#ff9d4d]' : 'text-3',
                  )}
                />
                {active && (
                  <span className="absolute -inset-2 -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.45),transparent_70%)] blur-[6px]" />
                )}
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
