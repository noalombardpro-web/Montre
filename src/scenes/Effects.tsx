import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { useFrame } from '@react-three/fiber'
import { useDebug } from '../store/useDebug'
import { useAtelier } from '../store/useAtelier'
import { POSTER_MODE, THUMB_MODE } from '../lib/env'

/** Post-traitement : bloom léger (indices luminescents), tonemapping AgX, vignettage. */
export function Effects({ high }: { high: boolean }) {
  const d = useDebug()
  const night = useAtelier((s) => s.night)
  if (THUMB_MODE) return <ThumbRender />
  return (
    <EffectComposer multisampling={high ? 4 : 0} enableNormalPass={false}>
      <Bloom mipmapBlur intensity={night ? d.bloom : d.bloom * 0.2} luminanceThreshold={night ? d.bloomThreshold : 1.1} luminanceSmoothing={0.15} radius={0.7} />
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      <Vignette eskil={false} offset={0.28} darkness={POSTER_MODE ? 0 : d.vignette} />
    </EffectComposer>
  )
}

/**
 * Mode vignette : sans post-traitement, on dessine nous-mêmes. Toute priorité > 0 dans
 * useFrame désactive le rendu automatique de R3F ; celui-ci doit donc être explicite.
 */
function ThumbRender() {
  useFrame(({ gl, scene, camera }) => gl.render(scene, camera), 1)
  return null
}
