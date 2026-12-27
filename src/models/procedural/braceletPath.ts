import * as THREE from 'three'

/* ================================================================================
 * Trajet du bracelet autour du poignet (plan YZ, en mm).
 *
 * Une abscisse unique `g` parcourt toute la boucle : 0 à la corne de 12 h, L au
 * fermoir, 2L à la corne de 6 h. Les valeurs négatives (et > 2L) remontent entre les
 * cornes jusqu'au boîtier : l'embout y rejoint le bracelet sans cassure de pente.
 * ================================================================================ */

const N = 2.12
/** Sortie de cornes : point de départ des maillons. */
const START_Y = 25.3
const START_Z = -1.3
/** Longueur du raccord entre le boîtier et la sortie de cornes. */
export const NECK = 5.3
/** Aisance : un bracelet se porte avec un doigt de jeu, jamais serré. */
const EASE = 16
const X = new THREE.Vector3(1, 0, 0)

export interface Frame {
  pos: THREE.Vector3
  /** Tangente, dans le sens des g croissants. */
  t: THREE.Vector3
  /** Normale vers l'extérieur du poignet. */
  n: THREE.Vector3
}

export interface BraceletPath {
  /** Demi-longueur : de la corne au centre du fermoir. */
  length: number
  /** Demi-largeur de la boucle (axe Y). */
  a: number
  /** Point le plus bas de la boucle (axe Z). */
  zMin: number
  loop: (g: number) => Frame
}

function build(scale: number): BraceletPath {
  const A = 32 * scale
  const B = 24.5 * scale
  const at = (phi: number) => {
    const s = Math.sin(phi)
    const c = Math.cos(phi)
    return { y: A * Math.pow(Math.abs(s), 2 / N), z: B * Math.sign(c) * Math.pow(Math.abs(c), 2 / N) }
  }
  let lo = 0
  let hi = Math.PI / 2
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (at(mid).y < START_Y) lo = mid
    else hi = mid
  }
  const zc = START_Z - at(lo).z
  const M = 1400
  const ys = new Float64Array(M + 1)
  const zs = new Float64Array(M + 1)
  const ss = new Float64Array(M + 1)
  for (let i = 0; i <= M; i++) {
    const p = at(lo + ((Math.PI - lo) * i) / M)
    ys[i] = p.y
    zs[i] = p.z + zc
    if (i) ss[i] = ss[i - 1] + Math.hypot(ys[i] - ys[i - 1], zs[i] - zs[i - 1])
  }
  const L = ss[M]
  const slope = Math.abs((zs[4] - zs[0]) / (ys[4] - ys[0]))

  const half = (d: number): Frame => {
    let y: number, z: number, ty: number, tz: number
    if (d < 0) {
      const q = Math.max(d, -NECK) + NECK
      y = START_Y + d
      z = START_Z + (slope / (2 * NECK)) * (NECK * NECK - q * q)
      ty = 1
      tz = (-slope * q) / NECK
    } else {
      let l = 0
      let h = M
      while (h - l > 1) {
        const mid = (l + h) >> 1
        if (ss[mid] < d) l = mid
        else h = mid
      }
      const k = Math.min(1, (d - ss[l]) / Math.max(ss[h] - ss[l], 1e-9))
      y = ys[l] + (ys[h] - ys[l]) * k
      z = zs[l] + (zs[h] - zs[l]) * k
      // tangente lissée sur quelques échantillons
      const i0 = Math.max(0, l - 6)
      const i1 = Math.min(M, h + 6)
      ty = ys[i1] - ys[i0]
      tz = zs[i1] - zs[i0]
      if (d > L - 1e-6) {
        ty = -1
        tz = 0
      }
    }
    const t = new THREE.Vector3(0, ty, tz).normalize()
    return { pos: new THREE.Vector3(0, y, z), t, n: new THREE.Vector3(0, -t.z, t.y) }
  }

  const loop = (g: number): Frame => {
    if (g <= L) return half(g)
    const f = half(2 * L - g)
    f.pos.y *= -1
    f.t.set(0, f.t.y, -f.t.z)
    f.n.set(0, -f.n.y, f.n.z)
    return f
  }
  return { length: L, a: A, zMin: zc - B, loop }
}

const cache = new Map<number, BraceletPath>()

export function getPath(wrist: number): BraceletPath {
  const key = Math.round(wrist)
  const hit = cache.get(key)
  if (hit) return hit
  // ligne médiane = poignet + aisance + π × épaisseur, moins la tête de montre
  const target = (key + EASE + Math.PI * 3.2 - 2 * START_Y) / 2
  let lo = 0.84
  let hi = 2.2
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2
    if (build(mid).length < target) lo = mid
    else hi = mid
  }
  const p = build((lo + hi) / 2)
  cache.set(key, p)
  return p
}

/** Point le plus bas du bracelet posé debout (ombres de contact). */
export const braceletBottom = (wrist: number) => -getPath(wrist).a - 3.5

/** Matrice d'instance d'un maillon : X = largeur, Y = longueur, Z = extérieur. */
export function frameMatrix(f: Frame, x: number, scaleX: number, lift: number, out: THREE.Matrix4) {
  out.makeBasis(X, f.t, f.n)
  out.scale(new THREE.Vector3(scaleX, 1, 1))
  out.setPosition(f.pos.x + x, f.pos.y + f.n.y * lift, f.pos.z + f.n.z * lift)
  return out
}

/** Cintre une géométrie plate (X = largeur, Y = abscisse relative à g0, Z = hauteur) le long du trajet. */
export function bend(geo: THREE.BufferGeometry, path: BraceletPath, g0: number, lift = 0) {
  const p = geo.attributes.position
  const n = geo.attributes.normal
  for (let i = 0; i < p.count; i++) {
    const f = path.loop(g0 + p.getY(i))
    const z = p.getZ(i) + lift
    p.setXYZ(i, p.getX(i), f.pos.y + f.n.y * z, f.pos.z + f.n.z * z)
    const ny = n.getY(i)
    const nz = n.getZ(i)
    n.setXYZ(i, n.getX(i), f.t.y * ny + f.n.y * nz, f.t.z * ny + f.n.z * nz)
  }
  p.needsUpdate = n.needsUpdate = true
  geo.computeBoundingSphere()
  return geo
}
