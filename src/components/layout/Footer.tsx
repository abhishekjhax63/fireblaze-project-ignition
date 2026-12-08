import { NavLink } from 'react-router-dom'
import { Code, Briefcase, Mail, ArrowUpRight } from 'lucide-react'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'
import { CREATOR, DISCLAIMER } from '@/lib/brand'

/* Compact application footer — a single disclosure row, not a marketing
   site footer. The full independent-redesign notice also lives in
   Settings → About (§19). */
export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-14 border-t border-[var(--hairline)] pb-28 pt-6 lg:pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <FireblazeMark size={28} className="mt-0.5 shrink-0" />
          <div className="min-w-0">
            <div className="font-display text-[12.5px] font-bold text-1">
              Independent UI/UX redesign concept by {CREATOR.name}
            </div>
            <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-3">{DISCLAIMER}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <NavLink
            to="/presentation"
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-accent transition-opacity hover:opacity-80"
          >
            Case study <ArrowUpRight size={12} />
          </NavLink>
          {[
            { icon: Code, href: CREATOR.github, label: 'GitHub' },
            { icon: Briefcase, href: CREATOR.linkedin, label: 'LinkedIn' },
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
                className="glass edge-light grid h-8 w-8 place-items-center rounded-lg text-3 transition-colors hover:text-1"
              >
                <Icon size={14} />
              </a>
            )
          })}
        </div>
      </div>
      <div className="mt-4 text-[10.5px] text-3">
        © {year} {CREATOR.name} · Not affiliated with Fireblaze Technologies.
      </div>
    </footer>
  )
}
