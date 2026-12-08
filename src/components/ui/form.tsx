import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export function Field({
  label,
  hint,
  children,
  required,
  className,
}: {
  label: string
  hint?: string
  children: ReactNode
  required?: boolean
  className?: string
}) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="flex items-center gap-1 text-[12px] font-semibold text-2">
        {label}
        {required && <span className="text-[#ff8128]">*</span>}
      </span>
      {children}
      {hint && <span className="text-[11px] text-3">{hint}</span>}
    </label>
  )
}

const base =
  'w-full rounded-2xl border border-[var(--hairline)] bg-[var(--glass-bg)] px-3.5 py-2.5 text-[13.5px] text-1 outline-none transition-colors placeholder:text-3 focus:border-[rgba(255,129,40,.55)] focus:bg-[var(--glass-bg-2)]'

export function TextInput({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(base, 'h-11', className)} {...rest} />
}

export function TextArea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(base, 'min-h-[92px] resize-y leading-relaxed', className)} {...rest} />
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(base, 'h-11 appearance-none bg-[var(--surface)] pr-9', className)}
      {...rest}
    >
      {children}
    </select>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
  id,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
  id: string
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <div className="text-[13.5px] font-semibold text-1">{label}</div>
        {description && <div className="mt-0.5 text-[11.5px] text-3">{description}</div>}
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 h-6 w-11 shrink-0 rounded-full border transition-colors duration-300',
          checked
            ? 'border-[rgba(255,129,40,.5)] bg-[linear-gradient(90deg,#E85D16,#FF8128)]'
            : 'border-[var(--hairline-strong)] bg-[var(--hairline)]',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300',
            checked ? 'translate-x-[22px]' : 'translate-x-0.5',
          )}
        />
      </button>
    </div>
  )
}

export function Checkbox({
  checked,
  onChange,
  label,
  id,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  id: string
}) {
  return (
    <button
      id={id}
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2.5 text-[13px] text-2"
    >
      <span
        className={cn(
          'grid h-5 w-5 place-items-center rounded-md border transition-colors',
          checked
            ? 'border-[#ff8128] bg-[#ff8128] text-[#1a0d02]'
            : 'border-[var(--hairline-strong)] bg-[var(--glass-bg)]',
        )}
      >
        {checked && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4">
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
      {label}
    </button>
  )
}
