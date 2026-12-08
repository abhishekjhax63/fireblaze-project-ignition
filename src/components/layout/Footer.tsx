import { NavLink } from 'react-router-dom'
import { Briefcase, Code, Mail, Globe, ArrowUpRight } from 'lucide-react'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { BRAND, CREATOR, DISCLAIMER, OFFICIAL_LINKS } from '@/lib/brand'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-16 border-t border-[var(--hairline)] pb-28 pt-12 lg:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <FireblazeMark size={36} />
              <div className="flex flex-col leading-none">
                <span className="font-display text-[15px] font-bold tracking-[0.14em] text-1">
                  {BRAND.wordmark}
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-3">
                  {BRAND.tagline}
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-2">
              A mobile-first learning ecosystem concept — learn, build, compete, connect and grow
              around real projects.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { icon: Globe, href: CREATOR.portfolio, label: 'Portfolio' },
                { icon: Briefcase, href: CREATOR.linkedin, label: 'LinkedIn' },
                { icon: Code, href: CREATOR.github, label: 'GitHub' },
                { icon: Mail, href: `mailto:${CREATOR.email}`, label: 'Email' },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="glass edge-light grid h-10 w-10 place-items-center rounded-xl text-2 transition-colors hover:text-[#ff9d4d]"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">Explore</div>
            <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px]">
              {[
                { to: '/dashboard', label: 'Dashboard' },
                { to: '/learn', label: 'Courses' },
                { to: '/hackathons', label: 'Hackathons' },
                { to: '/community', label: 'Community' },
                { to: '/presentation', label: 'Case Study' },
              ].map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className="text-2 transition-colors hover:text-1">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">
              Official sources
            </div>
            <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px]">
              {OFFICIAL_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-2 transition-colors hover:text-1"
                  >
                    {l.label}
                    <ArrowUpRight size={12} className="text-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-[var(--hairline)] bg-[var(--glass-bg)] p-5">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
            <div className="font-display text-[13px] font-bold tracking-[0.02em] text-1">
              {CREATOR.role}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
              Designed &amp; Developed by {CREATOR.name}
            </div>
          </div>
          <div className="mt-1 text-[12.5px] text-2">{CREATOR.titles}</div>
          <div className="text-[12.5px] text-3">{CREATOR.education}</div>
          <p className="mt-3 max-w-3xl text-[11.5px] leading-relaxed text-3">{DISCLAIMER}</p>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--hairline)] pt-5 text-[11.5px] text-3 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} {CREATOR.name} · Independent concept. Not affiliated with Fireblaze Technologies.</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            {BRAND.wordmark} · {BRAND.tagline}
          </span>
        </div>
      </div>
    </footer>
  )
}
