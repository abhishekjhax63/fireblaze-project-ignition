import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
} from '@react-three/drei'
import type { Group, Mesh, MeshStandardMaterial } from 'three'
import { DoubleSide } from 'three'
import { SceneCanvas } from './SceneCanvas'

/* ============================================================
   Cinematic hackathon trophy — §13
   A crystal cup standing on an illuminated stage. Thick
   transparent glass body, white ceramic core, molten orange
   internal light and a slowly rotating stage ring. No stock
   trophy asset — the whole sculpture is built from primitives.
   ============================================================ */

function isMobile() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(max-width: 820px)').matches
}

function Stage({ ring }: { ring: number }) {
  const ringRef = useRef<Mesh>(null)
  useFrame((s) => {
    if (ringRef.current) ringRef.current.rotation.z = s.clock.elapsedTime * 0.22
  })
  return (
    <group position={[0, -1.55, 0]}>
      {/* illuminated stage disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.7, 1.9, 0.12, 64]} />
        <meshStandardMaterial
          color="#1a1a20"
          metalness={0.7}
          roughness={0.28}
          emissive="#ff8128"
          emissiveIntensity={0.12}
        />
      </mesh>
      {/* glowing top rim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
        <torusGeometry args={[1.68, 0.018, 12, 96]} />
        <meshBasicMaterial color="#ffb16b" transparent opacity={0.85} />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.09, 0]}>
        <torusGeometry args={[1.4, 0.012, 10, 96, Math.PI * ring]} />
        <meshBasicMaterial color="#ff8128" transparent opacity={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[0, 1.66, 64]} />
        <meshBasicMaterial color="#ff8128" transparent opacity={0.06} depthWrite={false} />
      </mesh>
    </group>
  )
}

function Cup({ quality }: { quality: 'high' | 'low' }) {
  const handleL = useRef<Group>(null)
  const handleR = useRef<Group>(null)
  const glow = useRef<MeshStandardMaterial>(null)
  const cup = useRef<Group>(null)

  useFrame((s) => {
    const t = s.clock.elapsedTime
    if (glow.current) glow.current.emissiveIntensity = 1.6 + Math.sin(t * 1.8) * 0.6
    if (cup.current) cup.current.position.y = Math.sin(t * 0.9) * 0.04
    const sway = Math.sin(t * 0.6) * 0.16
    if (handleL.current) handleL.current.rotation.z = 0.5 + sway
    if (handleR.current) handleR.current.rotation.z = -0.5 - sway
  })

  const body = (
    <mesh position={[0, 0.28, 0]}>
      <sphereGeometry
        args={[0.86, 48, 32, 0, Math.PI * 2, Math.PI * 0.38, Math.PI * 0.62]}
      />
      {quality === 'high' ? (
        <MeshTransmissionMaterial
          samples={4}
          resolution={256}
          thickness={0.6}
          ior={1.44}
          chromaticAberration={0.14}
          anisotropy={0.2}
          distortion={0.18}
          distortionScale={0.3}
          temporalDistortion={0.05}
          attenuationColor="#ffb16b"
          attenuationDistance={1.4}
          color="#F8F9FC"
          side={DoubleSide}
        />
      ) : (
        <meshPhysicalMaterial
          transmission={0.92}
          thickness={0.8}
          ior={1.44}
          roughness={0.08}
          color="#F8F9FC"
          attenuationColor="#ffb16b"
          attenuationDistance={1.4}
          side={DoubleSide}
        />
      )}
    </mesh>
  )

  return (
    <group ref={cup}>
      {body}
      {/* polished rim */}
      <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.026, 14, 64]} />
        <meshStandardMaterial color="#F8F9FC" metalness={0.3} roughness={0.1} />
      </mesh>
      {/* white ceramic core seated inside the cup */}
      <mesh position={[0, 0.22, 0]} scale={[0.86, 0.9, 0.86]}>
        <sphereGeometry
          args={[0.78, 32, 24, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6]}
        />
        <meshStandardMaterial color="#fdf6ee" roughness={0.35} metalness={0.05} side={DoubleSide} />
      </mesh>
      {/* molten internal light */}
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.46, 24, 20]} />
        <meshStandardMaterial
          ref={glow}
          color="#ff8128"
          emissive="#ff8128"
          emissiveIntensity={1.7}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* handles */}
      <group ref={handleL} position={[-0.74, 0.5, 0]}>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[0.34, 0.045, 16, 40, Math.PI * 1.35]} />
          <meshStandardMaterial color="#F8F9FC" metalness={0.1} roughness={0.12} />
        </mesh>
      </group>
      <group ref={handleR} position={[0.74, 0.5, 0]}>
        <mesh>
          <torusGeometry args={[0.34, 0.045, 16, 40, Math.PI * 1.35]} />
          <meshStandardMaterial color="#F8F9FC" metalness={0.1} roughness={0.12} />
        </mesh>
      </group>

      {/* stem */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.09, 0.12, 0.7, 24]} />
        <meshStandardMaterial color="#e9e2da" metalness={0.5} roughness={0.2} />
      </mesh>
      {/* orange seam in the stem */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.72, 16]} />
        <meshBasicMaterial color="#ff8128" transparent opacity={0.8} />
      </mesh>
      {/* base */}
      <mesh position={[0, -0.92, 0]}>
        <cylinderGeometry args={[0.44, 0.6, 0.24, 40]} />
        <meshStandardMaterial color="#20212a" metalness={0.8} roughness={0.24} />
      </mesh>
    </group>
  )
}

function Sculpture({ ring }: { ring: number }) {
  const quality: 'high' | 'low' = isMobile() ? 'low' : 'high'
  const pivot = useRef<Group>(null)

  useFrame((s, dt) => {
    if (!pivot.current) return
    pivot.current.rotation.y += dt * 0.34
    pivot.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.4) * 0.04
  })

  return (
    <group position={[0, -0.1, 0]}>
      <ambientLight intensity={0.35} />
      <spotLight position={[4, 6, 4]} angle={0.5} penumbra={1} intensity={2.4} color="#F8F9FC" />
      <spotLight position={[-4, 2, -3]} angle={0.6} penumbra={1} intensity={1.4} color="#ff9d4d" />
      <pointLight position={[0, 0.4, 1.5]} intensity={2} color="#ff8128" distance={6} />

      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.35}>
        <group ref={pivot}>
          <Cup quality={quality} />
        </group>
      </Float>

      <Stage ring={ring} />

      <Environment resolution={128}>
        <Lightformer intensity={2.2} position={[0, 3, 2]} scale={[6, 3, 1]} color="#F8F9FC" />
        <Lightformer intensity={1.1} position={[-4, 0, 2]} scale={[4, 4, 1]} color="#ffb16b" />
        <Lightformer intensity={0.9} position={[4, 0, 2]} scale={[4, 4, 1]} color="#ff8128" />
        <Lightformer intensity={0.7} position={[0, -3, 1]} scale={[6, 3, 1]} color="#ff8128" />
      </Environment>

      <ContactShadows
        position={[0, -1.62, 0]}
        opacity={0.5}
        scale={7}
        blur={2.6}
        far={4}
        color="#000000"
      />
    </group>
  )
}

export function TrophySculpture({ className }: { className?: string }) {
  const ring = useMemo(() => 0.72, [])
  return (
    <SceneCanvas
      className={className}
      camera={{ position: [0, 0.4, 6.2], fov: 38 }}
      exposure={1.15}
    >
      <Sculpture ring={ring} />
    </SceneCanvas>
  )
}
