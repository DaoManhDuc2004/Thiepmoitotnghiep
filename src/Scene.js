import { Environment, Lightformer, OrbitControls } from '@react-three/drei'

export default function SceneSetup({ isMobile }) {
  return (
    <>
      <color attach="background" args={['#091428']} />
      <ambientLight intensity={isMobile ? 2.4 : 2.5} />
      <directionalLight position={[5, 8, 6]} intensity={1.15} color="#fff7db" />
      <OrbitControls
        enablePan={false}
        enableZoom={!isMobile}
        autoRotate
        autoRotateSpeed={isMobile ? 0.45 : 0.65}
        maxDistance={isMobile ? 10 : 25}
        maxPolarAngle={Math.PI / 1.8}
        minDistance={2.5}
      />
      <Environment files="/background_hdr.exr" resolution={isMobile ? 256 : 512}>
        <group rotation={[0, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={1.8}
            color="#ffe6a7"
            position={[0, 10, -10]}
            scale={20}
            onUpdate={(self) => self.lookAt(0, 0, 0)}
          />
          <Lightformer
            intensity={0.7}
            color="#dbeafe"
            onUpdate={(self) => self.lookAt(0, 0, 0)}
            position={[-5, 1, -1]}
            rotation-y={Math.PI / 2}
            scale={[50, 10, 1]}
          />
          <Lightformer
            intensity={0.25}
            color="#fde68a"
            onUpdate={(self) => self.lookAt(0, 0, 0)}
            position={[10, 1, 0]}
            rotation-y={-Math.PI / 2}
            scale={[50, 10, 1]}
          />
        </group>
      </Environment>
    </>
  )
}
