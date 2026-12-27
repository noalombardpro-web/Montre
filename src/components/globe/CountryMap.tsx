import geo from '../../data/geo.json'
import { CITIES, cityName, type CountryId } from '../../data/houses'
import type { Lang } from '../../data/parts'

/** Décalage des étiquettes (dx, dy, ancrage) pour les villes trop proches les unes des autres. */
const OFFSET: Record<string, [number, number, 'start' | 'end']> = {
  'Le Brassus': [-14, 14, 'end'],
  'Le Sentier': [-14, -10, 'end'],
  Genève: [-12, 22, 'end'],
  Schaffhouse: [16, -12, 'start'],
  'Le Locle': [-14, -14, 'end'],
  'La Chaux-de-Fonds': [-10, -40, 'end'],
  Bienne: [16, 22, 'start'],
  Granges: [16, -12, 'start'],
}

/** Carte vectorielle d'un pays, avec ses villes horlogères. */
export default function CountryMap({ country, city, lang }: { country: CountryId; city?: string; lang: Lang }) {
  const rings = geo.focus[country]
  const xs = rings.flatMap((r) => r.filter((_, i) => i % 2 === 0))
  const ys = rings.flatMap((r) => r.filter((_, i) => i % 2 === 1))
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const kx = Math.cos((((y0 + y1) / 2) * Math.PI) / 180)
  const s = 560 / Math.max((x1 - x0) * kx, (y1 - y0) * 1.1)
  const px = (lon: number) => (lon - x0) * kx * s
  const py = (lat: number) => (y1 - lat) * s
  const w = px(x1)
  const h = py(y0)
  const cities = CITIES.filter((c) => c.country === country)
  return (
    <svg viewBox={`-130 -50 ${w + 230} ${h + 90}`} className="h-auto w-full" role="img" aria-label={cities.map((c) => cityName(c.houses[0], lang)).join(', ')}>
      {rings.map((r, i) => {
        let d = ''
        for (let k = 0; k < r.length; k += 2) d += `${k ? 'L' : 'M'}${px(r[k]).toFixed(1)} ${py(r[k + 1]).toFixed(1)}`
        return <path key={i} d={`${d}Z`} fill="var(--color-panel)" stroke="var(--color-fg)" strokeWidth={1.4} strokeLinejoin="round" />
      })}
      {cities.map((c) => {
        const [dx, dy, anchor] = OFFSET[c.key] ?? [14, 6, 'start']
        const x = px(c.coords[1])
        const y = py(c.coords[0])
        const on = c.key === city
        return (
          <g key={c.key} fill={on ? 'var(--color-accent)' : 'var(--color-muted)'}>
            <circle cx={x} cy={y} r={on ? 8 : 4.5} />
            <line x1={x} y1={y} x2={x + dx * 0.8} y2={y + dy - 5} stroke="currentColor" strokeWidth={0.8} opacity={0.4} />
            <text x={x + dx} y={y + dy} textAnchor={anchor} fontSize={on ? 23 : 18} fontWeight={on ? 600 : 400}>
              {cityName(c.houses[0], lang)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
