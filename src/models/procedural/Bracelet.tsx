import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { BRACELETS, type BraceletId } from '../../data/watches'
import { useDisposable } from '../../lib/useDisposable'
import { merge } from '../../lib/geometry'
import type { WatchMaterials } from '../materials'
import { anim } from '../../store/useAtelier'
import { staggered } from '../../lib/explode'
import { NECK, bend, frameMatrix, getPath, type BraceletPath } from './braceletPath'

const CASE_R = 20.1
/** Écart vertical du brin de 6 h en vue éclatée (la pièce entière monte de 18 mm). */
const DROP = 36

/* ================================================================================
 * Maillon : bloc à arêtes adoucies et dessus bombé. Le dessus et les flancs sont deux
 * géométries distinctes : satiné sur le dessus, poli miroir sur les chants.
 * ================================================================================ */

interface PlateOpts {
  /** Rayon des arêtes. */
  r?: number
  /** Bombé dans la largeur / dans la longueur (mm de flèche). */
  cx?: number
  cy?: number
  /** Subdivisions de la longueur (pièces cintrées). */
  my?: number
}

function plate(w: number, l: number, h: number, { r = 0.35, cx = 0, cy = 0, my = 3 }: PlateOpts = {}) {
  const K = 2
  const half = [w / 2, l / 2, h / 2]
  const mids = [cx ? 6 : 1, Math.max(my, cy ? 5 : 1), 1]
  const seg = mids.map((m) => m + 2 * K)
  const box = new THREE.BoxGeometry(2, 2, 2, seg[0], seg[1], seg[2])
  const p = box.attributes.position
  const n = box.attributes.normal
  const uv = box.attributes.uv
  const v = [0, 0, 0]
  const inner = [0, 0, 0]
  const d = [0, 0, 0]
  for (let i = 0; i < p.count; i++) {
    v[0] = p.getX(i)
    v[1] = p.getY(i)
    v[2] = p.getZ(i)
    for (let k = 0; k < 3; k++) {
      const idx = Math.round(((v[k] + 1) / 2) * seg[k])
      const core = half[k] - r
      if (idx < K) {
        inner[k] = -core
        d[k] = -Math.tan(((K - idx) / K) * (Math.PI / 4))
      } else if (idx > seg[k] - K) {
        inner[k] = core
        d[k] = Math.tan(((idx - (seg[k] - K)) / K) * (Math.PI / 4))
      } else {
        inner[k] = -core + (2 * core * (idx - K)) / mids[k]
        d[k] = 0
      }
    }
    const len = Math.hypot(d[0], d[1], d[2]) || 1
    const nx = d[0] / len
    const ny = d[1] / len
    const nz = d[2] / len
    const x = inner[0] + nx * r
    const y = inner[1] + ny * r
    const z = inner[2] + nz * r
    const top = THREE.MathUtils.clamp(z / h + 0.5, 0, 1)
    const fx = (2 * cx * x) / (half[0] * half[0])
    const fy = (2 * cy * y) / (half[1] * half[1])
    const sag = cx * (x / half[0]) ** 2 + cy * (y / half[1]) ** 2
    p.setXYZ(i, x, y, z - sag * top)
    const g = nz > 0 ? 1 : 0
    const m = Math.hypot(nx + fx * nz * g, ny + fy * nz * g, nz) || 1
    n.setXYZ(i, (nx + fx * nz * g) / m, (ny + fy * nz * g) / m, nz / m)
    // u = sens du satinage (longueur du bracelet)
    uv.setXY(i, y / 12, x / 12 + z / 12)
  }
  const idx = Array.from(box.index!.array)
  const part = (from: number, to: number, from2 = 0, to2 = 0) => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', p.clone())
    g.setAttribute('normal', n.clone())
    g.setAttribute('uv', uv.clone())
    g.setIndex([...idx.slice(from, to), ...idx.slice(from2, to2)])
    return g
  }
  const [, , , , pz, nz] = box.groups
  const res = { top: part(pz.start, pz.start + pz.count), side: part(0, pz.start, nz.start, nz.start + nz.count) }
  box.dispose()
  return res
}

