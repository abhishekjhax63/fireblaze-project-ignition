import { Suspense, lazy, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { SplashSequence, shouldPlaySplash } from '@/components/brand/SplashSequence'
import { useTheme, applyTheme } from '@/store/theme'
import { FireblazeMark } from '@/components/brand/FireblazeLogo'

/* ---- page-level code splitting ---- */
const Landing = lazy(() => import('@/pages/Landing'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Learn = lazy(() => import('@/pages/Learn'))
const CourseDetail = lazy(() => import('@/pages/CourseDetail'))
const Lesson = lazy(() => import('@/pages/Lesson'))
const Challenges = lazy(() => import('@/pages/Challenges'))
const Hackathons = lazy(() => import('@/pages/Hackathons'))
const HackathonDetail = lazy(() => import('@/pages/HackathonDetail'))
const Community = lazy(() => import('@/pages/Community'))
const CampusX = lazy(() => import('@/pages/CampusX'))
const Achievements = lazy(() => import('@/pages/Achievements'))
const Career = lazy(() => import('@/pages/Career'))
const Ecosystem = lazy(() => import('@/pages/Ecosystem'))
const Profile = lazy(() => import('@/pages/Profile'))
const Settings = lazy(() => import('@/pages/Settings'))
const Presentation = lazy(() => import('@/pages/Presentation'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function RouteFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-pulse-glow">
          <FireblazeMark size={44} />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-3">Igniting…</span>
      </div>
    </div>
  )
}

export default function App() {
  const theme = useTheme((s) => s.theme)
  const reducedMotion = useTheme((s) => s.reducedMotion)
  const { pathname } = useLocation()
  const [splash, setSplash] = useState(false)

  useEffect(() => applyTheme(theme), [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-reduce-motion', reducedMotion ? 'true' : 'false')
  }, [reducedMotion])

  // first visit per session, public landing only
  useEffect(() => {
    if (pathname === '/' && shouldPlaySplash()) setSplash(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // keep navigation scroll position sensible
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <>
      {splash && <SplashSequence onDone={() => setSplash(false)} />}
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/lesson/:id" element={<Lesson />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/hackathons" element={<Hackathons />} />
            <Route path="/hackathons/:id" element={<HackathonDetail />} />
            <Route path="/community" element={<Community />} />
            <Route path="/campusx" element={<CampusX />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/career" element={<Career />} />
            <Route path="/ecosystem" element={<Ecosystem />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/presentation" element={<Presentation />} />
            <Route path="/login" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
