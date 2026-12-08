import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'

function diff(target: number) {
  const ms = Math.max(0, target - Date.now())
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms % 86400000) / 3600000),
    minutes: Math.floor((ms % 3600000) / 60000),
    seconds: Math.floor((ms % 60000) / 1000),
    done: ms <= 0,
  }
}

/** Animated countdown driven by a real target timestamp. */
export function Countdown({
  target,
  className,
  compact,
  doneLabel = 'Concluded',
}: {
  target: number
  className?: string
  compact?: boolean
  doneLabel?: string
}) {
  const [t, setT] = useState(() => diff(target))

  useEffect(() => {
    if (t.done) return
    const id = setInterval(() => setT(diff(target)), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, t.done])

  if (t.done) {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7ddc9a]',
          className,
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#7ddc9a]" />
        {doneLabel}
      </span>
    )
  }

  const cells = [
    { label: 'Days', value: t.days },
    { label: 'Hrs', value: t.hours },
    { label: 'Min', value: t.minutes },
    { label: 'Sec', value: t.seconds },
  ]

  return (
    <div className={cn('flex items-center gap-2', className)} aria-label="Time remaining">
      {cells.map((c) => (
        <div
          key={c.label}
          className={cn(
            'glass edge-light flex flex-col items-center rounded-xl',
            compact ? 'min-w-[44px] px-2.5 py-1.5' : 'min-w-[56px] px-3 py-2',
          )}
        >
          <span
            className={cn(
              'font-display font-bold tabular-nums text-1',
              compact ? 'text-[15px]' : 'text-xl',
            )}
          >
            {String(c.value).padStart(2, '0')}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-3">{c.label}</span>
        </div>
      ))}
    </div>
  )
}