/* ================================================================================
 * Dessins de bracelets. Les rangs sont décalés d'un demi-pas, comme sur un vrai
 * bracelet : chaque maillon central relie deux maillons latéraux par une goupille.
 * ================================================================================ */

interface Piece extends PlateOpts {
  x: number
  w: number
  len: number
  h: number
  /** Décalage le long du bracelet, en fraction de pas. */
  offset: number
  /** Surélévation. */
  lift?: number
  finish: 'satin' | 'polish'
  /** Rang en or sur les versions bicolores. */
  accent?: boolean
}

interface Layout {
  pitch: number
  taper: number
  /** Demi-largeur du bloc central de l'embout. */
  tab: number
  pieces: Piece[]
}

const pair = (p: Piece): Piece[] => [{ ...p, x: -p.x }, p]

const LAYOUTS = {
  /** Trois rangs plats : larges, sobres, arêtes nettes. */
  oyster: {
    pitch: 6.5,
    taper: 0.2,
    tab: 3.55,
    pieces: [
      ...pair({ x: 6.75, w: 6.1, len: 6.34, h: 3.0, r: 0.3, cy: 0.22, cx: 0.06, offset: 0, finish: 'satin' }),
      { x: 0, w: 7.1, len: 6.34, h: 3.1, r: 0.32, cy: 0.24, offset: 0.5, finish: 'satin', accent: true },
    ],
  },
  /** Cinq rangs : trois perles polies entre deux maillons satinés. */
  jubilee: {
    pitch: 4.5,
    taper: 0.2,
    tab: 4.5,
    pieces: [
      ...pair({ x: 7.25, w: 5.1, len: 4.36, h: 2.7, r: 0.4, cy: 0.42, cx: 0.12, offset: 0, finish: 'satin' }),
      ...pair({ x: 3.05, w: 2.95, len: 4.34, h: 2.9, r: 0.55, cy: 0.62, cx: 0.4, offset: 0.5, finish: 'polish', accent: true }),
      { x: 0, w: 2.95, len: 4.34, h: 2.95, r: 0.55, cy: 0.62, cx: 0.4, offset: 0.5, finish: 'polish', accent: true },
    ],
  },
  /** Trois rangs demi-ronds en métal massif. */
  president: {
    pitch: 5.4,
    taper: 0.18,
    tab: 3.75,
    pieces: [
      ...pair({ x: 6.85, w: 5.95, len: 5.24, h: 3.2, r: 0.6, cy: 0.85, cx: 0.3, offset: 0, finish: 'satin' }),
      { x: 0, w: 7.5, len: 5.24, h: 3.3, r: 0.6, cy: 0.9, cx: 0.2, offset: 0.5, finish: 'polish', accent: true },
    ],
  },
  /** Cinq rangs : deux filets polis encadrent le rang central satiné. */
  link5: {
    pitch: 5.8,
    taper: 0.18,
    tab: 4.6,
    pieces: [
      ...pair({ x: 7.3, w: 5.0, len: 5.64, h: 2.9, r: 0.35, cy: 0.4, cx: 0.1, offset: 0, finish: 'satin' }),
      ...pair({ x: 4.1, w: 1.25, len: 5.64, h: 3.05, r: 0.4, cy: 0.42, offset: 0.5, finish: 'polish', accent: true }),
      { x: 0, w: 6.8, len: 5.64, h: 2.95, r: 0.35, cy: 0.42, offset: 0.5, finish: 'satin' },
    ],
  },
  /** Intégré à doubles plots : larges barrettes satinées reliées par deux plots polis. */
  studs: {
    pitch: 7.3,
    taper: 0.34,
    tab: 0,
    pieces: [
      { x: 0, w: 22.4, len: 5.3, h: 3.1, r: 0.45, cx: 0.45, offset: 0, finish: 'satin' },
      ...pair({ x: 3.7, w: 4.4, len: 3.3, h: 2.7, r: 0.4, cy: 0.12, offset: 0.5, finish: 'polish', accent: true }),
    ],
  },
  /** Intégré en H : l'axe central poli s'encastre dans les maillons satinés. */
  hlink: {
    pitch: 6.9,
    taper: 0.32,
    tab: 0,
    pieces: [
      ...pair({ x: 7.35, w: 7.6, len: 6.7, h: 3.0, r: 0.4, cx: 0.25, cy: 0.12, offset: 0, finish: 'satin' }),
      { x: 0, w: 7.0, len: 6.7, h: 3.3, r: 0.75, cy: 0.3, cx: 0.3, offset: 0.5, lift: 0.15, finish: 'polish', accent: true },
    ],
  },
} satisfies Record<string, Layout>

