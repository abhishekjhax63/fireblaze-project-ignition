import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LOGO_BLOCKS, BRAND } from '@/lib/brand'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------
   Signature opening sequence (Phase 3).
   The five Fireblaze blocks emerge from 3D space, magnetically
   align into the mark, and the assembled logo ignites — then
   hands off to the interface as one continuous sequence.
   Implemented with GPU transforms so it stays smooth on phones.
   ------------------------------------------------------------ */

type Phase = 'gather' | 'emerge' | 'assemble' | 'ignite' | 'exit'

const VIEW = 240 // px canvas for the mark
const U = VIEW / 100

/* Where each block flies in from (x, y, rotate3d) */
const SCATTER = [
  { x: -180, y: -120, z: 320, rx: 60, ry: 40, rz: -40 },
  { x: 220, y: -60, z: 380, rx: -40, ry: 70, rz: 30 },
  { x: 200, y: 140, z: 300, rx: 50, ry: -60, rz: 60 },
  { x: -200, y: 80, z: 360, rx: -70, ry: 30, rz: -50 },
  { x: 120, y: 260, z: 340, rx: 40, ry: 80, rz: 20 },
]

function Particles({ active }: { active: boolean }) {
  const dots = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        angle: (i / 26) * Math.PI * 2,
        r: 90 + Math.random() * 160,
        delay: Math.random() * 0.5,
        size: 2 + Math.random() * 3,
      })),
    [],
  )
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full bg-[#ffb16b]"
          style={{ width: d.size, height: d.size }}
          initial={{ x: Math.cos(d.angle) * d.r, y: Math.sin(d.angle) * d.r, opacity: 0 }}
          animate={active ? { x: 0, y: 0, opacity: [0, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 1.1, delay: d.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}

export function SplashSequence({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('gather')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('emerge'), 400),
      setTimeout(() => setPhase('assemble'), 1000),
      setTimeout(() => setPhase('ignite'), 1750),
      setTimeout(() => setPhase('exit'), 2250),
      setTimeout(() => setVisible(false), 2650),
      setTimeout(() => onDone(), 2900),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  const skip = () => {
    setVisible(false)
    onDone()
  }

  const assembled = phase === 'assemble' || phase === 'ignite' || phase === 'exit'
  const emerged = phase !== 'gather'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="grain fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#08080a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
        >
          {/* ambient orange light appears from the centre */}
          <motion.div
            aria-hidden
            className="absolute h-[46vmin] w-[46vmin] rounded-full blur-[80px]"
            style={{ background: 'radial-gradient(circle, rgba(255,129,40,.7), transparent 70%)' }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{
              opacity: phase === 'exit' ? 0 : [0, 0.9, 0.7, 1],
              scale: phase === 'ignite' ? [1, 1.5, 3.4] : phase === 'exit' ? 6 : [0.4, 1, 1.1],
            }}
            transition={{ duration: phase === 'ignite' || phase === 'exit' ? 0.8 : 1.1, ease: 'easeOut' }}
          />

          <Particles active={phase === 'gather' || phase === 'emerge'} />

          {/* the mark */}
          <div
            className="relative"
            style={{ width: VIEW, height: VIEW, perspective: 1200, transformStyle: 'preserve-3d' }}
          >
            {LOGO_BLOCKS.map((b, i) => {
              const s = SCATTER[i]
              return (
                <motion.div
                  key={b.id}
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
                      : emerged
                        ? { x: s.x * 0.18, y: s.y * 0.18, z: s.z * 0.35, opacity: 1, rotateX: s.rx * 0.4, rotateY: s.ry * 0.4, rotateZ: s.rz * 0.4 }
                        : { opacity: 0 }
                  }
                  transition={{
                    duration: assembled ? 0.7 : 0.6,
                    delay: assembled ? i * 0.04 : i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div
                    className="h-full w-full rounded-[3px]"
                    style={{
                      background:
                        'linear-gradient(160deg, #fffdfa 0%, #fff5ec 38%, #ffd9b3 100%)',
                      boxShadow: assembled
                        ? '0 1px 0 rgba(255,255,255,.9) inset, 0 -2px 6px rgba(232,93,22,.35) inset, 0 12px 30px -10px rgba(255,129,40,.8)'
                        : '0 1px 0 rgba(255,255,255,.7) inset, 0 18px 40px -12px rgba(255,129,40,.55)',
                    }}
                  />
                </motion.div>
              )
            })}

            {/* energy pulse through the gaps */}
            {assembled && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.9, delay: 0.15 }}
              >
                <span className="absolute left-[24%] top-[16%] h-[70%] w-px bg-[linear-gradient(180deg,transparent,#ff8128,transparent)] shadow-[0_0_12px_2px_rgba(255,129,40,.9)]" />
              </motion.div>
            )}

            {/* expanding energy wave */}
            {phase !== 'gather' && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-[rgba(255,129,40,.6)]"
                initial={{ width: 20, height: 20, x: '-50%', y: '-50%', opacity: 0.9 }}
                animate={
                  phase === 'ignite' || phase === 'exit'
                    ? { width: 760, height: 760, opacity: 0 }
                    : { width: 120, height: 120, opacity: 0.25 }
                }
                transition={{ duration: phase === 'ignite' || phase === 'exit' ? 0.7 : 0.6, ease: 'easeOut' }}
              />
            )}
          </div>

          {/* wordmark */}
          <div className="pointer-events-none absolute bottom-[calc(18%_-_10px)] flex flex-col items-center">
            <motion.h1
              className="font-display text-[clamp(1.8rem,9vw,3.2rem)] font-bold tracking-[0.34em] text-[#fff5ec]"
              initial={{ opacity: 0, y: 16, letterSpacing: '0.6em' }}
              animate={
                phase === 'ignite' || phase === 'exit'
                  ? { opacity: 1, y: 0, letterSpacing: '0.34em' }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {BRAND.wordmark}
            </motion.h1>
            <motion.p
              className="mt-3 font-mono text-[11px] uppercase tracking-[0.5em] text-[#ffb16b]"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'ignite' || phase === 'exit' ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {BRAND.tagline}
            </motion.p>
          </div>

          {/* skip */}
          <button
            onClick={skip}
            className={cn(
              'absolute right-5 top-5 rounded-full border border-[rgba(255,245,236,.18)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[rgba(255,245,236,.7)]',
              'transition-colors hover:border-[rgba(255,129,40,.5)] hover:text-[#ffb16b]',
            )}
          >
            Skip
          </button>

          {/* honest note: no fake progress bar, real timing only */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.3em] text-[rgba(255,245,236,.3)]">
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
