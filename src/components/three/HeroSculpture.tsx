import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
} from '@react-three/drei'
import type { Group, Points } from 'three'
import { SceneCanvas, usePointerParallax } from './SceneCanvas'
import { blockTransform } from './blocks'
import { LOGO_BLOCKS, type LogoBlock } from '@/lib/brand'

/* ------------------------------------------------------------
   The Fireblaze sculpture.
   Each of the five original blocks is rebuilt as a luxury
   physical object: thick transparent crystal glass shell,
   a white ceramic core, and a molten orange light bar running
   through the middle. Lit by a studio of rectangular light
   formers (no external HDR download).
   ------------------------------------------------------------ */

const isMobile = () =>
  typeof navigator !== 'undefined' &&
  /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

/** Deep-space dust that reads as fine energy trails, not confetti. */
function EnergyTrails() {
  const ref = useRef<Points>(null)
  const positions = useMemo(() => {
    const n = 160
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 2.6 + Math.random() * 4.2
      const a = Math.random() * Math.PI * 2
      arr[i * 3] = Math.cos(a) * r
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.2
      arr[i * 3 + 2] = Math.sin(a) * r * 0.5 - 1
    }
    return arr
  }, [])

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.04
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.016}
        color="#ffcf9a"
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

/** One block: crystal shell + ceramic core + molten bar. */
function CrystalBlock({
  block,
  quality,
}: {
  block: LogoBlock
  quality: 'high' | 'low'
}) {
  const t = blockTransform(block, block.z * 0.05)
  const [w, h, d] = t.size
  const moltenRef = useRef<Group>(null)

  useFrame((s) => {
    if (moltenRef.current) {
      const k = 0.7 + Math.sin(s.clock.elapsedTime * 1.2 + block.z) * 0.3
      moltenRef.current.scale.x = 0.72 + k * 0.18
    }
  })

  return (
    <group position={t.position}>
      {/* white ceramic core */}
      <RoundedBox args={[w * 0.84, h * 0.84, d * 0.9]} radius={0.012} smoothness={3}>
        <meshStandardMaterial color="#fdf6ee" roughness={0.42} metalness={0.04} />
      </RoundedBox>

      {/* molten orange light bar running through the core */}
      <group ref={moltenRef}>
        <mesh position={[0, -h * 0.16, 0]}>
          <boxGeometry args={[w * 0.9, h * 0.2, d * 0.5]} />
          <meshBasicMaterial color="#ff8128" toneMapped={false} />
        </mesh>
      </group>

      {/* crystal glass shell */}
      <RoundedBox args={[w * 1.04, h * 1.04, d * 1.02]} radius={0.02} smoothness={4}>
        {quality === 'high' ? (
          <MeshTransmissionMaterial
            samples={4}
            resolution={256}
            thickness={0.5}
            ior={1.42}
            chromaticAberration={0.16}
            anisotropicBlur={0.2}
            roughness={0.06}
            distortion={0.14}
            distortionScale={0.24}
            temporalDistortion={0.06}
            color="#fff3e6"
            attenuationColor="#ffb16b"
            attenuationDistance={2.4}
          />
        ) : (
          <meshPhysicalMaterial
            color="#fff3e6"
            roughness={0.08}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
            transmission={0.92}
            thickness={0.5}
            ior={1.42}
            envMapIntensity={1.4}
          />
        )}
      </RoundedBox>
    </group>
  )
}

function Sculpture({ reduce, zoom = 1 }: { reduce: boolean; zoom?: number }) {
  const group = useRef<Group>(null)
  const inner = useRef<Group>(null)
  const pointer = usePointerParallax()
  const quality: 'high' | 'low' = useMemo(() => (isMobile() ? 'low' : 'high'), [])

  useFrame((state, dt) => {
    const g = group.current
    const gi = inner.current
    if (!g || !gi) return
    const t = state.clock.elapsedTime
    if (!reduce) {
      gi.rotation.y = t * 0.12
    }
    // pointer parallax on the outer pivot
    g.rotation.y += (pointer.current.x * 0.34 - g.rotation.y) * Math.min(1, dt * 1.2)
    g.rotation.x += (pointer.current.y * 0.18 - g.rotation.x) * Math.min(1, dt * 1.2)
    g.position.y = Math.sin(t * 0.5) * 0.08
  })

  return (
    <group ref={group}>
      <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.4}>
        <group ref={inner} scale={2.15 * zoom}>
          {LOGO_BLOCKS.map((b) => (
            <CrystalBlock key={b.id} block={b} quality={quality} />
          ))}
        </group>
      </Float>
      <EnergyTrails />
    </group>
  )
}

/**
 * Full-viewport hero sculpture. Rendered edge-to-edge with no visible
 * canvas boundary so it blends into the page environment.
 */
export function HeroSculpture({
  className,
  reduce = false,
  zoom = 1,
}: {
  className?: string
  reduce?: boolean
  /** Scales the sculpture so it frames well in narrow viewports. */
  zoom?: number
}) {
  return (
    <SceneCanvas
      className={className}
      camera={{ position: [0, 0.15, 7.2], fov: 36 }}
      exposure={1.15}
      pauseOffscreen={false}
    >
      {/* studio environment built from light formers — no HDR fetch */}
      <Environment resolution={128}>
        <Lightformer
          intensity={2.4}
          color="#fff1e2"
          position={[0, 4, 2]}
          scale={[10, 4, 1]}
          form="rect"
        />
        <Lightformer
          intensity={3.2}
          color="#ff9d4d"
          position={[-5, 1, 2]}
          scale={[6, 6, 1]}
          form="rect"
        />
        <Lightformer
          intensity={1.6}
          color="#e85d16"
          position={[6, -1, 1]}
          scale={[6, 6, 1]}
          form="rect"
        />
        <Lightformer
          intensity={1.2}
          color="#ffffff"
          position={[0, -4, -2]}
          scale={[12, 3, 1]}
          form="rect"
        />
      </Environment>

      <ambientLight intensity={0.35} color="#ffd9b8" />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#fff1e2" />
      <pointLight position={[-4, -2, 3]} intensity={16} color="#ff8128" distance={16} />
      <pointLight position={[0, -3.4, 2]} intensity={7} color="#ffb16b" distance={12} />

      <Sculpture reduce={reduce} zoom={zoom} />

      <ContactShadows
        position={[0, -2.35, 0]}
        opacity={0.5}
        scale={16}
        blur={2.8}
        far={5}
        color="#000000"
      />
    </SceneCanvas>
  )
}
