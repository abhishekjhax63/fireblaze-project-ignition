import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LOGO_BLOCKS, BRAND } from '@/lib/brand'
import { FireblazeMark } from './FireblazeLogo'
import { useTheme } from '@/store/theme'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------
   Signature opening sequence (§4 — Project Inferno).

   A dark obsidian environment. Five white-ceramic / crystal
   components emerge from the darkness with independent 3D
   rotation, orange light travelling their edges, then they
   magnetically assemble into the exact Fireblaze mark. An orange
   glass enclosure forms behind the mark, a controlled energy
   pulse crosses it, and the finished mark hands off to the
   application header through a shared-element transition.

   Runs ~2.3s, plays once per session, and honours reduced motion.
   ------------------------------------------------------------ */

type Phase = 'studio' | 'emerge' | 'drift' | 'magnet' | 'form' | 'wave' | 'handoff'

const VIEW = 240 // px canvas for the mark
const U = VIEW / 100

/* Where each block drifts in from: x/y offset, z depth, rotation */
const SCATTER = [
  { x: -150, y: -110, z: 340, rx: 54, ry: 34, rz: -32 },
  { x: 180, y: -70, z: 400, rx: -36, ry: 60, rz: 26 },
  { x: 166, y: 128, z: 320, rx: 46, ry: -52, rz: 44 },
  { x: -166, y: 90, z: 380, rx: -60, ry: 28, rz: -40 },
  { x: 108, y: 234, z: 360, rx: 34, ry: 66, rz: 18 },
]

/** Camera distance per phase — the mark settles as the camera pulls back. */
const CAMERA: Record<Phase, number> = {
  studio: 1.3,
  emerge: 1.24,
  drift: 1.12,
  magnet: 1.05,
  form: 1,
  wave: 1,
  handoff: 0.84,
}

/** A block: white ceramic body with orange-lit crystal edges. */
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
              x: s.x * 0.12,
              y: s.y * 0.12,
              z: s.z * 0.26,
              opacity: 1,
              rotateX: s.rx * 0.26,
              rotateY: s.ry * 0.28,
              rotateZ: s.rz * 0.28,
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
            'linear-gradient(160deg, #ffffff 0%, #f4f6fa 38%, #d7dbe4 74%, #b9bfcc 100%)',
          border: '1px solid rgba(255,255,255,.78)',
          boxShadow: assembled
            ? '0 1px 0 rgba(255,255,255,1) inset, 0 -5px 14px rgba(255,69,0,.42) inset, 0 14px 34px -12px rgba(0,0,0,.95), 0 0 26px -4px rgba(255,121,31,.7)'
            : '0 1px 0 rgba(255,255,255,.95) inset, 0 -3px 10px rgba(255,69,0,.28) inset, 0 26px 52px -18px rgba(0,0,0,.9), 0 0 18px -6px rgba(255,121,31,.5)',
        }}
      >
        {/* curved specular arc — the polished ceramic read */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,.95),transparent)]" />
        {/* crystal facet catching the studio light */}
        <span className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)] opacity-70" />
        {/* orange light travelling the bottom edge */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,121,31,1),transparent)]" />
        {/* internal molten core */}
        <span
          className="pointer-events-none absolute inset-x-[16%] bottom-[8%] h-[24%] rounded-full bg-[#ff4500] blur-[6px] transition-opacity duration-500"
          style={{ opacity: assembled ? 0.9 : 0.4 }}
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
              'radial-gradient(120% 92% at 50% 36%, #16161c 0%, #0b0b0e 50%, #050507 100%)',
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduced ? 0.2 : 0.32, ease: 'easeInOut' } }}
        >
          {/* orange studio bloom behind the mark */}
          <motion.div
            aria-hidden
            className="absolute h-[64vmin] w-[64vmin] rounded-full blur-[90px]"
            style={{ background: 'radial-gradient(circle, rgba(255,121,31,.45), transparent 70%)' }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{
              opacity: assembled ? [0.55, 0.95, 0.75] : [0.4, 0.7, 0.55],
              scale: assembled ? [1, 1.2, 1.12] : [0.6, 1.04, 1],
            }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          {/* obsidian vignette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_95%_at_50%_10%,transparent_46%,rgba(0,0,0,.8)_100%)]"
          />

          {/* camera stage — pulls back as the mark settles */}
          <motion.div
            className="relative"
            style={{ perspective: 1300, transformStyle: 'preserve-3d' }}
            animate={{ scale: CAMERA[phase] }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative"
              style={{ width: VIEW, height: VIEW, transformStyle: 'preserve-3d' }}
            >
              {/* orange glass enclosure that forms behind the assembled mark */}
              {assembled && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute -inset-8 rounded-[2.2rem]"
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(255,121,31,.34), rgba(255,69,0,.16))',
                    border: '1px solid rgba(255,194,138,.42)',
                    boxShadow:
                      '0 34px 80px -34px rgba(255,69,0,.75), 0 0 0 1px rgba(255,255,255,.06) inset, 0 1px 0 rgba(255,255,255,.28) inset',
                    backdropFilter: 'blur(8px)',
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

              {/* controlled energy pulse travelling across the mark */}
              {phase === 'wave' && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-[-14%] w-1/4"
                  style={{
                    background:
                      'linear-gradient(90deg,transparent,rgba(255,194,138,.95),rgba(255,69,0,.9),transparent)',
                    filter: 'blur(7px)',
                    mixBlendMode: 'screen',
                  }}
                  initial={{ left: '-25%', opacity: 0 }}
                  animate={{ left: ['-25%', '110%'], opacity: [0, 0.95, 0.95, 0] }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                />
              )}

              {/* expanding energy ring on form */}
              {(phase === 'magnet' || assembled) && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-[rgba(255,121,31,.55)]"
                  initial={{ width: 24, height: 24, x: '-50%', y: '-50%', opacity: 0.7 }}
                  animate={
                    assembled
                      ? { width: 660, height: 660, opacity: 0 }
                      : { width: 240, height: 240, opacity: 0.3 }
                  }
                  transition={{ duration: assembled ? 0.8 : 0.6, ease: 'easeOut' }}
                />
              )}
            </div>
          </motion.div>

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
              Learning Operating System
            </motion.p>
          </div>

          {/* skip — always available within the window */}
          <button
            onClick={skip}
            className={cn(
              'absolute right-5 top-5 rounded-full border border-[var(--hairline-strong)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-2',
              'transition-colors hover:border-[rgba(255,121,31,.5)] hover:text-accent',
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
