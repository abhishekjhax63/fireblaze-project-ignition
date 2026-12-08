import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CinematicBackground } from '@/components/three/CinematicBackground'
import { SideNav } from './SideNav'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'
import { Footer } from './Footer'
import { TourOverlay } from './TourOverlay'
import { BlazeAssistant } from '@/components/assistant/BlazeAssistant'

export function AppShell() {
  const { pathname } = useLocation()
  return (
    <div className="grain flex min-h-dvh">
      <CinematicBackground />
      <SideNav />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
          <TopBar />
          <AnimatePresence mode="wait">
            <motion.main
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              id="main"
              className="pb-6"
            >
              <Outlet />
            </motion.main>
          </AnimatePresence>
          <Footer />
        </div>
      </div>

      <BottomNav />
      <BlazeAssistant />
      <TourOverlay />
    </div>
  )
}
