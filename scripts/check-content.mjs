/** Contrôle du contenu : chaque montre a son histoire, chronologies triées, fourchettes cohérentes. */
import { build } from 'vite'
import { pathToFileURL } from 'node:url'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'content-'))
const entry = path.join(out, 'entry.ts')
const src = path.resolve('src/data')
fs.writeFileSync(entry, `export * from '${src}/watches'\nexport * from '${src}/stories'\nexport * from '${src}/houses'\nexport * from '${src}/craft'\n`)
await build({ configFile: false, logLevel: 'error', build: { ssr: entry, outDir: path.join(out, 'dist'), rollupOptions: { output: { entryFileNames: 'e.mjs' } } } })
const d = await import(pathToFileURL(path.join(out, 'dist/e.mjs')))
const bad = []
const sorted = (t) => t.every((x, i) => !i || x[0] > t[i - 1][0])
for (const w of d.WATCHES) {
  const s = d.STORIES[w.id]
  if (!s) { bad.push(`${w.id} : histoire absente`); continue }
  if (!sorted(s.timeline)) bad.push(`${w.id} : chronologie non triée`)
  if (s.price.lo >= s.price.hi) bad.push(`${w.id} : prix`)
  if (s.born > w.year) bad.push(`${w.id} : née après sa référence`)
  if (!fs.existsSync(`public/thumbs/${w.id}.webp`)) bad.push(`${w.id} : vignette`)
}
for (const id of Object.keys(d.STORIES)) if (!d.WATCH_BY_ID[id]) bad.push(`${id} : histoire orpheline`)
for (const id of Object.keys(d.BRANDS)) if (!d.HOUSES[id] || !sorted(d.HOUSES[id].timeline)) bad.push(`${id} : maison`)
for (const e of d.ERAS) if (e.watch && !d.WATCH_BY_ID[e.watch]) bad.push(`date ${e.year} : montre inconnue`)
fs.rmSync(out, { recursive: true })
console.log(bad.length ? bad.join('\n') : `Contenu valide : ${d.WATCHES.length} montres, ${Object.keys(d.HOUSES).length} maisons.`)
process.exit(bad.length ? 1 : 0)
