/**
 * Données géographiques du globe (public domain, Natural Earth via world-atlas).
 * Sortie : src/data/geo.json — semis de points terrestres, frontières d'Europe et
 * contours précis des pays horlogers. Usage : node scripts/make-geo.mjs
 */
import fs from 'node:fs'
import { feature } from 'topojson-client'

const load = (n) => {
  const t = JSON.parse(fs.readFileSync(`node_modules/world-atlas/${n}.json`, 'utf8'))
  return feature(t, t.objects.countries).features
}
const polys = (f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates)
const inRing = (x, y, r) => {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++)
    if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c
  return c
}

const low = load('countries-110m')
const rings = low.filter((f) => f.properties.name !== 'Antarctica').flatMap((f) => polys(f)).map((p) => {
  const xs = p[0].map((q) => q[0])
  const ys = p[0].map((q) => q[1])
  return { p, b: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] }
})
const dots = []
const N = 26000
for (let i = 0; i < N; i++) {
  const lat = (Math.asin(1 - (2 * (i + 0.5)) / N) * 180) / Math.PI
  const lon = ((((i * 137.50776405) % 360) + 540) % 360) - 180
  if (rings.some(({ p, b }) => lon >= b[0] && lon <= b[2] && lat >= b[1] && lat <= b[3] && inRing(lon, lat, p[0]))) dots.push(Math.round(lon * 10), Math.round(lat * 10))
}

const simplify = (r, step) => {
  const out = [r[0]]
  for (const q of r) {
    const l = out[out.length - 1]
    if (Math.hypot(q[0] - l[0], q[1] - l[1]) >= step) out.push(q)
  }
  return out
}
const flat = (r, k) => r.flatMap((q) => [Math.round(q[0] * k) / k, Math.round(q[1] * k) / k])

const borders = load('countries-50m')
  .flatMap((f) => polys(f).map((p) => p[0]))
  .filter((r) => r.some(([x, y]) => x > -11 && x < 32 && y > 35 && y < 61))
  .map((r) => simplify(r, 0.12))
  .filter((r) => r.length > 8)
  .map((r) => flat(r, 20))

const WANT = { CH: ['756', [5, 45, 11, 48.5], 0.01], FR: ['250', [-6, 41, 10, 52], 0.05], DE: ['276', [5, 47, 16, 56], 0.05], JP: ['392', [128, 30, 146, 46], 0.06] }
const hi = load('countries-10m')
const focus = {}
for (const [k, [id, b, step]] of Object.entries(WANT)) {
  const f = hi.find((q) => String(q.id) === id)
  focus[k] = polys(f)
    .map((p) => p[0])
    .filter((r) => r.every(([x, y]) => x > b[0] && x < b[2] && y > b[1] && y < b[3]))
    .map((r) => simplify(r, step))
    .filter((r) => r.length > 14)
    .map((r) => flat(r, 100))
}
fs.writeFileSync('src/data/geo.json', JSON.stringify({ dots, borders, focus }))
console.log(dots.length / 2, 'points,', borders.length, 'tracés,', Object.entries(focus).map(([k, v]) => `${k}:${v.length}/${v.flat().length / 2}`).join(' '), fs.statSync('src/data/geo.json').size)