type LayoutId = keyof typeof LAYOUTS

const layoutFor = (type: BraceletId, screws: boolean): LayoutId => (type === 'integrated' ? (screws ? 'studs' : 'hlink') : (type as LayoutId))

const CLASP_HALF = 16.5

/** Embout ajusté : épouse le boîtier entre les cornes et prolonge les rangs du bracelet. */
function endLink(path: BraceletPath, layout: Layout) {
  const W = 9.85
  const G = 0.06
  const Y0 = 25.3
  const arc = (x: number) => Math.sqrt(CASE_R * CASE_R - x * x) - Y0 + 0.12
  const block = (x0: number, x1: number, end: number, h: number) => {
    const b = 0.28
    const s = new THREE.Shape()
    const n = 8
    for (let i = 0; i <= n; i++) {
      const x = x0 + b + ((x1 - x0 - 2 * b) * i) / n
      if (i) s.lineTo(x, arc(x) + b)
      else s.moveTo(x, arc(x) + b)
    }
    s.lineTo(x1 - b, end - b)
    s.lineTo(x0 + b, end - b)
    s.closePath()
    const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 1 })
    g.translate(0, 0, -h / 2 + b)
    const p = g.attributes.position
    const uv = g.attributes.uv
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getY(i) / 12, p.getX(i) / 12)
    return bend(g, path, 0)
  }
  const stop = 0.1
  const tabEnd = layout.pitch / 2 - 0.08
  const side = merge([block(-W, -layout.tab - G, -stop, 3.0), block(layout.tab + G, W, -stop, 3.0)])
  const mid = block(-layout.tab + G, layout.tab - G, tabEnd, 3.1)
  const flip = (g: THREE.BufferGeometry) => g.clone().rotateZ(Math.PI)
  return { top: { side, mid }, bottom: { side: flip(side), mid: flip(mid) } }
}

