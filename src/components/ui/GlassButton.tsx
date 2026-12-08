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
  lg: 'h-14 px-7 text-[15px] rounded-[1.4rem] gap-2.5',
}

/* Surfaces are composed of layered gradients so each control reads as a
   physical object: convex base, top specular arc, internal molten glow,
   metallic rim, and a moving light sweep. */
const variants: Record<Variant, string> = {
  primary:
    'text-[#2a1405] bg-[linear-gradient(180deg,#FFD9B3_0%,#FF9E4A_34%,#FF8128_62%,#E85D16_100%)] ' +
    'shadow-[0_1px_0_rgba(255,255,255,.65)_inset,0_-3px_8px_rgba(150,60,0,.45)_inset,0_10px_26px_-10px_rgba(255,129,40,.9),0_2px_6px_-2px_rgba(0,0,0,.4)] ' +
    'hover:brightness-[1.05]',
  secondary:
    'text-1 glass edge-light hover:border-[rgba(255,129,40,.4)] hover:shadow-[0_0_0_1px_rgba(255,129,40,.25)_inset,0_16px_36px_-18px_var(--glow)]',
  ghost: 'text-2 hover:text-1 border-transparent hover:bg-[var(--glass-bg)]',
  destructive:
    'text-[#2a0a0a] bg-[linear-gradient(180deg,#ffb0a2,#e5484d_58%,#c62828)] shadow-[0_1px_0_rgba(255,255,255,.45)_inset,0_-2px_6px_rgba(120,0,0,.4)_inset,0_14px_30px_-14px_rgba(229,72,77,.75)]',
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
        setTimeout(() => setRipples((p) => p.filter((x) => x.id !== id)), 700)
        onClick?.(e)
      }}
      className={cn(
        'relative isolate inline-flex select-none items-center justify-center overflow-hidden border border-transparent font-semibold tracking-[-0.01em]',
        'transition-[transform,filter,background-color,box-shadow,color,border-color] duration-[180ms] ease-out',
        'active:translate-y-[1.5px] active:scale-[.985] active:brightness-[.97]',
        'disabled:pointer-events-none disabled:opacity-45',
        sizes[size],
        variants[variant],
        full && 'w-full',
        className,
      )}
      {...rest}
    >
      {/* convex top specular arc */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1/2 rounded-[inherit] bg-[linear-gradient(180deg,rgba(255,255,255,.42),transparent)] opacity-90"
      />
      {/* internal illumination band at the base */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-2 bottom-0 -z-10 h-1/3 rounded-[inherit] bg-[radial-gradient(70%_120%_at_50%_140%,rgba(255,255,255,.35),transparent_70%)]"
      />
      {/* moving light sweep — communicates a live, physical surface */}
      {variant === 'primary' && !disabled && !loading && (
        <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
          <span className="absolute inset-y-[-40%] left-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent)] blur-[2px] animate-[light-sweep_3.6s_ease-in-out_infinite]" />
        </span>
      )}
      {/* internal energy ripple on tap */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute -z-10 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.6),transparent_65%)]"
          style={{
            left: r.x,
            top: r.y,
            animation: 'ripple-out .7s cubic-bezier(.22,1,.36,1) forwards',
          }}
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
