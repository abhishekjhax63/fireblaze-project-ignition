import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import type { Group, Mesh } from 'three'
import { SceneCanvas } from './SceneCanvas'
import { StudioLights } from './blocks'
import { SKILL_NODES } from '@/data/fireblaze'

type Props = {
  selected: string | null
  onSelect: (id: string) => void
  className?: string
}

const POS = new Map(SKILL_NODES.map((n) => [n.id, [n.x, n.y, n.z] as [number, number, number]]))

function NeuralCore() {
  const ref = useRef<Mesh>(null)
  useFrame((s) => {
    if (!ref.current) return
    const t = s.clock.elapsedTime
    ref.current.rotation.y = t * 0.25
    ref.current.rotation.x = Math.sin(t * 0.4) * 0.2
  })
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#ff791f" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh scale={0.45}>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshStandardMaterial
          color="#ff791f"
          emissive="#ff791f"
          emissiveIntensity={1.6}
          roughness={0.25}
        />
      </mesh>
      <mesh scale={1.25}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#ff791f" transparent opacity={0.05} depthWrite={false} />
      </mesh>
    </group>
  )
}

function Nodes({ selected, onSelect }: Props) {
  return (
    <>
      {SKILL_NODES.map((n) => {
        const active = selected === n.id
        const related = selected ? SKILL_NODES.some((m) => m.id === selected && m.requires.includes(n.id)) : false
        const dim = selected && !active && !related
        return (
          <group key={n.id} position={POS.get(n.id)}>
            <mesh
              onClick={(e) => {
                e.stopPropagation()
                onSelect(n.id)
              }}
              onPointerOver={() => (document.body.style.cursor = 'pointer')}
              onPointerOut={() => (document.body.style.cursor = 'auto')}
            >
              <sphereGeometry args={[active ? 0.3 : 0.2, 20, 20]} />
              <meshStandardMaterial
                color={active ? '#ffc28a' : dim ? '#71717a' : '#ff791f'}
                emissive={active ? '#ff791f' : '#ff4500'}
                emissiveIntensity={active ? 2.2 : dim ? 0.15 : 0.9}
                roughness={0.3}
                metalness={0.4}
              />
            </mesh>
            {active && <pointLight color="#ff791f" intensity={4} distance={3} />}
            <mesh scale={active ? 2.4 : 1.9}>
              <sphereGeometry args={[0.23, 16, 16]} />
              <meshBasicMaterial color="#ff791f" transparent opacity={dim ? 0.03 : 0.12} depthWrite={false} />
            </mesh>
          </group>
        )
      })}
    </>
  )
}

function Links({ selected }: { selected: string | null }) {
  const lines = useMemo(() => {
    const out: { a: [number, number, number]; b: [number, number, number]; key: string; from: string; to: string }[] = []
    SKILL_NODES.forEach((n) => {
      n.requires.forEach((r) => {
        const a = POS.get(r)
        const b = POS.get(n.id)
        if (a && b) out.push({ a, b, key: `${r}-${n.id}`, from: r, to: n.id })
      })
    })
    return out
  }, [])

  return (
    <>
      {lines.map((l) => {
        const on = selected === l.from || selected === l.to
        return (
          <Line
            key={l.key}
            points={[l.a, l.b]}
            color={on ? '#ffc28a' : '#52525b'}
            lineWidth={on ? 2 : 1}
            transparent
            opacity={on ? 0.95 : 0.18}
          />
        )
      })}
    </>
  )
}

function Universe({ selected, onSelect }: Props) {
  const g = useRef<Group>(null)
  const target = useRef({ x: 0, y: 0 })

  useFrame((s, dt) => {
    if (!g.current) return
    const t = s.clock.elapsedTime
    if (selected) {
      const p = POS.get(selected)
      if (p) {
        target.current.y = Math.atan2(p[0], p[2])
        target.current.x = -p[1] * 0.12
      }
    } else {
      target.current.y = t * 0.08
      target.current.x = Math.sin(t * 0.2) * 0.1
    }
    g.current.rotation.y += (target.current.y - g.current.rotation.y) * Math.min(1, dt * 1.4)
    g.current.rotation.x += (target.current.x - g.current.rotation.x) * Math.min(1, dt * 1.4)
  })

  return (
    <group ref={g} scale={1.18}>
      <NeuralCore />
      <Links selected={selected} />
      <Nodes selected={selected} onSelect={onSelect} />
    </group>
  )
}

export function SkillUniverse(props: Props) {
  return (
    <SceneCanvas className={props.className} camera={{ position: [0, 0, 9.6], fov: 42 }} exposure={1.1}>
      <StudioLights intensity={0.85} />
      <Universe {...props} />
    </SceneCanvas>
  )
}