function MetalBracelet({ m, type, twoTone, screws, path }: { m: WatchMaterials; type: BraceletId; twoTone: boolean; screws: boolean; path: BraceletPath }) {
  const id = layoutFor(type, screws)
  const layout: Layout = LAYOUTS[id]
  const integrated = type === 'integrated'
  const start = id === 'studs' ? -3.1 : integrated ? -2 : 0
  const usable = path.length - CLASP_HALF - start
  const rows = Math.round(usable / layout.pitch)
  const pitch = usable / rows

  const geos = useDisposable(() => layout.pieces.map((p) => plate(p.w, p.len, p.h, p)), [layout])
  const ends = useDisposable(() => (integrated ? null : endLink(path, layout)), [path, layout, integrated])

  const slots = useMemo(
    () =>
      layout.pieces.map((p) => {
        const out: { d: number; strand: 1 | -1; index: number }[] = []
        for (const strand of [1, -1] as const)
          // le rang central d'un bracelet intégré prend naissance sous le boîtier
          for (let i = p.offset && integrated ? -1 : 0; i < rows; i++) out.push({ d: start + (i + 0.5 + p.offset) * pitch, strand, index: i })
        return out
      }),
    [layout, rows, pitch, start],
  )

  const refs = useRef<(THREE.InstancedMesh | null)[]>([])
  const endRefs = useRef<(THREE.Group | null)[]>([])
  const lastE = useRef(-1)

  const update = (e: number) => {
    const M = new THREE.Matrix4()
    slots.forEach((list, k) => {
      const piece = layout.pieces[k]
      const meshes = [refs.current[k * 2], refs.current[k * 2 + 1]]
      list.forEach((s, i) => {
        // éclatement : les maillons s'espacent le long du trajet, les rangs se séparent
        const d = Math.min(s.d + e * (1 + Math.max(0, s.index) * 0.45), path.length + 6)
        const f = path.loop(s.strand > 0 ? d : 2 * path.length - d)
        const taper = 1 - layout.taper * THREE.MathUtils.clamp(s.d / path.length, 0, 1)
        const lift = (piece.lift ?? 0) + e * (piece.offset ? 3.4 : 1.2)
        frameMatrix(f, piece.x * taper * (1 + 0.12 * e), taper, lift, M)
        if (s.strand < 0) M.elements[13] -= DROP * e
        meshes.forEach((mesh) => mesh?.setMatrixAt(i, M))
      })
      meshes.forEach((mesh) => {
        if (!mesh) return
        mesh.instanceMatrix.needsUpdate = true
        mesh.computeBoundingSphere()
      })
    })
    endRefs.current.forEach((g, i) => g?.position.set(0, i === 0 ? e * 5 : -e * 5 - DROP * e, 0))
  }

  useLayoutEffect(() => {
    lastE.current = -1
    update(staggered(anim.explode, 25))
  })
  useFrame(() => {
    const e = staggered(anim.explode, 25)
    if (Math.abs(e - lastE.current) < 1e-4) return
    lastE.current = e
    update(e)
  })

  const accent = (p: Piece) => twoTone && !!p.accent
  const satin = (gold: boolean) => (gold ? m.accentBrushed : m.metalBrushed)
  const polish = (gold: boolean) => (gold ? m.accent : m.metal)
  const midPiece = layout.pieces[layout.pieces.length - 1]

  return (
    <group>
      {layout.pieces.map((p, k) =>
        (['top', 'side'] as const).map((face, j) => (
          <instancedMesh
            key={`${id}-${k}-${face}-${slots[k].length}`}
            ref={(el) => {
              refs.current[k * 2 + j] = el
            }}
            args={[geos[k][face], face === 'top' && p.finish === 'satin' ? satin(accent(p)) : polish(accent(p)), slots[k].length]}
            castShadow
            frustumCulled={false}
          />
        )),
      )}
      {ends &&
        [ends.top, ends.bottom].map((g, i) => (
          <group
            key={i}
            ref={(el) => {
              endRefs.current[i] = el
            }}
          >
            <mesh geometry={g.side} material={m.metalBrushed} castShadow />
            <mesh geometry={g.mid} material={midPiece.finish === 'satin' ? satin(accent(midPiece)) : polish(accent(midPiece))} castShadow />
          </group>
        ))}
    </group>
  )
}

/* ================================================================================
 * Bracelets souples : brin court (boucle) à 12 h, brin long (trous) à 6 h, qui passe
 * dans la boucle puis sous les deux passants.
 * ================================================================================ */

type StrapKind = 'leather' | 'rubber' | 'canvas'
const strapKind = (t: BraceletId): StrapKind => (t.startsWith('leather') ? 'leather' : t === 'canvas' ? 'canvas' : 'rubber')
const STRAP: Record<StrapKind, { t0: number; t1: number; pad: number; dome: number }> = {
  leather: { t0: 4.7, t1: 2.3, pad: 30, dome: 0.9 },
  rubber: { t0: 4.4, t1: 3.0, pad: 24, dome: 0.35 },
  canvas: { t0: 3.4, t1: 2.5, pad: 22, dome: 0.35 },
}
const TAIL = 27
const strapWidth = (d: number, L: number) => 19.7 - 3.7 * THREE.MathUtils.smoothstep(d, 4, L * 0.92)
const strapThick = (k: StrapKind, d: number) => {
  const s = STRAP[k]
  return s.t1 + (s.t0 - s.t1) * (1 - THREE.MathUtils.smoothstep(d, 0, s.pad))
}

