import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * Layered cinematic environment (Phase 17).
 * Volumetric spotlights, slow architectural beams and section-aware
 * lighting. Everything sits behind content and never reduces contrast.
 */

type Mood = {
  key: string
  glow: string
  glow2: string
  beam: string
  warmth: number
}

const MOODS: Record<string, Mood> = {
  learn: { key: 'learn', glow: 'rgba(255,129,40,.20)', glow2: 'rgba(255,177,107,.10)', beam: 'rgba(255,150,60,.16)', warmth: 1 },
  compete: { key: 'compete', glow: 'rgba(255,160,40,.22)', glow2: 'rgba(232,93,22,.12)', beam: 'rgba(255,175,60,.20)', warmth: 1.05 },
  arena: { key: 'arena', glow: 'rgba(255,180,60,.24)', glow2: 'rgba(232,93,22,.16)', beam: 'rgba(255,190,80,.24)', warmth: 1.1 },
  community: { key: 'community', glow: 'rgba(255,129,40,.15)', glow2: 'rgba(255,177,107,.09)', beam: 'rgba(255,150,60,.12)', warmth: 0.95 },
  achievements: { key: 'achievements', glow: 'rgba(255,177,107,.22)', glow2: 'rgba(255,129,40,.10)', beam: 'rgba(255,200,130,.18)', warmth: 1.1 },
  campusx: { key: 'campusx', glow: 'rgba(255,129,40,.18)', glow2: 'rgba(255,245,236,.07)', beam: 'rgba(255,170,90,.16)', warmth: 1 },
  career: { key: 'career', glow: 'rgba(255,129,40,.14)', glow2: 'rgba(232,93,22,.08)', beam: 'rgba(255,150,60,.12)', warmth: 0.9 },
  presentation: { key: 'presentation', glow: 'rgba(255,177,107,.24)', glow2: 'rgba(255,129,40,.12)', beam: 'rgba(255,190,120,.2)', warmth: 1.1 },
  default: { key: 'default', glow: 'rgba(255,129,40,.18)', glow2: 'rgba(255,177,107,.08)', beam: 'rgba(255,150,60,.14)', warmth: 1 },
}

function moodFor(path: string): Mood {
  if (path.includes('hackathon')) return MOODS.arena
  if (path.includes('challenges')) return MOODS.compete
  if (path.includes('lesson') || path.includes('learn') || path.includes('course')) return MOODS.learn
  if (path.includes('community')) return MOODS.community
  if (path.includes('achievements')) return MOODS.achievements
  if (path.includes('campusx')) return MOODS.campusx
  if (path.includes('career')) return MOODS.career
  if (path.includes('presentation')) return MOODS.presentation
  return MOODS.default
}

export function CinematicBackground() {
  const { pathname } = useLocation()
  const mood = moodFor(pathname)

  const { scrollYProgress } = useScroll()
  const parallax = useSpring(useTransform(scrollYProgress, [0, 1], [0, -140]), {
    stiffness: 60,
    damping: 30,
  })

  // pointer-driven spotlight (desktop only)
  const px = useMotionValue(50)
  const py = useMotionValue(30)
  const sx = useSpring(px, { stiffness: 40, damping: 25 })
  const sy = useSpring(py, { stiffness: 40, damping: 25 })
  const spotX = useTransform(sx, (v) => `${v}%`)
  const spotY = useTransform(sy, (v) => `${v}%`)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth) * 100)
      py.set((e.clientY / window.innerHeight) * 100)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [px, py])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[var(--canvas)]" />

      {/* mood glow — re-keyed so it cross-fades between sections */}
      <motion.div
        key={mood.key}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <div
          className="absolute -top-[20%] left-1/2 h-[70vh] w-[110vw] -translate-x-1/2 rounded-[50%] blur-[80px]"
          style={{ background: `radial-gradient(60% 60% at 50% 40%, ${mood.glow}, transparent 70%)` }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] h-[60vh] w-[80vw] rounded-[50%] blur-[90px]"
          style={{ background: `radial-gradient(50% 50% at 60% 50%, ${mood.glow2}, transparent 70%)` }}
        />
      </motion.div>

      {/* architectural light beams */}
      <motion.div style={{ y: parallax }} className="absolute inset-0">
        {[
          { left: '8%', delay: 0, w: 90, dur: 26 },
          { left: '38%', delay: 3, w: 60, dur: 34 },
          { left: '68%', delay: 6, w: 120, dur: 30 },
        ].map((b, i) => (
          <motion.div
            key={i}
            className="absolute -top-1/3 h-[160%] origin-top"
            style={{
              left: b.left,
              width: b.w,
              background: `linear-gradient(180deg, ${mood.beam}, transparent 72%)`,
              filter: 'blur(26px)',
              transform: 'rotate(14deg)',
            }}
            animate={{ opacity: [0.12, 0.22, 0.12], x: [0, 24, 0] }}
            transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </motion.div>

      {/* pointer spotlight */}
      <motion.div
        className="absolute h-[42vh] w-[42vh] rounded-full opacity-[.32] blur-[70px]"
        style={{
          left: spotX,
          top: spotY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(255,129,40,.18), transparent 70%)',
        }}
      />

      {/* fine grid + warm vignette */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_55%,rgba(122,62,22,.06)_100%)]" />
    </div>
  )
}
