import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LOGO_BLOCKS, BRAND } from '@/lib/brand'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------
   Signature opening sequence.
   A continuous seven-scene film that ends by handing its
   assembled sculpture to the interface — never an isolated
   spinner that abruptly disappears.

     Scene 1  darkness · a thin orange light cuts the centre
     Scene 2  five glass blocks emerge from different depths
     Scene 3  the camera drifts between the floating blocks
     Scene 4  controlled magnetic attraction
     Scene 5  the original marker assembles precisely
     Scene 6  a wave of orange energy travels across it
     Scene 7  the camera pulls back — the mark becomes the hero

   Built with GPU transforms so it stays smooth on phones.
   ------------------------------------------------------------ */

type Phase = 'dark' | 'cut' | 'emerge' | 'drift' | 'magnet' | 'form' | 'wave' | 'exit'

const VIEW = 260 // px canvas for the mark
const U = VIEW / 100

/* Where each block drifts in from: x/y offset, z depth, rotation */
const SCATTER = [
  { x: -150, y: -110, z: 340, rx: 54, ry: 34, rz: -34 },
  { x: 190, y: -70, z: 400, rx: -38, ry: 62, rz: 26 },
  { x: 170, y: 130, z: 320, rx: 46, ry: -54, rz: 48 },
  { x: -170, y: 90, z: 380, rx: -62, ry: 28, rz: -42 },
  { x: 110, y: 240, z: 360, rx: 36, ry: 70, rz: 18 },
]

