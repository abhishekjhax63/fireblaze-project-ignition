import {
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'subtle'
type Size = 'sm' | 'md' | 'lg'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  loading?: boolean
  iconLeft?: ReactNode
  iconRight?: ReactNode
  full?: boolean
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px] rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-2xl gap-2',
  lg: 'h-14 px-7 text-[15px] rounded-3xl gap-2.5',
}

const variants: Record<Variant, string> = {
  primary:
    'text-[#1a0d02] bg-[linear-gradient(180deg,#FFB16B,#FF8128_46%,#E85D16)] shadow-[0_1px_0_rgba(255,255,255,.5)_inset,0_-2px_0_rgba(120,40,0,.35)_inset,0_14px_30px_-12px_rgba(255,129,40,.75)] hover:brightness-[1.04]',
  secondary:
    'text-1 glass edge-light hover:bg-[var(--glass-bg-2)] border-[var(--glass-border)]',
  ghost: 'text-2 hover:text-1 hover:bg-[var(--glass-bg)] border-transparent',
  destructive:
    'text-[#2a0a0a] bg-[linear-gradient(180deg,#ff9a8a,#e5484d_55%,#c62828)] shadow-[0_1px_0_rgba(255,255,255,.4)_inset,0_14px_30px_-14px_rgba(229,72,77,.7)]',
  subtle:
    'text-1 bg-[var(--hairline)] hover:bg-[var(--hairline-strong)] border-transparent',
}

type Ripple = { id: number; x: number; y: number }

export const GlassButton = forwardRef<HTMLButtonElement, Props>(function GlassButton(
  {
    variant = 'primary',
    size = 'md',
    loading,
    iconLeft,
    iconRight,
    full,
    className,
    children,
    disabled,
    onClick,
    ...rest
  },
  ref,
) {
  const [ripples, setRipples] = useState<Ripple[]>([])

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const id = Date.now()
        setRipples((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }])
        setTimeout(() => setRipples((p) => p.filter((x) => x.id !== id)), 650)
        onClick?.(e)
      }}
      className={cn(
        'relative isolate inline-flex select-none items-center justify-center overflow-hidden font-semibold tracking-[-0.01em]',
        'transition-[transform,filter,background-color,box-shadow,color] duration-200 active:translate-y-[1px] active:brightness-[0.97]',
        'disabled:pointer-events-none disabled:opacity-45',
        sizes[size],
        variants[variant],
        full && 'w-full',
        className,
      )}
      {...rest}
    >
      {/* moving sheen on primary */}
      {variant === 'primary' && !disabled && !loading && (
        <span className="pointer-events-none absolute inset-0 -z-10 opacity-70">
          <span className="absolute -inset-y-2 left-0 w-1/3 bg-white/25 blur-md animate-sheen" />
        </span>
      )}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute -z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/35"
          style={{ left: r.x, top: r.y, animation: 'rise-in .6s ease-out', opacity: 0 }}
        />
      ))}
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        iconLeft && <span className="shrink-0">{iconLeft}</span>
      )}
      <span className="relative truncate">{children}</span>
      {iconRight && !loading && <span className="shrink-0">{iconRight}</span>}
    </button>
  )
})
