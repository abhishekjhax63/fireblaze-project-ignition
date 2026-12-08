import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import type { Group, Mesh, MeshStandardMaterial, Points } from 'three'
import { SceneCanvas } from './SceneCanvas'
import { Halo, StudioLights, blockTransform } from './blocks'
import { LOGO_BLOCKS } from '@/lib/brand'

export type AIState = 'idle' | 'listening' | 'processing' | 'responding'

const STATE = {
  idle: { glow: 1.1, speed: 1, color: '#ff8128', scale: 1 },
  listening: { glow: 2.4, speed: 2.4, color: '#ffb16b', scale: 1.08 },
  processing: { glow: 2.0, speed: 4.2, color: '#ffd08a', scale: 0.98 },
  responding: { glow: 2.8, speed: 1.8, color: '#ff8128', scale: 1.12 },
} as const

function Core({ state }: { state: AIState }) {
  const g = useRef<Group>(null)
  const nucleus = useRef<Mesh>(null)
  const conf = STATE[state]

  const homes = useMemo(
    () => LOGO_BLOCKS.map((b) => blockTransform(b, b.z * 0.06).position),
    [],
  )

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    if (g.current) {
      g.current.rotation.y += dt * 0.25 * conf.speed
      g.current.rotation.x = Math.sin(t * 0.5) * 0.12
    }
    if (nucleus.current) {
      const k = 1 + Math.sin(t * 2.2 * conf.speed) * 0.14
      nucleus.current.scale.setScalar(k * conf.scale)
      const m = nucleus.current.material as MeshStandardMaterial
      m.emissiveIntensity = conf.glow + Math.sin(t * 2 * conf.speed) * 0.6
      m.emissive.set(conf.color)
    }
  })

  return (
    <group ref={g} scale={2.9}>
      <Halo scale={3.1} opacity={0.24} color={conf.color} />
      <mesh ref={nucleus}>
        <icosahedronGeometry args={[0.34, 3]} />
        <meshStandardMaterial
          color={conf.color}
          emissive={conf.color}
          emissiveIntensity={conf.glow}
          roughness={0.15}
          metalness={0.1}
          transparent
          opacity={0.92}
        />
      </mesh>

      {LOGO_BLOCKS.map((b, i) => {
        const p = homes[i]
        return (
          <RoundedBox
            key={b.id}
            args={[b.w * 0.0125 * 1.05, b.h * 0.0125 * 1.05, b.depth * 0.0125]}
            radius={0.014}
            smoothness={3}
            position={[p[0], p[1], p[2]]}
          >
            <meshPhysicalMaterial
              color="#fff5ec"
              metalness={0.4}
              roughness={0.14}
              clearcoat={1}
              emissive={conf.color}
              emissiveIntensity={0.3 + (i % 3) * 0.06}
              transparent
              opacity={0.94}
            />
          </RoundedBox>
        )
      })}
      <PulseRings color={conf.color} speed={conf.speed} />
      <Sparks />
    </group>
  )
}

function PulseRings({ color, speed }: { color: string; speed: number }) {
  const g = useRef<Group>(null)
  const rings = useRef<(Mesh | null)[]>([])
  useFrame((s) => {
    const t = s.clock.elapsedTime
    if (g.current) g.current.rotation.z = t * 0.2 * speed
    rings.current.forEach((m, i) => {
      if (!m) return
      const phase = (t * 0.5 * speed + i * 0.5) % 2
      const k = 1 + phase * 0.9
      m.scale.setScalar(k)
      const mat = m.material as MeshStandardMaterial
      mat.opacity = Math.max(0, 0.3 - phase * 0.15)
      mat.color.set(color)
    })
  })
  return (
    <group ref={g}>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          rotation={[Math.PI / 2.1 + i * 0.4, i * 0.5, 0]}
          ref={(el) => {
            rings.current[i] = el
          }}
        >
          <torusGeometry args={[1.6, 0.008, 8, 72]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.25}
            emissive={color}
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}
    </group>
  )
}

function Sparks() {
  const ref = useRef<Points>(null)
  const positions = useMemo(() => {
    const n = 90
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 3.4
      arr[i * 3 + 1] = (Math.random() - 0.5) * 3
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3.4
    }
    return arr
  }, [])
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = -s.clock.elapsedTime * 0.12
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#ffb16b" transparent opacity={0.7} depthWrite={false} />
    </points>
  )
}

export function BlazeAICore({ state, className }: { state: AIState; className?: string }) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 7.2], fov: 40 }} exposure={1.15}>
      <StudioLights />
      <Core state={state} />
    </SceneCanvas>
  )
}