function Dust({ active }: { active: boolean }) {
  const dots = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        angle: (i / 30) * Math.PI * 2,
        r: 110 + Math.random() * 190,
        delay: Math.random() * 0.6,
        size: 1.5 + Math.random() * 3,
      })),
    [],
  )
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full bg-[#ffb16b]"
          style={{ width: d.size, height: d.size, filter: 'blur(0.3px)' }}
          initial={{ x: Math.cos(d.angle) * d.r, y: Math.sin(d.angle) * d.r, opacity: 0 }}
          animate={active ? { x: 0, y: 0, opacity: [0, 0.9, 0] } : { opacity: 0 }}
          transition={{ duration: 1.2, delay: d.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}

/** A single block, rendered as a piece of thick crystal glass. */
function GlassBlock({
  phase,
  index,
}: {
  phase: Phase
  index: number
}) {
  const b = LOGO_BLOCKS[index]
  const s = SCATTER[index]
  const drifting = phase === 'drift'
  const assembling = phase === 'magnet' || phase === 'form' || phase === 'wave' || phase === 'exit'
  const assembled = phase === 'form' || phase === 'wave' || phase === 'exit'
  const emerged = phase === 'emerge' || drifting || assembling

  return (
    <motion.div
      className="absolute"
      style={{
        left: b.x * U,
        top: b.y * U,
        width: b.w * U,
        height: b.h * U,
        transformStyle: 'preserve-3d',
      }}
      initial={{ x: s.x, y: s.y, z: s.z, opacity: 0, rotateX: s.rx, rotateY: s.ry, rotateZ: s.rz }}
      animate={
        assembled
          ? { x: 0, y: 0, z: 0, opacity: 1, rotateX: 0, rotateY: 0, rotateZ: 0 }
          : drifting
            ? {
                x: s.x * 0.12,
                y: s.y * 0.12,
                z: s.z * 0.28,
                opacity: 1,
                rotateX: s.rx * 0.28,
                rotateY: s.ry * 0.3,
                rotateZ: s.rz * 0.3,
              }
            : phase === 'magnet'
              ? {
                  x: s.x * 0.04,
                  y: s.y * 0.04,
                  z: s.z * 0.08,
                  opacity: 1,
                  rotateX: s.rx * 0.08,
                  rotateY: s.ry * 0.1,
                  rotateZ: s.rz * 0.08,
                }
              : emerged
                ? { opacity: 1, x: s.x, y: s.y, z: s.z, rotateX: s.rx, rotateY: s.ry, rotateZ: s.rz }
                : { opacity: 0 }
      }
      transition={{
        duration: assembled ? 0.55 : drifting ? 0.5 : 0.6,
        delay: assembled ? index * 0.035 : index * 0.07,
        ease: assembled ? [0.16, 1, 0.3, 1] : [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden rounded-[3px]"
        style={{
          background:
            'linear-gradient(158deg, rgba(255,255,255,.97) 0%, rgba(255,246,238,.86) 36%, rgba(255,196,150,.72) 100%)',
          border: '1px solid rgba(255,255,255,.55)',
          boxShadow: assembled
            ? '0 1px 0 rgba(255,255,255,.95) inset, 0 -3px 10px rgba(232,93,22,.5) inset, 0 0 22px -2px rgba(255,129,40,.85), 0 20px 44px -14px rgba(0,0,0,.7)'
            : '0 1px 0 rgba(255,255,255,.7) inset, 0 -2px 8px rgba(232,93,22,.35) inset, 0 24px 50px -16px rgba(255,129,40,.55)',
        }}
      >
        {/* curved specular arc — the glass read */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,.85),transparent)]" />
        {/* internal molten core */}
        <span
          className="pointer-events-none absolute inset-x-[18%] bottom-[10%] h-[22%] rounded-full bg-[#ff8128] blur-[5px] transition-opacity duration-500"
          style={{ opacity: assembled ? 0.9 : 0.45 }}
        />
      </div>
    </motion.div>
  )
}

export function SplashSequence({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('dark')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('cut'), 120),
      setTimeout(() => setPhase('emerge'), 520),
      setTimeout(() => setPhase('drift'), 980),
      setTimeout(() => setPhase('magnet'), 1400),
      setTimeout(() => setPhase('form'), 1780),
      setTimeout(() => setPhase('wave'), 2020),
      setTimeout(() => setPhase('exit'), 2420),
      setTimeout(() => setVisible(false), 2900),
      setTimeout(() => onDone(), 3120),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  const skip = () => {
    setVisible(false)
    onDone()
  }

  const assembled = phase === 'form' || phase === 'wave' || phase === 'exit'
  const lit = phase !== 'dark'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="grain fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#050507]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
        >
          {/* ---- environment: layered architectural light ---- */}
          <motion.div
            aria-hidden
            className="absolute h-[60vmin] w-[60vmin] rounded-full blur-[90px]"
            style={{ background: 'radial-gradient(circle, rgba(255,129,40,.72), transparent 70%)' }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{
              opacity: phase === 'exit' ? 0 : [0, 0.7, 0.55, 1],
              scale: assembled ? [1, 1.4, 3.6] : [0.3, 0.9, 1.05],
            }}
            transition={{
              duration: assembled ? 0.9 : 1.1,
              ease: 'easeOut',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_10%,transparent_45%,rgba(0,0,0,.6)_100%)]"
          />

          {/* ---- Scene 1: a thin orange light cuts through the centre ---- */}
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-1/2 w-px -translate-x-1/2 origin-center bg-[linear-gradient(180deg,transparent,#ff8128,transparent)]"
            style={{ boxShadow: '0 0 18px 3px rgba(255,129,40,.9)' }}
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: lit ? ['0vh', '60vh', '120vh'] : 0,
              opacity: phase === 'exit' ? 0 : [0, 1, 0.9, 0],
            }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />

          <Dust active={phase === 'emerge' || phase === 'drift'} />

          {/* ---- the mark ---- */}
          <div
            className="relative"
            style={{
              width: VIEW,
              height: VIEW,
              perspective: 1300,
              transformStyle: 'preserve-3d',
            }}
          >
            {LOGO_BLOCKS.map((b, i) => (
              <GlassBlock key={b.id} phase={phase} index={i} />
            ))}

            {/* Scene 6: a wave of orange energy travels across the mark */}
            {assembled && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-[-10%] w-1/4"
                style={{
                  background:
                    'linear-gradient(90deg,transparent,rgba(255,224,190,.95),transparent)',
                  filter: 'blur(6px)',
                  mixBlendMode: 'screen',
                }}
                initial={{ left: '-25%', opacity: 0 }}
                animate={{ left: ['-25%', '110%'], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
              />
            )}

            {/* expanding energy ring on form */}
            {phase !== 'dark' && phase !== 'cut' && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-[rgba(255,129,40,.55)]"
                initial={{ width: 24, height: 24, x: '-50%', y: '-50%', opacity: 0.85 }}
                animate={
                  assembled
                    ? { width: 820, height: 820, opacity: 0 }
                    : { width: 130, height: 130, opacity: 0.2 }
                }
                transition={{ duration: assembled ? 0.85 : 0.6, ease: 'easeOut' }}
              />
            )}
          </div>

          {/* ---- wordmark, revealed as the mark locks in ---- */}
          <div className="pointer-events-none absolute bottom-[17%] flex flex-col items-center">
            <motion.h1
              className="font-display text-[clamp(1.9rem,9vw,3.3rem)] font-bold tracking-[0.34em] text-[#fdf6ee]"
              style={{ textShadow: '0 0 30px rgba(255,129,40,.55)' }}
              initial={{ opacity: 0, y: 18, letterSpacing: '0.62em' }}
              animate={
                assembled
                  ? { opacity: 1, y: 0, letterSpacing: '0.34em' }
                  : { opacity: 0, y: 18, letterSpacing: '0.62em' }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {BRAND.wordmark}
            </motion.h1>
            <motion.p
              className="mt-3 font-mono text-[11px] uppercase tracking-[0.5em] text-[#ffb16b]"
              initial={{ opacity: 0 }}
              animate={{ opacity: assembled ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              {BRAND.tagline}
            </motion.p>
          </div>

          {/* ---- skip (always available within the 2–3s window) ---- */}
          <button
            onClick={skip}
            className={cn(
              'absolute right-5 top-5 rounded-full border border-[rgba(253,246,238,.18)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[rgba(253,246,238,.7)]',
              'transition-colors hover:border-[rgba(255,129,40,.5)] hover:text-[#ffb16b]',
            )}
          >
            Skip
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.3em] text-[rgba(253,246,238,.28)]">
            Concept prototype · no assets blocking load
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Session-scoped helper: only play the full sequence on the first visit. */
export const SPLASH_KEY = 'fireblaze.splash.seen'
export function shouldPlaySplash() {
  try {
    if (sessionStorage.getItem(SPLASH_KEY)) return false
    sessionStorage.setItem(SPLASH_KEY, '1')
    return true
  } catch {
    return true
  }
}