/** Abscisse (relative à la corne) de l'extrémité côté boîtier : bout galbé. */
const curvedStart = (x: number) => Math.sqrt(CASE_R * CASE_R - x * x) - 25.3 + 0.35

function strapGeometry(path: BraceletPath, kind: StrapKind, long: boolean) {
  const L = path.length
  const end = long ? L + TAIL : L - 0.5
  const rows = Math.round((end + NECK) / 0.9)
  const dome = STRAP[kind].dome
  // section : dessus bombé, arêtes arrondies, dessous plat
  const section: [number, number, number][] = []
  const top = 10
  for (let i = 0; i <= top; i++) section.push([1 - (2 * i) / top, 1, 0])
  for (let i = 1; i < 5; i++) section.push([-1, 1, (i / 5) * Math.PI])
  for (let i = 0; i <= 4; i++) section.push([-1 + (2 * i) / 4, -1, 0])
  for (let i = 1; i < 5; i++) section.push([1, -1, (i / 5) * Math.PI])
  const R = section.length
  const pos: number[] = []
  const uv: number[] = []
  const index: number[] = []
  for (let i = 0; i <= rows; i++) {
    const base = -NECK + ((end + NECK) * i) / rows
    const th = strapThick(kind, Math.max(0, base))
    let w = strapWidth(base, L)
    if (long) {
      const k = THREE.MathUtils.clamp((base - (end - 8)) / 8, 0, 1)
      w *= Math.pow(1 - Math.pow(k, 2.3), 1 / 2.3)
    }
    const lift = long ? (strapThick(kind, L) + 0.25) * THREE.MathUtils.smoothstep(base, L - 16, L - 2) : 0
    const rc = Math.min(th / 2, 1, w / 2)
    for (const [sx, sz, a] of section) {
      const flat = Math.max(w / 2 - rc, 0)
      let x = sx * flat
      let z = (sz * th) / 2
      if (a) {
        // demi-cercle d'arête
        x = sx * (flat + rc * Math.sin(a))
        z = sz * (th / 2) * Math.cos(a)
      }
      if (z > 0) z -= dome * Math.pow(Math.min(1, Math.abs(x) / Math.max(w / 2, 1e-3)), 4) * Math.min(1, th / 3.4)
      const s = base + (curvedStart(Math.min(Math.abs(x), 9.9)) + NECK) * Math.max(0, 1 - (base + NECK) / 9)
      const f = path.loop(s)
      const zz = z + lift
      pos.push(x, f.pos.y + f.n.y * zz, f.pos.z + f.n.z * zz)
      uv.push(x / 20 + 0.5, s / 20)
    }
  }
  for (let i = 0; i < rows; i++)
    for (let k = 0; k < R; k++) {
      const k1 = (k + 1) % R
      const a = i * R + k
      const b = i * R + k1
      const c = a + R
      const d = b + R
      index.push(a, c, b, b, c, d)
    }
  for (let k = 1; k < R - 1; k++) {
    index.push(0, k, k + 1)
    const o = rows * R
    index.push(o, o + k + 1, o + k)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return long ? g.rotateZ(Math.PI) : g
}

function StrapBracelet({ m, type, path }: { m: WatchMaterials; type: BraceletId; path: BraceletPath }) {
  const kind = strapKind(type)
  const L = path.length
  const geos = useDisposable(() => {
    const flip = new THREE.Matrix4().makeRotationZ(Math.PI)
    const matrix = (long: boolean, d: number, x: number, lift: number) => {
      const M = frameMatrix(path.loop(d), x, 1, lift, new THREE.Matrix4())
      return long ? M.premultiply(flip) : M
    }
    const surface = (long: boolean, d: number, edge: number) => {
      const th = strapThick(kind, Math.max(0, d))
      const over = long ? (strapThick(kind, L) + 0.25) * THREE.MathUtils.smoothstep(d, L - 16, L - 2) : 0
      return th / 2 - STRAP[kind].dome * Math.pow(edge, 4) * Math.min(1, th / 3.4) + over
    }
    const stitchTop: THREE.Matrix4[] = []
    const stitchBottom: THREE.Matrix4[] = []
    if (kind !== 'rubber') {
      for (const long of [false, true]) {
        const list = long ? stitchBottom : stitchTop
        const end = long ? L + TAIL - 9 : L - 8
        for (let d = -1; d < end; d += 2.1) {
          const w = strapWidth(d, L) / 2
          const x = w - 1.55
          for (const s of [-1, 1]) list.push(matrix(long, d, s * x, surface(long, d, x / w) + 0.03))
        }
        // points d'arrêt en travers, près des cornes
        for (const s of [-1, 1]) {
          const M = matrix(long, 3.2, s * 7.1, surface(long, 3.2, 0.72) + 0.03)
          list.push(M.multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)))
        }
      }
    }
    const holes: THREE.Matrix4[] = []
    for (let i = 0; i < 6; i++) holes.push(matrix(true, L - 9 + i * 5.6, 0, surface(true, L - 9 + i * 5.6, 0) + 0.02))
    const hoop = (g: number, len: number) => {
      const w = strapWidth(g, L) + 1.5
      const h = strapThick(kind, g) * 2 + 2
      const outer = new RoundedBoxGeometry(w, len, h, 3, 0.75)
      const M = frameMatrix(path.loop(g), 0, 1, strapThick(kind, g) / 2, new THREE.Matrix4())
      return outer.applyMatrix4(M)
    }
    return {
      top: strapGeometry(path, kind, false),
      bottom: strapGeometry(path, kind, true),
      keepers: merge([hoop(L - 9.5, 4), hoop(L - 19, 4)]),
      stitch: new THREE.CapsuleGeometry(0.17, 1.15, 3, 6),
      hole: new THREE.CircleGeometry(0.75, 20),
      stitchTop,
      stitchBottom,
      holes,
    }
  }, [path, kind, L])

  const fill = (list: THREE.Matrix4[]) => (mesh: THREE.InstancedMesh | null) => {
    if (!mesh) return
    list.forEach((M, i) => mesh.setMatrixAt(i, M))
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
  }
  const bottom = useRef<THREE.Group>(null)
  useFrame(() => {
    if (bottom.current) bottom.current.position.y = -DROP * staggered(anim.explode, 25)
  })

  if (!m.strap) return null
  return (
    <group>
      <mesh geometry={geos.top} material={m.strap} castShadow />
      <mesh geometry={geos.keepers} material={m.strap} castShadow />
      {geos.stitchTop.length > 0 && (
        <instancedMesh key={`t${geos.stitchTop.length}`} ref={fill(geos.stitchTop)} args={[geos.stitch, m.stitch, geos.stitchTop.length]} frustumCulled={false} />
      )}
      <group ref={bottom}>
        <mesh geometry={geos.bottom} material={m.strap} castShadow />
        <instancedMesh ref={fill(geos.holes)} args={[geos.hole, m.dark, geos.holes.length]} frustumCulled={false} />
        {geos.stitchBottom.length > 0 && (
          <instancedMesh key={`b${geos.stitchBottom.length}`} ref={fill(geos.stitchBottom)} args={[geos.stitch, m.stitch, geos.stitchBottom.length]} frustumCulled={false} />
        )}
      </group>
    </group>
  )
}

