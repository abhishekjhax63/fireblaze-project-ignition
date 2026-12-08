import { useEffect, useRef } from 'react'
import { useTheme } from '@/store/theme'

/* ============================================================
   useDepthTilt (spec §2 — interactive card depth)
   Tilts a surface toward the pointer and publishes the pointer
   position as --depth-mx / --depth-my so a `.depth-specular`
   sheet can track it.

   Transforms are written straight to the node inside a rAF loop,
   so nothing re-renders while the pointer moves. The effect is
   skipped for reduced-motion users and for touch-only devices.
   ============================================================ */

export function useDepthTilt<T extends HTMLElement>(tilt = 6) {
  const ref = useRef<T>(null)
  const reducedMotion = useTheme((s) => s.reducedMotion)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reset = () => {
      el.style.transform = ''
      el.style.willChange = ''
      el.style.setProperty('--depth-mx', '50%')
      el.style.setProperty('--depth-my', '0%')
      el.removeAttribute('data-lifted')
    }

    const still =
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none)').matches

    if (still) {
      reset()
      return
    }

    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0
    let frame = 0

    const write = () =>
      (el.style.transform =
        `perspective(1080px) rotateX(${curX.toFixed(3)}deg) rotateY(${curY.toFixed(3)}deg)`)

    const tick = () => {
      curX += (targetX - curX) * 0.16
      curY += (targetY - curY) * 0.16
      const settled = Math.abs(targetX - curX) < 0.02 && Math.abs(targetY - curY) < 0.02
      if (settled) {
        curX = targetX
        curY = targetY
      }
      write()
      frame = settled ? 0 : requestAnimationFrame(tick)
    }

    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onEnter = () => {
      el.setAttribute('data-lifted', 'true')
      el.style.willChange = 'transform'
    }

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) return
      const nx = (e.clientX - r.left) / r.width
      const ny = (e.clientY - r.top) / r.height
      targetY = (nx - 0.5) * 2 * tilt
      targetX = -(ny - 0.5) * 2 * tilt
      el.style.setProperty('--depth-mx', `${(nx * 100).toFixed(2)}%`)
      el.style.setProperty('--depth-my', `${(ny * 100).toFixed(2)}%`)
      run()
    }

    const onLeave = () => {
      el.removeAttribute('data-lifted')
      el.style.willChange = ''
      targetX = 0
      targetY = 0
      el.style.setProperty('--depth-mx', '50%')
      el.style.setProperty('--depth-my', '0%')
      run()
    }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)

    return () => {
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
      reset()
    }
  }, [tilt, reducedMotion])

  return ref
}
