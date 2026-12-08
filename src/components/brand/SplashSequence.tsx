import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LOGO_BLOCKS, BRAND } from '@/lib/brand'
import { FireblazeMark } from './FireblazeLogo'
import { useTheme } from '@/store/theme'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------
   Signature opening sequence (§3).

   A warm-ivory studio: five white-ceramic blocks emerge from
   different depths with independent 3D rotation, an orange light
   travels their polished edges, then they magnetically assemble
   into the exact Fireblaze mark. An orange glass surface forms
   behind, and the finished mark hands off to the application
   header through a shared-element transition (layoutId).

   Runs ~2.3s, plays once per session, and honours reduced motion.
   ------------------------------------------------------------ */

type Phase = 'studio' | 'emerge' | 'drift' | 'magnet' | 'form' | 'wave' | 'handoff'

const VIEW = 240 // px canvas for the mark
const U = VIEW / 100

/* Where each block drifts in from: x/y offset, z depth, rotation */
const SCATTER = [
  { x: -140, y: -100, z: 320, rx: 50, ry: 30, rz: -30 },
  { x: 170, y: -64, z: 380, rx: -34, ry: 56, rz: 24 },
  { x: 156, y: 120, z: 300, rx: 42, ry: -48, rz: 42 },
  { x: -156, y: 84, z: 360, rx: -56, ry: 26, rz: -38 },
  { x: 100, y: 220, z: 340, rx: 32, ry: 62, rz: 16 },
]

/** A single block, rendered as a piece of white ceramic with polished edges. */
function CeramicBlock({ phase, index }: { phase: Phase; index: number }) {
  const b = LOGO_BLOCKS[index]
  const s = SCATTER[index]
  const assembled = phase === 'form' || phase === 'wave' || phase === 'handoff'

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
          : {
              x: s.x * 0.1,
              y: s.y * 0.1,
              z: s.z * 0.24,
              opacity: 1,
              rotateX: s.rx * 0.24,
              rotateY: s.ry * 0.26,
              rotateZ: s.rz * 0.26,
            }
      }
      transition={{
        duration: assembled ? 0.5 : 0.62,
        delay: index * (assembled ? 0.03 : 0.06),
        ease: assembled ? [0.16, 1, 0.3, 1] : [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden rounded-[3px]"
        style={{
          background:
            'linear-gradient(160deg, #ffffff 0%, #fff8f0 42%, #ffe6ce 100%)',
          border: '1px solid rgba(255,255,255,.95)',
          boxShadow: assembled
            ? '0 1px 0 rgba(255,255,255,1) inset, 0 -3px 10px rgba(244,81,22,.3) inset, 0 8px 22px -10px rgba(200,90,20,.45), 0 0 16px -4px rgba(255,129,40,.5)'
            : '0 1px 0 rgba(255,255,255,.9) inset, 0 -2px 8px rgba(244,81,22,.2) inset, 0 18px 40px -16px rgba(200,90,20,.4)',
        }}
      >
        {/* curved specular arc — the polished ceramic read */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,.9),transparent)]" />
        {/* orange light travelling the bottom edge */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,129,40,.85),transparent)]" />
        {/* internal molten core */}
        <span
          className="pointer-events-none absolute inset-x-[18%] bottom-[10%] h-[22%] rounded-full bg-[#ff8128] blur-[5px] transition-opacity duration-500"
          style={{ opacity: assembled ? 0.85 : 0.35 }}
        />
      </div>
    </motion.div>
  )
}

