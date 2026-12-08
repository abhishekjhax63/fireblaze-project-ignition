import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import type { Group, Mesh, MeshStandardMaterial } from 'three'
import { SceneCanvas } from './SceneCanvas'
import { Halo, StudioLights, blockTransform } from './blocks'
import { LOGO_BLOCKS } from '@/lib/brand'

/* ------------------------------------------------------------
   The Ignition Core — a student's learning journey as a physical
   energy core. Five brand-derived components orbit a glowing
   nucleus; each illuminates as the matching pillar progresses,
   and they converge into the Fireblaze mark at a milestone.
   ------------------------------------------------------------ */

type Props = {
  /** names of the lit pillars, e.g. ['Knowledge','Skills'] */
  lit: string[]
  /** converge the components into the assembled Fireblaze mark */
  assembled: boolean
  className?: string
}

function CoreRings() {
  const ref = useRef<Group>(null)
  useFrame((s) => {
    if (!ref.current) return
    const t = s.clock.elapsedTime
    ref.current.rotation.z = t * 0.15
    ref.current.rotation.x = Math.sin(t * 0.3) * 0.3
  })
  return (
    <group ref={ref}>
      {[1.9, 2.35].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2.2 + i * 0.5, i * 0.6, 0]}>
          <torusGeometry args={[r, 0.006, 8, 80]} />
          <meshBasicMaterial color="#ffb16b" transparent opacity={0.35 - i * 0.1} />
        </mesh>
      ))}
    </group>
  )
}

function Nucleus() {
  const ref = useRef<Mesh>(null)
  useFrame((s) => {
    if (!ref.current) return
    const t = s.clock.elapsedTime
    ref.current.scale.setScalar(1 + Math.sin(t * 2) * 0.1)
    const m = ref.current.material as MeshStandardMaterial
    m.emissiveIntensity = 2 + Math.sin(t * 2) * 0.7
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.52, 32, 32]} />
      <meshStandardMaterial
        color="#e85d16"
        emissive="#ff8128"
        emissiveIntensity={2}
        transparent
        opacity={0.32}
      />
    </mesh>
  )
}

function Core({ lit, assembled }: { lit: string[]; assembled: boolean }) {
  const group = useRef<Group>(null)
  const tiles = useRef<(Group | null)[]>([])
  const progress = useRef(0)

  const targets = useMemo(() => {
    const r = 1.55
    return LOGO_BLOCKS.map((b, i) => {
      const angle = (i / LOGO_BLOCKS.length) * Math.PI * 2 - Math.PI / 2
      const orbit: [number, number, number] = [
        Math.cos(angle) * r,
        Math.sin(angle) * r * 0.7,
        Math.sin(angle * 1.7) * 0.5,
      ]
      const t = blockTransform(b)
      const home: [number, number, number] = [
        t.position[0] * 4.4,
        t.position[1] * 4.4,
        t.position[2] * 4.4,
      ]
      return { orbit, home }
    })
  }, [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = t * 0.2
      group.current.rotation.x = Math.sin(t * 0.4) * 0.07
    }
    progress.current += ((assembled ? 1 : 0) - progress.current) * Math.min(1, dt * 2.2)
    const p = progress.current

    tiles.current.forEach((g, i) => {
      if (!g) return
      const { orbit, home } = targets[i]
      g.position.x = (1 - p) * orbit[0] + p * home[0]
      g.position.y = (1 - p) * orbit[1] + p * home[1]
      g.position.z = (1 - p) * orbit[2] + p * home[2]
      g.rotation.y = (1 - p) * (t * 0.6 + i)
      g.rotation.z = (1 - p) * Math.sin(t + i) * 0.4
    })
  })

  return (
    <group ref={group}>
      <Halo scale={2.6} opacity={0.3} />
      <mesh>
        <icosahedronGeometry args={[0.42, 2]} />
        <meshStandardMaterial
          color="#ff8128"
          emissive="#ff8128"
          emissiveIntensity={2.6}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
      <mesh scale={0.7}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshBasicMaterial color="#F8F9FC" transparent opacity={0.85} />
      </mesh>
      <Nucleus />

      {LOGO_BLOCKS.map((b, i) => {
        const on = lit.includes(b.core)
        return (
          <group
            key={b.id}
            ref={(el) => {
              tiles.current[i] = el
            }}
          >
            <RoundedBox
              args={[0.3 * (b.w / 40) + 0.08, 0.3 * (b.h / 40) + 0.14, 0.08]}
              radius={0.028}
              smoothness={3}
            >
              <meshStandardMaterial
                color={on ? '#ff8128' : '#b9b3ad'}
                emissive={on ? '#ff8128' : '#000000'}
                emissiveIntensity={on ? 1.5 : 0}
                metalness={0.6}
                roughness={0.2}
              />
            </RoundedBox>
            {on && <pointLight color="#ff8128" intensity={2.6} distance={2.4} />}
          </group>
        )
      })}

      <CoreRings />
      <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.3, 48]} />
        <meshBasicMaterial color="#ff8128" transparent opacity={0.05} depthWrite={false} />
      </mesh>
    </group>
  )
}

export function IgnitionCore({ lit, assembled, className }: Props) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 6.6], fov: 40 }} exposure={1.1}>
      <StudioLights />
      <Core lit={lit} assembled={assembled} />
    </SceneCanvas>
  )
}