export function Bracelet({ m, type, twoTone, screws, wrist }: { m: WatchMaterials; type: BraceletId; twoTone: boolean; screws: boolean; wrist: number }) {
  const path = getPath(wrist)
  if (BRACELETS[type].kind === 'strap') return <StrapBracelet m={m} type={type} path={path} />
  return <MetalBracelet m={m} type={type} twoTone={twoTone} screws={screws} path={path} />
}

/* ------------------------------ Fermoir / boucle ------------------------------ */

function foldingClasp(path: BraceletPath, layout: Layout, butterfly: boolean) {
  const L = path.length
  const w = 19.7 * (1 - layout.taper) + (butterfly ? 2 : 0.5)
  const satin: THREE.BufferGeometry[] = []
  const polish: THREE.BufferGeometry[] = []
  const add = (g: { top: THREE.BufferGeometry; side: THREE.BufferGeometry }, x: number, y: number, z: number, shiny = false) => {
    for (const part of [g.top, g.side]) {
      part.translate(x, y, 0)
      bend(part, path, L, z)
    }
    ;(shiny ? polish : satin).push(g.top)
    polish.push(g.side)
  }
  if (butterfly) {
    // boucle papillon : deux volets qui se rejoignent au centre
    for (const s of [-1, 1]) add(plate(w, CLASP_HALF - 0.1, 3.0, { r: 0.45, cx: 0.35, my: 10 }), 0, (s * CLASP_HALF) / 2, 0)
  } else {
    add(plate(w, CLASP_HALF * 2, 2.9, { r: 0.5, cx: 0.25, my: 18 }), 0, 0, 0.2)
    // levier de sécurité rabattu et sa languette
    add(plate(w * 0.62, 9.5, 1.1, { r: 0.4, cx: 0.15, my: 6 }), 0, CLASP_HALF - 5.2, 1.95, true)
    add(plate(w * 0.34, 1.6, 0.8, { r: 0.3 }), 0, CLASP_HALF - 10.6, 1.9, true)
  }
  // poussoirs latéraux et lames de déploiement côté poignet
  for (const s of [-1, 1]) add(plate(1.4, 4.2, 1.5, { r: 0.35 }), s * (w / 2 + 0.25), 0, 0, true)
  add(plate(w * 0.6, CLASP_HALF * 1.8, 0.8, { r: 0.25, my: 14 }), 0, 0, -1.9, true)
  return { satin: merge(satin), polish: merge(polish) }
}

