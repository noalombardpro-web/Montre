import { lazy, Suspense, useEffect, useState } from 'react'
import { hasStage, useAtelier, type Page } from './store/useAtelier'
import { useHashRouter } from './lib/router'
import { hasWebGL2 } from './lib/webgl'
import { CLEAN, THUMB_MODE } from './lib/env'
import { Loader } from './components/ui/Loader'
import { WebGLFallback } from './components/ui/WebGLFallback'
import { Landing } from './pages/Landing'
import { Atelier } from './pages/Atelier'
import { TickSound } from './components/ui/TickSound'

// Le moteur 3D (three + R3F + postprocessing) est chargé à part : la page s'affiche immédiatement.
// Les polices des cadrans doivent être prêtes avant de dessiner les textures.
const Experience = lazy(async () => {
  await Promise.all(['600 40px "Bodoni Moda Variable"', '600 40px "Instrument Sans Variable"', '600 40px "EB Garamond Variable"', 'italic 600 40px "EB Garamond Variable"', '700 40px "UnifrakturCook"'].map((f) => document.fonts.load(f).catch(() => null)))
  return import('./scenes/Experience')
})
const Collection = lazy(() => import('./pages/Collection').then((m) => ({ default: m.Collection })))
const Houses = lazy(() => import('./pages/Houses').then((m) => ({ default: m.Houses })))
const House = lazy(() => import('./pages/House').then((m) => ({ default: m.House })))
const Watch = lazy(() => import('./pages/Watch').then((m) => ({ default: m.Watch })))
const LevaRoot = import.meta.env.DEV ? lazy(() => import('./debug/LevaRoot')) : null

/**
 * Façade : sur la landing, le moteur 3D n'est chargé qu'à la première interaction
 * (ou après quelques secondes d'inactivité) ; un poster haute définition le remplace d'ici là.
 * Dans l'atelier, il est chargé immédiatement.
 */
function use3DTrigger(page: Page) {
  const [go, setGo] = useState(page === 'atelier' || page === 'watch' || CLEAN)
  useEffect(() => {
    if (go) return
    if (page === 'atelier' || page === 'watch') {
      setGo(true)
      return
    }
    const fire = () => setGo(true)
    const events = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll'] as const
    events.forEach((e) => window.addEventListener(e, fire, { once: true, passive: true }))
    // sans interaction : chargement différé (plus long sur mobile, réseau souvent plus lent)
    const coarse = matchMedia('(pointer: coarse)').matches
    const timer = window.setTimeout(fire, coarse ? 7000 : 3500)
    return () => {
      events.forEach((e) => window.removeEventListener(e, fire))
      clearTimeout(timer)
    }
  }, [go, page])
  return go
}

export default function App() {
  useEffect(() => {
    if (THUMB_MODE) document.documentElement.classList.add('thumb-mode')
  }, [])
  useHashRouter()
  const page = useAtelier((s) => s.page)
  const lang = useAtelier((s) => s.lang)
  const [webgl] = useState(hasWebGL2)
  const load3D = use3DTrigger(page)

  useEffect(() => {
    document.body.classList.toggle('is-atelier', page === 'atelier')
    document.body.classList.toggle('no-stage', !hasStage(page))
  }, [page])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <>
      {!CLEAN && (
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] glass px-4 py-2 text-sm">
          {lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}
        </a>
      )}
      {webgl ? (
        load3D && hasStage(page) && (
          <Suspense fallback={null}>
            <Experience />
          </Suspense>
        )
      ) : (
        <WebGLFallback />
      )}
      {!CLEAN && (
        <main id="main" className="relative z-10">
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            {page === 'landing' && <Landing poster={webgl} />}
            {page === 'atelier' && <Atelier />}
            {page === 'collection' && <Collection />}
            {page === 'watch' && <Watch />}
            {page === 'houses' && <Houses />}
            {page === 'house' && <House />}
          </Suspense>
        </main>
      )}
      {webgl && !CLEAN && page === 'atelier' && <Loader />}
      <TickSound />
      {LevaRoot && (
        <Suspense fallback={null}>
          <LevaRoot />
        </Suspense>
      )}
    </>
  )
}
