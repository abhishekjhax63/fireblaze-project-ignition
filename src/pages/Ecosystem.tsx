import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, ShieldCheck, Boxes, Layers } from 'lucide-react'
import { GlassCard, SectionHeading, SampleBadge, Stat } from '@/components/ui/primitives'
import { GlassButton } from '@/components/ui/GlassButton'
import { ECOSYSTEM, COMPANY_STATS, type Product } from '@/data/fireblaze'
import { BRAND } from '@/lib/brand'
import { cn } from '@/lib/cn'

const GROUPS: { kind: Product['kind']; title: string; blurb: string }[] = [
  { kind: 'Product', title: 'Products', blurb: 'Platforms built and run by Fireblaze Technologies.' },
  { kind: 'School', title: 'Education', blurb: "Nagpur's AI and technology training institute." },
  { kind: 'Service', title: 'Services', blurb: 'Applied engineering and AI work for organisations.' },
]

export default function Ecosystem() {
  return (
    <div className="flex flex-col gap-8 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Fireblaze ecosystem"
          title="One company, several products"
          sub="Publicly-verified Fireblaze products, services and the AI school, presented with their official links."
        />
        <SampleBadge label="Verified public info" />
      </div>

      {/* company overview */}
      <GlassCard strong className="relative overflow-hidden p-6 sm:p-7">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_120%_at_15%_-10%,rgba(255,129,40,.22),transparent_60%)]" />
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2">
              <Layers size={16} className="text-[#ff9d4d]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-3">
                Since 2017 · Nagpur, India
              </span>
            </div>
            <h2 className="mt-2 font-display text-[clamp(1.4rem,5vw,2rem)] font-bold tracking-[-0.02em] text-1">
              {BRAND.name} Technologies
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-2">
              An AI-focused technology company building digital infrastructure, enterprise software and
              data systems — and, through {BRAND.name} AI School, training the people who will run them.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
            {COMPANY_STATS.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
      </GlassCard>

      {/* grouped products */}
      {GROUPS.map((g) => {
        const items = ECOSYSTEM.filter((p) => p.kind === g.kind)
        if (!items.length) return null
        return (
          <div key={g.kind} className="flex flex-col gap-5">
            <div className="flex items-end justify-between gap-4">
              <SectionHeading eyebrow={g.kind} title={g.title} />
              <span className="hidden max-w-xs text-right text-[12px] text-3 sm:block">{g.blurb}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <motion.a
                  key={p.id}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="glass edge-light group relative flex flex-col overflow-hidden rounded-3xl p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--hairline-strong)]"
                >
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-40"
                    style={{ background: `radial-gradient(80% 100% at 20% 0%, ${p.tone}55, transparent 70%)` }}
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-2xl text-[#1a0d02]"
                      style={{ background: `linear-gradient(180deg, ${p.tone}, #E85D16)` }}
                    >
                      <Boxes size={20} />
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                  <h3 className="relative mt-4 font-display text-[16px] font-bold tracking-[-0.01em] text-1">
                    {p.name}
                  </h3>
                  <p className="relative mt-2 flex-1 text-[12.5px] leading-relaxed text-2">{p.blurb}</p>
                  <div className="relative mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className={cn(
                          'rounded-full border border-[var(--hairline)] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-3',
                        )}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )
      })}

      <GlassCard className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#7ddc9a]" />
          <p className="max-w-2xl text-[12.5px] leading-relaxed text-2">
            Every entry above links to Fireblaze&apos;s own public pages. This prototype adds a design
            layer on top of that information — it does not speak for the company.
          </p>
        </div>
        <a href="https://fireblaze.in/" target="_blank" rel="noreferrer noopener">
          <GlassButton variant="secondary" size="sm" iconRight={<ArrowUpRight size={14} />}>
            fireblaze.in
          </GlassButton>
        </a>
      </GlassCard>

      <div className="flex items-center gap-2 text-[11.5px] text-3">
        <Sparkles size={13} className="text-[#ff9d4d]" />
        Figures shown are from Fireblaze&apos;s public pages, included for context.
      </div>
    </div>
  )
}
