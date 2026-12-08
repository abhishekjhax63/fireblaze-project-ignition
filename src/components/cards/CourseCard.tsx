import { NavLink } from 'react-router-dom'
import { Clock, Signal, ArrowUpRight } from 'lucide-react'
import type { Course } from '@/data/fireblaze'
import { Chip, Progress } from '@/components/ui/primitives'
import { DepthSurface } from '@/components/ui/DepthSurface'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------
   Procedural course artwork — a small dimensional illustration
   per discipline. Consistent, lightweight, no external assets.
   ------------------------------------------------------------ */
export function CourseArt({ category, className }: { category: string; className?: string }) {
  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--hairline)]',
        className,
      )}
      style={{ background: 'radial-gradient(120% 120% at 20% 0%, rgba(255,121,31,.22), rgba(9,9,11,.4))' }}
      aria-hidden
    >
      <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="art-c" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFC28A" />
            <stop offset="100%" stopColor="#FF4500" />
          </linearGradient>
          <linearGradient id="art-w" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#ffc28a" />
          </linearGradient>
          <radialGradient id="art-halo">
            <stop offset="0%" stopColor="rgba(255,121,31,.65)" />
            <stop offset="100%" stopColor="rgba(255,121,31,0)" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="100" r="86" fill="url(#art-halo)" />

        {category === 'Full Stack' && (
          <g>
            <rect x="66" y="42" width="188" height="116" rx="12" fill="url(#art-w)" stroke="url(#art-c)" strokeWidth="2" />
            <rect x="66" y="42" width="188" height="24" rx="12" fill="url(#art-c)" opacity=".9" />
            <circle cx="82" cy="54" r="3.4" fill="#F8F9FC" />
            <circle cx="94" cy="54" r="3.4" fill="#F8F9FC" opacity=".7" />
            <rect x="84" y="80" width="86" height="9" rx="4.5" fill="#FF4500" opacity=".55" />
            <rect x="84" y="97" width="132" height="9" rx="4.5" fill="#FF791F" opacity=".4" />
            <rect x="84" y="114" width="104" height="9" rx="4.5" fill="#FFC28A" opacity=".5" />
            <rect x="84" y="131" width="64" height="9" rx="4.5" fill="#FF4500" opacity=".35" />
          </g>
        )}

        {(category === 'Data Science' || category === 'Data Analytics' || category === 'Machine Learning') && (
          <g>
            <rect x="88" y="120" width="20" height="34" rx="5" fill="url(#art-c)" opacity=".85" />
            <rect x="118" y="96" width="20" height="58" rx="5" fill="url(#art-c)" />
            <rect x="148" y="72" width="20" height="82" rx="5" fill="url(#art-c)" opacity=".9" />
            <rect x="178" y="52" width="20" height="102" rx="5" fill="url(#art-c)" opacity=".75" />
            <path d="M96 118 L128 92 L158 66 L190 44" fill="none" stroke="#F8F9FC" strokeWidth="3" strokeLinecap="round" opacity=".85" />
            <circle cx="190" cy="44" r="6" fill="#F8F9FC" />
          </g>
        )}

        {category === 'Generative AI' && (
          <g>
            <circle cx="160" cy="100" r="46" fill="none" stroke="url(#art-c)" strokeWidth="2.4" />
            <circle cx="160" cy="100" r="24" fill="url(#art-w)" stroke="url(#art-c)" strokeWidth="2" />
            {[0, 60, 120, 180, 240, 300].map((a) => {
              const rad = (a * Math.PI) / 180
              const x = 160 + Math.cos(rad) * 46
              const y = 100 + Math.sin(rad) * 46
              return <circle key={a} cx={x} cy={y} r="5.5" fill="#FF791F" />
            })}
            <path d="M160 76 L160 124 M136 100 L184 100" stroke="#FF4500" strokeWidth="2" opacity=".6" />
          </g>
        )}

        {category === 'Python' && (
          <g transform="translate(160 100)">
            <path d="M-30 -30 q0 -22 22 -22 h16 q22 0 22 22 v22 q0 14 -14 14 h-32 q-14 0 -14 14 z" fill="url(#art-c)" />
            <circle cx="-12" cy="-24" r="4" fill="#F8F9FC" />
            <path d="M30 30 q0 22 -22 22 h-16 q-22 0 -22 -22 v-22 q0 -14 14 -14 h32 q14 0 14 -14 z" fill="url(#art-w)" stroke="url(#art-c)" strokeWidth="2" />
            <circle cx="12" cy="24" r="4" fill="#FF4500" />
          </g>
        )}

        {category === 'Cloud' && (
          <g>
            <path
              d="M104 128 a30 30 0 0 1 4 -59 a38 38 0 0 1 72 -6 a30 30 0 0 1 24 65 z"
              fill="url(#art-w)"
              stroke="url(#art-c)"
              strokeWidth="2.4"
            />
            <rect x="120" y="86" width="80" height="10" rx="5" fill="#FF791F" opacity=".35" />
            <rect x="132" y="104" width="56" height="10" rx="5" fill="#FF4500" opacity=".3" />
          </g>
        )}

        {!['Full Stack', 'Data Science', 'Data Analytics', 'Machine Learning', 'Generative AI', 'Python', 'Cloud'].includes(
          category,
        ) && (
          <g>
            <circle cx="160" cy="100" r="52" fill="url(#art-w)" stroke="url(#art-c)" strokeWidth="2.4" />
            <path d="M160 74 l0 52 M134 100 l52 0" stroke="#FF791F" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,rgba(9,9,11,.45))]" />
    </div>
  )
}

export function CourseCard({
  course,
  progress,
  className,
}: {
  course: Course
  progress?: number
  className?: string
}) {
  return (
    <DepthSurface
      surface="glass"
      tilt={5}
      className={cn('edge-light group rounded-3xl hover:border-[var(--hairline-strong)]', className)}
    >
      <NavLink
        to={`/courses/${course.id}`}
        className="flex flex-col gap-3 rounded-3xl p-3 transition-transform duration-300 hover:-translate-y-1"
      >
        <CourseArt category={course.category} />
        <div className="flex flex-1 flex-col px-1 pb-1">
          <div className="flex items-center gap-2">
            <Chip tone="blaze">{course.category}</Chip>
            {course.tag && <Chip tone="muted">{course.tag}</Chip>}
          </div>
          <h3 className="mt-2.5 font-display text-[15px] font-bold leading-snug tracking-[-0.01em] text-1">
            {course.short}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-2">{course.summary}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11.5px] text-3">
            <span className="inline-flex items-center gap-1">
              <Signal size={12} /> {course.difficulty}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} /> {course.duration}
            </span>
            <span className="font-mono text-[11px] text-[var(--accent-ink)]">{course.fee}</span>
          </div>

          {typeof progress === 'number' && (
            <div className="mt-3">
              <div className="mb-1.5 flex justify-between text-[11px] text-3">
                <span>Progress</span>
                <span className="font-mono">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-[var(--hairline)] pt-3">
            <span className="text-[11.5px] text-3">{course.mode}</span>
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-accent">
              View course
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </NavLink>
    </DepthSurface>
  )
}
