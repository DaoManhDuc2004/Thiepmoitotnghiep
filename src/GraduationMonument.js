import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Book({ size = [6, 1, 4.4], coverColor = '#1e3a8a', position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const [w, h, d] = size
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, h / 2 - 0.08, 0]}>
        <boxGeometry args={[w, 0.16, d]} />
        <meshStandardMaterial color={coverColor} roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh position={[0, -h / 2 + 0.08, 0]}>
        <boxGeometry args={[w, 0.16, d]} />
        <meshStandardMaterial color={coverColor} roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh position={[-w / 2 + 0.12, 0, 0]}>
        <boxGeometry args={[0.24, h, d]} />
        <meshStandardMaterial color={coverColor} roughness={0.4} metalness={0.25} />
      </mesh>
      <mesh position={[-w / 2 - 0.01, 0.15, 0]}>
        <boxGeometry args={[0.04, 0.1, d * 0.85]} />
        <meshStandardMaterial color="#f5c542" roughness={0.25} metalness={0.7} />
      </mesh>
      <mesh position={[-w / 2 - 0.01, -0.15, 0]}>
        <boxGeometry args={[0.04, 0.1, d * 0.85]} />
        <meshStandardMaterial color="#f5c542" roughness={0.25} metalness={0.7} />
      </mesh>
      <mesh position={[0.12, 0, 0]}>
        <boxGeometry args={[w - 0.35, h - 0.28, d - 0.24]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.85} />
      </mesh>
    </group>
  )
}

function OpenBook({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[0.6, 0.22, 4.2]} />
        <meshStandardMaterial color="#0f2957" roughness={0.4} metalness={0.2} />
      </mesh>

      <group position={[-1.45, 0.28, 0]} rotation={[0, 0, -0.26]}>
        <mesh position={[0, -0.12, 0]}>
          <boxGeometry args={[2.9, 0.16, 4.2]} />
          <meshStandardMaterial color="#163266" roughness={0.4} metalness={0.25} />
        </mesh>
        <mesh position={[0.05, 0.05, 0]}>
          <boxGeometry args={[2.65, 0.24, 3.9]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.85} />
        </mesh>
        {[-1.1, -0.55, 0, 0.55, 1.1].map((zPos) => (
          <mesh key={zPos} position={[0.05, 0.19, zPos]}>
            <boxGeometry args={[1.9, 0.02, 0.1]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
          </mesh>
        ))}
      </group>

      <group position={[1.45, 0.28, 0]} rotation={[0, 0, 0.26]}>
        <mesh position={[0, -0.12, 0]}>
          <boxGeometry args={[2.9, 0.16, 4.2]} />
          <meshStandardMaterial color="#163266" roughness={0.4} metalness={0.25} />
        </mesh>
        <mesh position={[-0.05, 0.05, 0]}>
          <boxGeometry args={[2.65, 0.24, 3.9]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.85} />
        </mesh>
        {[-1.1, -0.55, 0, 0.55, 1.1].map((zPos) => (
          <mesh key={zPos} position={[-0.05, 0.19, zPos]}>
            <boxGeometry args={[1.9, 0.02, 0.1]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
          </mesh>
        ))}
      </group>

      <mesh position={[0.15, 0.05, 1.8]} rotation={[0.45, 0, 0.08]}>
        <boxGeometry args={[0.2, 0.04, 1.4]} />
        <meshStandardMaterial color="#f5c542" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  )
}

function GraduationCap({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, animate = true }) {
  const capRef = useRef()

  useFrame((state) => {
    if (!animate || !capRef.current) return
    const t = state.clock.getElapsedTime()
    capRef.current.position.y = position[1] + Math.sin(t * 1.4) * 0.35
    capRef.current.rotation.y = rotation[1] + Math.sin(t * 0.7) * 0.18
  })

  return (
    <group ref={capRef} position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.6, 1.85, 1.2, 24]} />
        <meshStandardMaterial color="#111827" roughness={0.65} metalness={0.1} />
      </mesh>
      <mesh position={[0, -1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.82, 0.07, 12, 32]} />
        <meshStandardMaterial color="#f5c542" roughness={0.25} metalness={0.75} />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[4.2, 0.18, 4.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.55} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.14, 16]} />
        <meshStandardMaterial color="#f5c542" roughness={0.25} metalness={0.8} />
      </mesh>
      <mesh position={[1.05, 0.19, 0]} rotation={[0, 0, -0.02]}>
        <boxGeometry args={[2.1, 0.06, 0.06]} />
        <meshStandardMaterial color="#f5c542" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[2.12, -0.65, 0]}>
        <cylinderGeometry args={[0.07, 0.2, 1.6, 12]} />
        <meshStandardMaterial color="#f5c542" roughness={0.35} metalness={0.55} />
      </mesh>
    </group>
  )
}

