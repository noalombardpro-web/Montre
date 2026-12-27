import { lazy, Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveEvents, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { useAtelier } from '../store/useAtelier'
import { THUMB_MODE } from '../lib/env'
import { Studio } from './Studio'
import { CameraRig } from './CameraRig'
import { WatchStage } from './WatchStage'
import { Effects } from './Effects'
import { ReadyGate, Screenshot } from './SceneUtils'
import { MovementClock } from '../models/procedural/MovementParts'
import { TourDriver } from './TourDriver'
import { CutPlane } from './CutPlane'

/** Donne exactement #0e1012 (--color-surface) après le tonemapping neutre, qui écrase les noirs. */
const STAGE_BG: [number, number, number] = [0.0265, 0.0273, 0.0281]

const DevTools = import.meta.env.DEV ? lazy(() => import('../debug/DevTools')) : () => null

/** Canvas WebGL unique, partagé entre la landing et l'atelier (transitions continues). */
export default function Experience() {
  const quality = useAtelier((s) => s.quality)
  const page = useAtelier((s) => s.page)
  const ready = useAtelier((s) => s.sceneReady)
  const covered = useAtelier((s) => s.covered)
  const high = quality === 'high'
  const [dpr, setDpr] = useState(high ? 1.75 : 1)
  // la scène est démontée sur les pages sans 3D : elle devra se redéclarer prête
  useEffect(() => () => useAtelier.getState().set({ sceneReady: false, staged: false }), [])
  return (
    <Canvas
      frameloop={covered && page !== 'atelier' ? 'never' : 'always'}
      className={`scene-canvas ${page !== 'atelier' ? 'is-landing' : ''} ${ready ? 'is-ready' : ''}`}
      dpr={THUMB_MODE ? [1, 1] : [1, dpr]}
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: THUMB_MODE, stencil: false }}
      camera={{ fov: 30, near: 2, far: 2000, position: [40, 12, 128] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THUMB_MODE ? THREE.NeutralToneMapping : THREE.NoToneMapping
        THUMB_MODE ? gl.setClearAlpha(0) : gl.setClearColor('#0e1012')
      }}
      onPointerMissed={() => {
        const s = useAtelier.getState()
        if (s.page === 'atelier' && s.selected && !s.isolate) s.select(null)
      }}
      aria-label="Vue 3D interactive de la montre"
      role="img"
    >
      {!THUMB_MODE && <color attach="background" args={STAGE_BG} />}
      <PerformanceMonitor
        flipflops={3}
        onDecline={() => setDpr((d) => Math.max(1, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(high ? 2 : 1.5, d + 0.25))}
        onFallback={() => useAtelier.getState().set({ quality: 'low' })}
      />
      <AdaptiveEvents />
      <MovementClock />
      <TourDriver />
      <CutPlane />
      <Suspense fallback={null}>
        <Studio high={high} />
        <WatchStage high={high} />
        <ReadyGate />
      </Suspense>
      <CameraRig />
      <Effects high={high} />
      <Screenshot />
      {import.meta.env.DEV && (
        <Suspense fallback={null}>
          <DevTools />
        </Suspense>
      )}
    </Canvas>
  )
}
