import { useMemo, useRef } from 'react'
import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { LOGO_BLOCKS, type LogoBlock } from '@/lib/brand'

/** shared scale: logo geometry (0–100) → world units */
export const S = 0.0125

export type BlockTransform = {
  position: [number, number, number]
  size: [number, number, number]
}

export function blockTransform(b: LogoBlock, lift = 0): BlockTransform {
  const cx = b.x + b.w / 2 - 50
  const cy = b.y + b.h / 2 - 50.25
  return {
    position: [cx * S, -cy * S, b.z * 0.04 + lift],
    size: [b.w * S, b.h * S, b.depth * S],
  }
}

export function LogoPhysical() {
  return (
    <group>
      {LOGO_BLOCKS.map((b) => {
        const t = blockTransform(b, b.z * 0.06)
        return (
          <RoundedBox
            key={b.id}
            args={t.size}
            radius={0.016}
            smoothness={3}
            position={t.position}
          >
            <meshPhysicalMaterial
              color="#F8F9FC"
              metalness={0.45}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
              emissive="#ff791f"
              emissiveIntensity={0.16}
            />
          </RoundedBox>
        )
      })}
    </group>
  )
}

type BlockProps = {
  block: LogoBlock
  /** 0 = scattered in space, 1 = assembled into the logo */
  assemble: number
  scatter?: [number, number, number]
  spin?: number
  color?: string
  emissive?: string
  emissiveIntensity?: number
  radius?: number
}

/**
 * A single Fireblaze tile that can animate between a scattered
 * position in space and its resting place in the assembled logo.
 */
export function BlockMesh({
  block,
  assemble,
  scatter = [1, 0, 2],
  spin = 2.4,
  color = '#F8F9FC',
  emissive = '#ff791f',
  emissiveIntensity = 0.2,
  radius = 0.016,
}: BlockProps) {
  const ref = useRef<Group>(null)
  const rest = useMemo(() => blockTransform(block, block.z * 0.06), [block])

  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const ease = 1 - Math.pow(1 - assemble, 3)
    const wobble = 1 - ease
    g.position.x = rest.position[0] + scatter[0] * wobble
    g.position.y = rest.position[1] + scatter[1] * wobble
    g.position.z = rest.position[2] + scatter[2] * wobble
    g.rotation.x = Math.sin(performance.now() * 0.0004 + block.z) * 0.5 * wobble
    g.rotation.y = (spin * wobble) + Math.sin(performance.now() * 0.0002) * 0.12 * wobble
    g.rotation.z = -0.6 * wobble
    g.scale.setScalar(0.68 + 0.32 * ease)
    void dt
  })

  return (
    <group ref={ref}>
      <RoundedBox args={rest.size} radius={radius} smoothness={3}>
        <meshPhysicalMaterial
          color={color}
          metalness={0.5}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </RoundedBox>
    </group>
  )
}

/** Orange studio key + crystal rim + ambient fill. No external HDR needed. */
export function StudioLights({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.5 * intensity} color="#ffc28a" />
      <directionalLight position={[4, 6, 5]} intensity={2.1 * intensity} color="#f8f9fc" />
      <pointLight position={[-4, -2, 3]} intensity={22 * intensity} color="#ff791f" distance={14} />
      <pointLight position={[3, 3, -4]} intensity={14 * intensity} color="#ff4500" distance={14} />
      <pointLight position={[0, -4, 2]} intensity={9 * intensity} color="#ffc28a" distance={12} />
    </>
  )
}

/** A soft emissive halo sprite behind an object. */
export function Halo({
  scale = 4,
  color = '#ff791f',
  opacity = 0.28,
}: {
  scale?: number
  color?: string
  opacity?: number
}) {
  return (
    <mesh scale={scale}>
      <circleGeometry args={[1, 40]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  )
}
