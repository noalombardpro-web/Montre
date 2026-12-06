import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { anim, useAtelier } from '../store/useAtelier'
import { useDebug } from '../store/useDebug'
import { POSTER_MODE, THUMB_MODE } from '../lib/env'
import { braceletBottom } from '../models/procedural/Bracelet'
import { WATCH_BY_ID } from '../data/watches'

const DOME_VS = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`
const DOME_FS = /* glsl */ `
varying vec3 vDir;
void main() {
  float y = vDir.y;
  // sol sombre -> horizon gris chaud -> plafond légèrement plus clair
  vec3 floorC = vec3(0.010, 0.010, 0.012);
  vec3 horizon = vec3(0.085, 0.078, 0.070);
  vec3 ceil = vec3(0.060, 0.062, 0.070);
  vec3 c = y < 0.0 ? mix(horizon, floorC, smoothstep(0.0, 0.55, -y)) : mix(horizon, ceil, smoothstep(0.0, 0.7, y));
  // bande d'horizon fine et lumineuse (filet de lumière sur les carrures)
  c += vec3(0.10, 0.09, 0.08) * exp(-pow(y / 0.06, 2.0));
  gl_FragColor = vec4(c, 1.0);
}`

/**
 * Studio photo procédural (HDRI généré en temps réel par des « lightformers ») :
 * aucun fichier HDR à télécharger, reflets maîtrisés comme en studio horloger.
 */
export function Studio({ high }: { high: boolean }) {
  const d = useDebug()
  const shadows = useRef<THREE.Group>(null)
  const keys = useRef<THREE.DirectionalLight[]>([])
  const scene = useThree((st) => st.scene)
  const wrist = useAtelier((st) => st.wrist)
  const watchId = useAtelier((st) => st.watchId)
  const scale = (WATCH_BY_ID[watchId]?.style.diameter ?? 40) / 40
  const floorY = braceletBottom(wrist) * scale
  useFrame((_, dt) => {
    const st = useAtelier.getState()
    if (shadows.current) shadows.current.visible = anim.explode < 0.15 && anim.movement < 0.5 && !st.tour && !st.night && !THUMB_MODE
    // Mode nuit : on éteint progressivement le studio, seule la luminescence reste
    const target = st.night ? 0.03 : d.envIntensity
    scene.environmentIntensity = THREE.MathUtils.damp(scene.environmentIntensity ?? 1, target, 3, dt)
    keys.current.forEach((l, i) => {
      if (l) l.intensity = THREE.MathUtils.damp(l.intensity, st.night ? 0 : d.keyLight * (i ? 0.8 : 1), 3, dt)
    })
  })
  return (
    <>
      <Environment resolution={high ? 512 : 256} frames={1} environmentIntensity={d.envIntensity}>
        <color attach="background" args={['#060607']} />
        {/* dôme en dégradé : demi-tons pour que l'acier poli lise comme du métal, pas comme un miroir noir */}
        <mesh scale={40}>
          <sphereGeometry args={[1, 48, 24]} />
          <shaderMaterial side={THREE.BackSide} depthWrite={false} vertexShader={DOME_VS} fragmentShader={DOME_FS} />
        </mesh>
        {/* softbox principale, au-dessus */}
        <Lightformer form="rect" intensity={3.2} color="#fff6ea" position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        {/* bandes latérales (reflets allongés sur la carrure et les maillons) */}
        <Lightformer form="rect" intensity={2.4} color="#ffffff" position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[12, 0.8, 1]} />
        <Lightformer form="rect" intensity={1.8} color="#f3ecdf" position={[6, 0.5, -1]} rotation-y={-Math.PI / 2} scale={[12, 0.6, 1]} />
        {/* face avant douce */}
        <Lightformer form="rect" intensity={0.35} color="#ffffff" position={[3, 2, 7]} scale={[3, 1.5, 1]} />
        {/* contre-jour chaud */}
        <Lightformer form="ring" intensity={1.6} color="#e9c98f" position={[2, 3, -7]} scale={3} />
        {/* softbox arrière : éclaire le calibre vu par le fond */}
        <Lightformer form="rect" intensity={1.8} color="#fff8ee" position={[-1, 2, -7]} scale={[8, 3.5, 1]} />
        {/* lueur froide basse */}
        <Lightformer form="rect" intensity={0.5} color="#9fb6d8" position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
      <directionalLight ref={(l) => void (l && (keys.current[0] = l))} position={[40, 80, 60]} intensity={d.keyLight} color="#fff3e2" />
      <directionalLight ref={(l) => void (l && (keys.current[1] = l))} position={[-30, 40, -90]} intensity={d.keyLight * 0.8} color="#f4efe6" />
      <ambientLight intensity={0.06} />
      {!THUMB_MODE && !POSTER_MODE && <Backdrop />}
      <group ref={shadows}>
        <ContactShadows
          key={`${wrist}-${watchId}`}
          position={[0, floorY - 0.8, -18 * scale]}
          scale={[160, 160]}
          resolution={high ? 512 : 256}
          blur={2.4}
          far={50}
          opacity={0.65}
          color="#000000"
          frames={high ? Infinity : 1}
        />
      </group>
    </>
  )
}

const BACKDROP_FS = /* glsl */ `
uniform float uNight;
uniform float uAspect;
varying vec2 vUv;
void main() {
  vec2 p = (vUv - vec2(0.5, 0.52)) * vec2(uAspect, 1.0);
  float r = length(p);
  // halo chaud derrière la montre, fond profond vers les bords
  vec3 day = mix(vec3(0.052, 0.046, 0.038), vec3(0.012, 0.012, 0.015), smoothstep(0.0, 0.9, r));
  vec3 night = mix(vec3(0.010, 0.028, 0.030), vec3(0.004, 0.005, 0.008), smoothstep(0.0, 0.8, r));
  vec3 c = mix(day, night, uNight);
  // grain très léger contre le banding du dégradé
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`

/** Fond de studio : dégradé radial plein écran dessiné derrière tout le reste. */
function Backdrop() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const size = useThree((st) => st.size)
  useFrame((_, dt) => {
    if (!mat.current) return
    const u = mat.current.uniforms
    u.uNight.value = THREE.MathUtils.damp(u.uNight.value, useAtelier.getState().night ? 1 : 0, 3, dt)
    u.uAspect.value = size.width / size.height
  })
  return (
    <mesh renderOrder={-1000} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        depthTest={false}
        depthWrite={false}
        uniforms={{ uNight: { value: 0 }, uAspect: { value: 1 } }}
        vertexShader={`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`}
        fragmentShader={BACKDROP_FS}
      />
    </mesh>
  )
}
