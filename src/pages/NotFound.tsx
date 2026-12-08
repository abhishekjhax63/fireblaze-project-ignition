import { NavLink } from 'react-router-dom'
import { Ghost, Home } from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center py-16">
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="relative">
          <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,129,40,.35),transparent_70%)] blur-2xl" />
          <FireblazeMark size={72} active={['Learn']} />
        </div>
        <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-[#ff8128]">
          404 · Nothing ignited here
        </div>
        <h1 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-1 sm:text-3xl">
          This route hasn&apos;t been built yet
        </h1>
        <p className="mt-3 text-[13.5px] leading-relaxed text-2">
          The page you asked for doesn&apos;t exist in this prototype. Head back to the dashboard or
          the public landing experience.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <NavLink to="/dashboard">
            <GlassButton iconLeft={<Home size={15} />}>Back to dashboard</GlassButton>
          </NavLink>
          <NavLink to="/">
            <GlassButton variant="secondary" iconLeft={<Ghost size={15} />}>
              Public site
            </GlassButton>
          </NavLink>
        </div>
      </div>
    </div>
  )
}
