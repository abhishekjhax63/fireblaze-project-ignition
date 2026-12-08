import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X, Compass } from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { TOUR_STOPS, useTour } from '@/store/tour'

/** Floating tour controller — visible only while a guided tour is active. */
export function TourOverlay() {
  const { index, next, prev, end } = useTour()
  const navigate = useNavigate()

  useEffect(() => {
    if (index !== null) navigate(TOUR_STOPS[index].path)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  const stop = index !== null ? TOUR_STOPS[index] : null

  return (
    <AnimatePresence>
      {stop && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed inset-x-3 bottom-24 z-[80] mx-auto max-w-lg lg:bottom-6"
        >
          <div className="glass-strong edge-light flex items-center gap-3 rounded-3xl p-3 pl-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFC28A,#FF4500)] text-[#1a0d02]">
              <Compass size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-3">
                Product tour · {(index ?? 0) + 1}/{TOUR_STOPS.length}
              </div>
              <div className="truncate text-[13.5px] font-semibold text-1">{stop.title}</div>
              <div className="truncate text-[11.5px] text-2">{stop.blurb}</div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                aria-label="Previous stop"
                disabled={index === 0}
                onClick={prev}
                className="grid h-9 w-9 place-items-center rounded-xl text-2 transition-colors hover:text-1 disabled:opacity-40"
              >
                <ArrowLeft size={16} />
              </button>
              {index === TOUR_STOPS.length - 1 ? (
                <GlassButton size="sm" onClick={end}>
                  Finish
                </GlassButton>
              ) : (
                <button
                  aria-label="Next stop"
                  onClick={next}
                  className="grid h-9 w-9 place-items-center rounded-xl text-2 transition-colors hover:text-1"
                >
                  <ArrowRight size={16} />
                </button>
              )}
              <button
                aria-label="End tour"
                onClick={end}
                className="grid h-9 w-9 place-items-center rounded-xl text-3 transition-colors hover:text-1"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
