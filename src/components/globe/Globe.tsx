import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import * as THREE from 'three'
import geo from '../../data/geo.json'
import { CITIES, COUNTRIES, type City, type CountryId } from '../../data/houses'

const RAD = Math.PI / 180
const HOME = { lat: 34, lon: 40, dist: 3.5 }

const at = (lat: number, lon: number, r = 1): [number, number, number] => [
  r * Math.cos(lat * RAD) * Math.sin(lon * RAD),
  r * Math.sin(lat * RAD),
  r * Math.cos(lat * RAD) * Math.cos(lon * RAD),
]

export interface GlobeProps {
  country: CountryId | null
  city?: string | null
  onCity?: (c: City) => void
  /** Nom affiché à côté du repère actif. */
  label?: (c: City) => string
  ariaLabel: string
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Terres : semis régulier de pastilles posées sur la sphère. */
function Land() {
  const ref = useRef<THREE.InstancedMesh>(null)
  const count = geo.dots.length / 2
  const mat = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(() => ({ k: { value: 1 }, a: { value: 1 } }), [])
  // de près, le semis s'efface au profit des frontières
  useFrame(({ camera }) => {
    const z = THREE.MathUtils.clamp((camera.position.length() - 1.4) / 1.8, 0, 1)
    const m = mat.current
    if (!m) return
    m.uniforms.k.value = 0.22 + 0.78 * z
    m.uniforms.a.value = 0.4 + 0.6 * z
  })
  useEffect(() => {
    const m = ref.current
    if (!m) return
    const o = new THREE.Object3D()
    for (let i = 0; i < count; i++) {
      o.position.set(...at(geo.dots[i * 2 + 1] / 10, geo.dots[i * 2] / 10, 1.001))
      o.lookAt(o.position.x * 2, o.position.y * 2, o.position.z * 2)
      o.updateMatrix()
      m.setMatrixAt(i, o.matrix)
    }
    m.instanceMatrix.needsUpdate = true
  }, [count])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <circleGeometry args={[0.0062, 12]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        transparent
        vertexShader="uniform float k; void main(){ gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*k,1.); }"
        fragmentShader="uniform float a; void main(){ gl_FragColor = vec4(.49,.53,.57,a); }"
      />
    </instancedMesh>
  )
}

function Borders() {
  const geometry = useMemo(() => {
    const v: number[] = []
    for (const r of geo.borders)
      for (let i = 0; i + 3 < r.length; i += 2) v.push(...at(r[i + 1], r[i], 1.0015), ...at(r[i + 3], r[i + 2], 1.0015))
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#59626b" />
    </lineSegments>
  )
}

function Outline({ country }: { country: CountryId }) {
  const lines = useMemo(
    () =>
      geo.focus[country].map((r) => {
        const pts: [number, number, number][] = []
        for (let i = 0; i < r.length; i += 2) pts.push(at(r[i + 1], r[i], 1.0025))
        return [...pts, pts[0]]
      }),
    [country],
  )
  return lines.map((pts, i) => <Line key={`${country}${i}`} points={pts} color="#b7cbfa" lineWidth={2} />)
}

function Ocean() {
  return (
    <mesh>
      <sphereGeometry args={[0.998, 96, 64]} />
      <shaderMaterial
        vertexShader="varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }"
        fragmentShader="varying vec3 n; varying vec3 v; void main(){ float f = pow(1.-max(dot(n,v),0.),3.); gl_FragColor = vec4(mix(vec3(.075,.087,.1), vec3(.36,.45,.62), f*.8), 1.); }"
      />
    </mesh>
  )
}

function Pin({ c, active, onCity, label, portal }: { portal: React.RefObject<HTMLDivElement>; c: City; active: boolean; onCity?: (c: City) => void; label?: (c: City) => string }) {
  const ref = useRef<THREE.Group>(null)
  const [hover, setHover] = useState(false)
  const pos = useMemo(() => at(c.coords[0], c.coords[1], 1.003), [c])
  const lit = active || hover
  useFrame(({ camera }) => {
    // taille constante à l'écran, quel que soit le zoom
    const d = camera.position.distanceTo(ref.current!.position)
    ref.current!.scale.setScalar(d * (lit ? 0.0095 : 0.0062))
  })
  return (
    <group ref={ref} position={pos}>
      <mesh>
        <sphereGeometry args={[1, 20, 16]} />
        <meshBasicMaterial color={lit ? '#ffffff' : '#9ab8f5'} />
      </mesh>
      {onCity && (
        <mesh
          onClick={(e) => {
            e.stopPropagation()
            onCity(c)
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            setHover(true)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHover(false)
            document.body.style.cursor = ''
          }}
        >
          <sphereGeometry args={[2.6, 10, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      {lit && label && (
        <Html portal={portal} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <span className="globe-label">{label(c)}</span>
        </Html>
      )}
    </group>
  )
}

function Rig({ country, city }: { country: CountryId | null; city?: string | null }) {
  const { gl, camera, size } = useThree()
  const s = useRef({ lat: HOME.lat, lon: -30, dist: HOME.dist, tLat: HOME.lat, tLon: HOME.lon, tDist: HOME.dist, idle: 0 })
  const first = useRef(true)

  useEffect(() => {
    const g = s.current
    const c = city ? CITIES.find((x) => x.key === city) : null
    const v = country ? COUNTRIES[country].view : null
    const lon = c && v ? v[1] + (c.coords[1] - v[1]) * 0.6 : v ? v[1] : g.tLon
    // chemin le plus court autour du globe
    g.tLon = g.lon + ((((lon - g.lon) % 360) + 540) % 360) - 180
    g.tLat = c && v ? v[0] + (c.coords[0] - v[0]) * 0.6 : v ? v[0] : HOME.lat
    g.tDist = v ? (c ? 1 + (v[2] - 1) * 0.6 : v[2]) : HOME.dist
    if (reduced()) Object.assign(g, { lat: g.tLat, lon: g.tLon, dist: g.tDist })
    if (first.current && v) Object.assign(g, { lat: g.tLat - 14, lon: g.tLon - 60, dist: HOME.dist })
    first.current = false
    g.idle = 0
  }, [country, city])

  useEffect(() => {
    const el = gl.domElement
    let last: { x: number; y: number } | null = null
    const down = (e: PointerEvent) => (last = { x: e.clientX, y: e.clientY })
    const move = (e: PointerEvent) => {
      if (!last) return
      const g = s.current
      const k = (g.dist - 1) * 0.16
      g.tLon -= (e.clientX - last.x) * k
      if (e.pointerType !== 'touch') g.tLat = THREE.MathUtils.clamp(g.tLat + (e.clientY - last.y) * k, -70, 80)
      g.idle = -3
      last = { x: e.clientX, y: e.clientY }
    }
    const up = () => (last = null)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [gl])

  useFrame((_, dt) => {
    const g = s.current
    const d = Math.min(dt, 0.05)
    g.idle += d
    if (!country && g.idle > 0 && !reduced()) g.tLon += d * 5
    const k = 1 - Math.exp(-d * 2.6)
    g.lat += (g.tLat - g.lat) * k
    g.lon += (g.tLon - g.lon) * k
    g.dist += (g.tDist - g.dist) * k
    const fit = size.width < size.height ? size.height / size.width : 1
    camera.position.set(...at(g.lat, g.lon, 1 + (g.dist - 1) * Math.min(fit, 1.7)))
    camera.lookAt(0, 0, 0)
  })
  return null
}

/** Globe terrestre : terres en semis de points, repères des villes horlogères. */
export default function Globe({ country, city, onCity, label, ariaLabel }: GlobeProps) {
  const box = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (box.current) io.observe(box.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={box} className="globe" role="img" aria-label={ariaLabel}>
      <Canvas frameloop={visible ? 'always' : 'never'} dpr={[1, 2]} camera={{ fov: 36, near: 0.05, far: 20, position: [0, 0, 3.5] }} flat>
        <Ocean />
        <Land />
        <Borders />
        {country && <Outline country={country} />}
        {CITIES.map((c) => (
          <Pin key={c.key} c={c} active={c.key === city} onCity={onCity} label={label} portal={box as React.RefObject<HTMLDivElement>} />
        ))}
        <Rig country={country} city={city} />
      </Canvas>
    </div>
  )
}
