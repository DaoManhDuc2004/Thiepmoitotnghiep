import { Canvas } from '@react-three/fiber'
import { Loader } from '@react-three/drei'
import { useState, Suspense, useRef, useEffect, useCallback } from 'react'
import PostProcessingEffects from './PostProcessingEffects'
import SnowGlobeModel from './SnowGlobeModel'
import Overlay from './Overlay'
import SceneSetup from './Scene'
import { INVITATION_CONFIG } from './invitationConfig'

export default function App() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768)
  const canvasConfig = { antialias: !isMobile, depth: true, stencil: false, alpha: false }

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const startMusicIfNeeded = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {})
    }
  }, [])

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(console.warn)
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }, [])

  return (
    <div className="app-shell" onClickCapture={startMusicIfNeeded}>
      <audio
        ref={audioRef}
        src={INVITATION_CONFIG.musicSrc}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <div className="canvas-backdrop">
        <Canvas
          gl={canvasConfig}
          camera={{
            position: isMobile ? [0, 0.15, 6.2] : [0, 0.35, 4.6],
            fov: isMobile ? 46 : 40,
            far: 20000
          }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        >
          <Suspense fallback={null}>
            <SceneSetup isMobile={isMobile} />
            <SnowGlobeModel
              isMobile={isMobile}
              position={isMobile ? [0, 0.25, 0] : [0, -0.85, 0]}
              scale={isMobile ? 0.072 : 0.095}
            />
            {!isMobile && <PostProcessingEffects />}
          </Suspense>
        </Canvas>
      </div>
      <Overlay isMobile={isMobile} isPlaying={isPlaying} onToggleMusic={toggleMusic} />
      <Loader />
    </div>
  )
}
