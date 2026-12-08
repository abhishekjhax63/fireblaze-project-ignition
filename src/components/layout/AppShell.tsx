import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CinematicBackground } from '@/components/three/CinematicBackground'
import { SideNav } from './SideNav'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'
import { Footer } from './Footer'
import { ContextRail } from './ContextRail'
import { TourOverlay } from './TourOverlay'
import { BlazeAssistant } from '@/components/assistant/BlazeAssistant'

/* Application shell (§4, §17).
   Mobile : compact header · scrollable workspace · floating dock.
   Desktop: compact sidebar · central workspace · contextual right rail. */
export function AppShell() {
  const { pathname } = useLocation()
  return (
    <div className="grain flex min-h-dvh">
      <CinematicBackground />
      <SideNav />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-start gap-6">
          <div className="min-w-0 flex-1">
            <TopBar />
            <div className="px-4 sm:px-6">
              <AnimatePresence mode="wait">
                <motion.main
                  key={pathname}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  id="main"
                  className="pt-4"
                >
                  <Outlet />
                </motion.main>
              </AnimatePresence>
              <Footer />
            </div>
          </div>

          <ContextRail />
        </div>
      </div>

      <BottomNav />
      <BlazeAssistant />
      <TourOverlay />
    </div>
  )
}