export function SplashSequence({ onDone }: { onDone: () => void }) {
  const prefReduced = useTheme((s) => s.reducedMotion)
  const reduced =
    prefReduced ||
    (typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const [phase, setPhase] = useState<Phase>('studio')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reduced) {
      const t = setTimeout(() => {
        setVisible(false)
        onDone()
      }, 500)
      return () => clearTimeout(t)
    }
    const timers = [
      setTimeout(() => setPhase('emerge'), 180),
      setTimeout(() => setPhase('drift'), 560),
      setTimeout(() => setPhase('magnet'), 980),
      setTimeout(() => setPhase('form'), 1360),
      setTimeout(() => setPhase('wave'), 1660),
      setTimeout(() => setPhase('handoff'), 2000),
      setTimeout(() => setVisible(false), 2160),
      setTimeout(() => onDone(), 2300),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone, reduced])

  const skip = () => {
    setVisible(false)
    onDone()
  }

  const assembled = phase === 'form' || phase === 'wave' || phase === 'handoff'
  const handoff = phase === 'handoff'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 34%, #fffdfa 0%, #fff6ed 46%, #ffead6 100%)',
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduced ? 0.2 : 0.32, ease: 'easeInOut' } }}
        >
          {/* studio bloom behind the mark */}
          <motion.div
            aria-hidden
            className="absolute h-[62vmin] w-[62vmin] rounded-full blur-[80px]"
            style={{ background: 'radial-gradient(circle, rgba(255,129,40,.4), transparent 70%)' }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{
              opacity: assembled ? [0.5, 0.9, 0.7] : [0.35, 0.6, 0.5],
              scale: assembled ? [1, 1.18, 1.1] : [0.6, 1.02, 1],
            }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_95%_at_50%_8%,transparent_52%,rgba(122,62,22,.09)_100%)]"
          />

          {/* the mark */}
          <div
            className="relative"
            style={{ width: VIEW, height: VIEW, perspective: 1200, transformStyle: 'preserve-3d' }}
          >
            {/* orange glass surface that forms behind the assembled mark */}
            {assembled && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute -inset-6 rounded-[2rem]"
                style={{
                  background:
                    'linear-gradient(160deg, rgba(255,177,107,.5), rgba(244,81,22,.28))',
                  boxShadow: '0 20px 50px -22px rgba(244,81,22,.7)',
                  backdropFilter: 'blur(6px)',
                }}
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              />
            )}

            {!handoff &&
              LOGO_BLOCKS.map((b, i) => <CeramicBlock key={b.id} phase={phase} index={i} />)}

            {/* shared-element handoff — morphs into the header emblem */}
            {handoff && (
              <motion.div
                layoutId="fireblaze-emblem"
                transition={{ type: 'spring', stiffness: 240, damping: 30 }}
                className="absolute inset-0 grid place-items-center"
              >
                <FireblazeMark size={VIEW * 0.92} />
              </motion.div>
            )}

            {/* orange energy travelling across the mark */}
            {phase === 'wave' && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-[-10%] w-1/4"
                style={{
                  background: 'linear-gradient(90deg,transparent,rgba(255,129,40,.85),transparent)',
                  filter: 'blur(6px)',
                  mixBlendMode: 'multiply',
                }}
                initial={{ left: '-25%', opacity: 0 }}
                animate={{ left: ['-25%', '110%'], opacity: [0, 0.9, 0.9, 0] }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
            )}

            {/* expanding energy ring on form */}
            {(phase === 'magnet' || assembled) && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-[rgba(255,129,40,.5)]"
                initial={{ width: 24, height: 24, x: '-50%', y: '-50%', opacity: 0.7 }}
                animate={
                  assembled
                    ? { width: 640, height: 640, opacity: 0 }
                    : { width: 220, height: 220, opacity: 0.25 }
                }
                transition={{ duration: assembled ? 0.8 : 0.6, ease: 'easeOut' }}
              />
            )}
          </div>

          {/* wordmark, revealed as the mark locks in */}
          <div className="pointer-events-none absolute bottom-[18%] flex flex-col items-center">
            <motion.h1
              className="font-display text-[clamp(1.5rem,7vw,2.4rem)] font-bold tracking-[0.3em] text-1"
              initial={{ opacity: 0, y: 14, letterSpacing: '0.5em' }}
              animate={
                assembled
                  ? { opacity: 1, y: 0, letterSpacing: '0.3em' }
                  : { opacity: 0, y: 14, letterSpacing: '0.5em' }
              }
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {BRAND.wordmark}
            </motion.h1>
            <motion.p
              className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.46em] text-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: assembled ? 1 : 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              {BRAND.tagline}
            </motion.p>
          </div>

          {/* skip — always available within the window */}
          <button
            onClick={skip}
            className={cn(
              'absolute right-5 top-5 rounded-full border border-[var(--hairline-strong)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-2',
              'transition-colors hover:border-[rgba(255,129,40,.5)] hover:text-accent',
            )}
          >
            Skip
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.3em] text-3">
            Fireblaze OS · independent concept
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Session-scoped helper: only play the sequence on the first visit. */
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
