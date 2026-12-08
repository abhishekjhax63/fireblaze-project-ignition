import { NavLink } from 'react-router-dom'
import { Bell, Search, Flame } from 'lucide-react'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { ThemeToggle } from './ThemeToggle'
import { Avatar } from '@/components/ui/primitives'
import { useApp } from '@/store/app'

export function TopBar() {
  const { streak, profile } = useApp()

  return (
    <header className="safe-top sticky top-0 z-40 -mx-4 mb-1 border-b border-[var(--hairline)] bg-[color-mix(in_srgb,var(--canvas)_82%,transparent)] px-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
      <div className="flex h-14 items-center justify-between gap-3">
        {/* Mobile: brand */}
        <NavLink to="/" className="lg:hidden" aria-label="Fireblaze home">
          <FireblazeMark size={30} />
        </NavLink>
        <span className="hidden font-display text-sm font-bold tracking-[0.12em] text-1 lg:inline">
          FIREBLAZE
        </span>

        {/* Desktop: search */}
        <div className="hidden flex-1 lg:flex">
          <label className="glass edge-light flex h-10 w-full max-w-md items-center gap-2 rounded-2xl px-3.5">
            <Search size={15} className="text-3" />
            <input
              className="w-full bg-transparent text-[13px] text-1 outline-none placeholder:text-3"
              placeholder="Search courses, challenges, people…"
              aria-label="Search"
            />
            <kbd className="rounded-md border border-[var(--hairline-strong)] px-1.5 py-0.5 font-mono text-[10px] text-3">
              /
            </kbd>
          </label>
        </div>

        <div className="flex items-center gap-2">
          <span className="glass edge-light inline-flex h-10 items-center gap-1.5 rounded-2xl px-3 text-[12px] font-semibold text-[#ff9d4d]">
            <Flame size={13} />
            {streak}
          </span>
          <button
            aria-label="Notifications"
            className="glass edge-light grid h-10 w-10 place-items-center rounded-2xl text-2 transition-colors hover:text-1"
          >
            <Bell size={16} />
          </button>
          <ThemeToggle />
          <NavLink to="/profile" className="ml-0.5 hidden lg:block" aria-label="Your profile">
            <Avatar seed={profile.avatarSeed} name={profile.name} size={38} />
          </NavLink>
        </div>
      </div>
    </header>
  )
}