function DiplomaScroll({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <cylinderGeometry args={[0.42, 0.42, 3.4, 20]} />
        <meshStandardMaterial color="#fffbeb" roughness={0.75} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.45, 0.45, 0.45, 20]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.46]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color="#f5c542" roughness={0.25} metalness={0.75} />
      </mesh>
    </group>
  )
}

function FloatingBooks({ isMobile }) {
  const orbitRef = useRef()

  const items = useMemo(() => {
    const palette = ['#1e3a8a', '#7c1d26', '#0f766e', '#92400e', '#312e81', '#1e40af']
    const count = isMobile ? 8 : 14
    const list = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const radius = (isMobile ? 14.5 : 16) + (i % 3) * 4.5
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = 2.0 + ((i * 2.9) % 9.5)
      const type = i % 5 === 0 ? 'diploma' : i % 6 === 0 ? 'cap' : 'book'
      list.push({
        id: i,
        type,
        position: [x, y, z],
        rotation: [0.25 + (i % 4) * 0.18, angle + 0.6, ((i % 3) - 1) * 0.25],
        color: palette[i % palette.length],
        scale: 0.55 + (i % 3) * 0.14
      })
    }
    return list
  }, [isMobile])

  useFrame((state) => {
    if (!orbitRef.current) return
    const t = state.clock.getElapsedTime()
    orbitRef.current.rotation.y = t * 0.08
    orbitRef.current.position.y = Math.sin(t * 0.6) * 0.35
  })

  return (
    <group ref={orbitRef}>
      {items.map((item) => {
        if (item.type === 'diploma') {
          return (
            <DiplomaScroll
              key={item.id}
              position={item.position}
              rotation={item.rotation}
              scale={item.scale * 1.15}
            />
          )
        }
        if (item.type === 'cap') {
          return (
            <GraduationCap
              key={item.id}
              position={item.position}
              rotation={item.rotation}
              scale={item.scale * 0.85}
              animate={false}
            />
          )
        }
        return (
          <group key={item.id} scale={item.scale} position={item.position} rotation={item.rotation}>
            <Book size={[5.2, 0.95, 3.8]} coverColor={item.color} />
          </group>
        )
      })}
    </group>
  )
}

export default function GraduationMonument({ isMobile }) {
  const centerRef = useRef()

  useFrame((state) => {
    if (!centerRef.current) return
    const t = state.clock.getElapsedTime()
    centerRef.current.position.y = Math.sin(t * 0.9) * 0.22
  })

  return (
    <group>
      {/* Cụm sách và mũ cử nhân trung tâm lơ lửng giữa không gian */}
      <group ref={centerRef}>
        <Book size={[6.8, 1.1, 4.9]} coverColor="#7c1d26" position={[0, 6.2, 0]} rotation={[0, 0.14, 0]} />
        <Book size={[5.9, 1.0, 4.3]} coverColor="#1e3a8a" position={[-0.15, 7.25, 0.05]} rotation={[0, -0.18, 0]} />
        <OpenBook position={[0, 8.15, 0.1]} rotation={[0.16, 0.08, 0]} />
        <DiplomaScroll position={[-2.8, 6.1, 3.2]} rotation={[0.12, 0.45, Math.PI / 2]} />
        <GraduationCap position={[0.2, 12.1, -0.2]} rotation={[0.16, 0.32, -0.12]} />
      </group>

      {/* Sách vở, bằng tốt nghiệp và mũ cử nhân bay xung quanh */}
      <FloatingBooks isMobile={isMobile} />
    </group>
  )
}