/** Boucle ardillon : étrier arrondi, axe et ardillon posé dans le premier trou. */
function tangBuckle(path: BraceletPath, kind: StrapKind) {
  const L = path.length
  const w = strapWidth(L, L)
  const t = strapThick(kind, L)
  const rr = (W: number, H: number, r: number, target: THREE.Shape | THREE.Path) => {
    target.moveTo(-W / 2 + r, -H / 2)
    target.lineTo(W / 2 - r, -H / 2)
    target.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + r)
    target.lineTo(W / 2, H / 2 - r)
    target.quadraticCurveTo(W / 2, H / 2, W / 2 - r, H / 2)
    target.lineTo(-W / 2 + r, H / 2)
    target.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - r)
    target.lineTo(-W / 2, -H / 2 + r)
    target.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + r, -H / 2)
    return target
  }
  const frame = rr(w + 5, 11.5, 2.6, new THREE.Shape()) as THREE.Shape
  frame.holes.push(rr(w + 0.9, 7.2, 1, new THREE.Path()) as THREE.Path)
  const ring = new THREE.ExtrudeGeometry(frame, { depth: 1.3, bevelSize: 0.45, bevelThickness: 0.45, bevelSegments: 4, curveSegments: 8 }).translate(0, 0, -0.65)
  const tongue = new RoundedBoxGeometry(1.7, 9.6, 1.1, 3, 0.5).toNonIndexed().translate(0, 0.6, t * 0.75 + 0.75)
  const g0 = L + 3
  return { polish: merge([bend(ring.toNonIndexed(), path, g0, t * 0.9 + 0.5), bend(tongue, path, g0, t * 0.55)]), satin: null as THREE.BufferGeometry | null }
}

export function Clasp({ m, type, screws, wrist }: { m: WatchMaterials; type: BraceletId; screws: boolean; wrist: number }) {
  const path = getPath(wrist)
  const strap = BRACELETS[type].kind === 'strap'
  const geos = useDisposable(
    () => (strap ? tangBuckle(path, strapKind(type)) : foldingClasp(path, LAYOUTS[layoutFor(type, screws)], type === 'integrated')),
    [path, type, strap, screws],
  )
  return (
    <group>
      <mesh geometry={geos.polish} material={m.metal} castShadow />
      {geos.satin && <mesh geometry={geos.satin} material={m.metalBrushed} castShadow />}
    </group>
  )
}
