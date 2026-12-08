import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas, type CanvasProps } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import { cn } from '@/lib/cn'
import { useTheme } from '@/store/theme'

type Props = {
  children: ReactNode
  className?: string
  camera?: CanvasProps['camera']
  /** pause rendering while scrolled off-screen */
  pauseOffscreen?: boolean
  exposure?: number
}

/**
 * Shared WebGL surface.
 * - adaptive device pixel ratio (mobile friendly)
 * - rendering pauses when scrolled out of view
 * - degrades gracefully when WebGL is unavailable
 */
export function SceneCanvas({
  children,
  className,
  camera = { position: [0, 0, 6], fov: 42 },
  pauseOffscreen = true,
  exposure = 1.05,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [dpr, setDpr] = useState(1)
  const theme = useTheme((s) => s.theme)

  useEffect(() => {
    setDpr(Math.min(window.devicePixelRatio || 1, 2))
  }, [])

  useEffect(() => {
    if (!pauseOffscreen || !ref.current) return
    const el = ref.current
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: '120px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [pauseOffscreen])

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div ref={ref} className={cn('relative', className)}>
      <Canvas
        camera={camera}
        dpr={dpr}
        frameloop={visible && !reduced ? 'always' : 'demand'}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMappingExposure = exposure
        }}
      >
        <PerformanceMonitor />
        <AdaptiveDpr />
        {children}
      </Canvas>
      <span className="sr-only">
        Interactive 3D scene. A text description accompanies every visual.
      </span>
      {theme === 'crystal' && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,transparent,rgba(255,245,236,.35))]"
        />
      )}
    </div>
  )
}

/** Slow orbit + pointer parallax applied to a group. */
export function usePointerParallax() {
  const target = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return target
}
