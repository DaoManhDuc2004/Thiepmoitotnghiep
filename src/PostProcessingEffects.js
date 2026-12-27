import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'

export default function PostProcessingEffects() {
  return (
    <EffectComposer disableNormalPass multisampling={0}>
      <Bloom mipmapBlur luminanceThreshold={1.05} intensity={0.45} luminanceSmoothing={0.15} />
      <Vignette darkness={0.45} offset={0.35} />
    </EffectComposer>
  )
}
