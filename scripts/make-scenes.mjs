/**
 * Visuels de la section « fabrication » (public/making/*.webp), rendus par le moteur 3D du projet.
 * Usage : npm run dev (autre terminal), puis node scripts/make-scenes.mjs [url]
 */
import { chromium } from 'playwright'
import sharp from 'sharp'
import fs from 'node:fs'

const base = process.argv[2] ?? 'http://localhost:5173'
const SCENES = [
  { name: 'exploded', id: 'omega-aqua-terra', mode: 'exploded', pos: [165, 62, 148], target: [0, 0, -8] },
  { name: 'movement', id: 'rolex-explorer', mode: 'movement', pos: [-16, 10, -74], target: [0, 0, -2] },
  { name: 'bracelet', id: 'rolex-datejust-41', mode: 'normal', pos: [52, 74, 66], target: [2, 22, -6] },
]
fs.mkdirSync('public/making', { recursive: true })
const browser = await chromium.launch({
  executablePath: fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
for (const s of SCENES) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } })
  await page.goto(`${base}/?poster&q=high#/atelier/${s.id}`, { waitUntil: 'load' })
  await page.waitForFunction(() => window.__atelier?.store?.getState().sceneReady, null, { timeout: 300000 })
  await page.addStyleTag({ content: '.hotspot{display:none!important}' })
  await page.evaluate((m) => {
    const st = window.__atelier.store.getState()
    st.set({ autoRotate: false, hotspots: false })
    st.setMode(m)
  }, s.mode)
  await page.waitForTimeout(Number(process.env.SETTLE ?? 25000))
  await page.evaluate(([p, t]) => window.__atelier.setView(p, t), [s.pos, s.target])
  await page.waitForTimeout(4000)
  const png = await page.screenshot({ timeout: 300000 })
  await sharp(png).webp({ quality: 84, effort: 6 }).toFile(`public/making/${s.name}.webp`)
  console.log('✓', s.name)
  await page.close()
}
await browser.close()
