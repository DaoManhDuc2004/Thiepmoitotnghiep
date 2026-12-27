import { Text, Billboard, Text3D } from '@react-three/drei'
import SnowFlakes from './SnowFlakes'
import FireWorks from './FireWorks'
import GraduationMonument from './GraduationMonument'
import { INVITATION_CONFIG } from './invitationConfig'

export default function SnowGlobeModel({ isMobile, ...props }) {
  return (
    <group {...props} dispose={null}>
      <GraduationMonument isMobile={isMobile} />
      <SnowFlakes count={isMobile ? 160 : 520} />
      <FireWorks />
      <Texts isMobile={isMobile} />
    </group>
  )
}

function Texts({ isMobile }) {
  return (
    <>
      <Text3D letterSpacing={0.06} size={0.58} font="/Inter_Bold.json" position={[-3.3, 3.6, 2.2]}>
        GRADUATION
        <meshPhysicalMaterial metalness={0.55} roughness={0.25} color="#f5c542" />
      </Text3D>
      <Billboard>
        <Text
          font="/DancingScript-VariableFont_wght.ttf"
          maxWidth={isMobile ? 14 : 13.5}
          textAlign="center"
          position={[0, 17.0, 2.2]}
          fontSize={isMobile ? 1.45 : 1.32}
          lineHeight={1.08}
          color="#fff7db"
          outlineWidth={0.05}
          outlineColor="#091428"
        >
          {INVITATION_CONFIG.globeMessage}
        </Text>
        <Text
          font="/DancingScript-VariableFont_wght.ttf"
          maxWidth={isMobile ? 13.5 : 12.5}
          textAlign="center"
          position={[0, 13.4, 2.2]}
          fillOpacity={0.98}
          fontSize={isMobile ? 0.72 : 0.62}
          color="#fde68a"
          outlineWidth={0.03}
          outlineColor="#091428"
        >
          {INVITATION_CONFIG.globeSubMessage}
        </Text>
      </Billboard>
    </>
  )
}
