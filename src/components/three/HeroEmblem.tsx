import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group, Points } from 'three'
import { SceneCanvas, usePointerParallax } from './SceneCanvas'
import { BlockMesh, Halo, StudioLights } from './blocks'
import { LOGO_BLOCKS } from '@/lib/brand'

function Drift() {
  const ref = useRef<Points>(null)
  const positions = useMemo(() => {
    const n = 130
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 2.4 + Math.random() * 3.4
      const a = Math.random() * Math.PI * 2
      const y = (Math.random() - 0.5) * 4
      arr[i * 3] = Math.cos(a) * r
      arr[i * 3 + 1] = y
      arr[i * 3 + 2] = Math.sin(a) * r * 0.6
    }
    return arr
  }, [])

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#ffb16b"
        transparent
        opacity={0.7}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

function Emblem({ phase }: { phase: number }) {
  const group = useRef<Group>(null)
  const pointer = usePointerParallax()

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.rotation.y += (pointer.current.x * 0.5 - g.rotation.y) * Math.min(1, dt * 1.4)
    g.rotation.x += (pointer.current.y * 0.28 - g.rotation.x) * Math.min(1, dt * 1.4)
    g.position.y = Math.sin(t * 0.5) * 0.05
    void phase
  })

  return (
    <group ref={group} scale={2.05}>
      <Halo scale={2.9} opacity={0.2} />
      {LOGO_BLOCKS.map((b, i) => (
        <Float
          key={b.id}
          speed={1.1 + i * 0.12}
          rotationIntensity={0.12}
          floatIntensity={0.28}
        >
          <BlockMesh
            block={b}
            assemble={1}
            scatter={[(i - 2) * 1.2, (i % 2 ? 1 : -1) * 0.8, 2.2]}
            emissiveIntensity={0.22}
          />
        </Float>
      ))}
      <Drift />
    </group>
  )
}

/** Hero centrepiece: the assembled five-block emblem as a physical object. */
export function HeroEmblem({ className }: { className?: string }) {
  return (
    <SceneCanvas
      className={className}
      camera={{ position: [0, 0, 6.4], fov: 40 }}
      exposure={1.12}
    >
      <StudioLights />
      <Emblem phase={1} />
    </SceneCanvas>
  )
}
