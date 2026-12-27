import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMemo, useRef } from 'react'
import { easing } from 'maath'

export default function SnowFlakes({ count }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + Math.random() * 2)
      const theta = Math.random() * 2 * Math.PI

      const radius = 8 + Math.random() * 14
      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = 10 + radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)

      const speed = 0.001 + Math.random() / 14
      const scale = 0.4 + Math.random() * 0.9

      temp.push({ phi, theta, radius, speed, x, y, z, scale })
    }
    return temp
  }, [count])

  useFrame((state, delta) => {
    if (!mesh.current) return
    easing.damp3(mesh.current.rotation, [0, -state.pointer.y * state.viewport.width * 1.2, 0], 0.75, delta)

    for (let i = 0; i < particles.length; i++) {
      const particle = particles[i]
      particle.theta += particle.speed / 20

      const x = particle.radius * Math.sin(particle.phi) * Math.cos(particle.theta)
      const y = 10 + particle.radius * Math.sin(particle.phi) * Math.sin(particle.theta)
      const z = particle.radius * Math.cos(particle.phi)

      dummy.position.set(x, y, z)
      dummy.scale.setScalar(particle.scale)
      dummy.rotation.set(particle.phi, particle.theta, 0)
      dummy.updateMatrix()

      mesh.current.setMatrixAt(i, dummy.matrix)
    }

    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <dodecahedronGeometry args={[0.075, 0]} />
      <meshStandardMaterial color="#ffd56b" emissive="#f5b82e" emissiveIntensity={1.6} />
    </instancedMesh>
  )
}
