import { lazy, Suspense, useEffect, useRef } from 'react'
import { BRANDS, WATCHES, WATCH_BY_ID, complications, specList } from '../data/watches'
import { HOUSES, cityName, COUNTRIES } from '../data/houses'
import { STORIES } from '../data/stories'
import { anim, useAtelier } from '../store/useAtelier'
import { LANDING_KEYS } from '../scenes/landingKeyframes'
import { useCovered } from '../lib/useCovered'
import { IconArrow } from '../components/ui/Icons'
import { WatchImage } from '../components/ui/WatchThumb'
import { Portrait, Section, SiteFooter, SiteHeader, Timeline, WatchPlate, priceKind, priceText, tr } from '../components/site/Site'

const CountryMap = lazy(() => import('../components/globe/CountryMap'))

/** L'histoire complète d'une montre, avec le modèle 3D en direct derrière le texte. */
export function Watch() {
  const lang = useAtelier((s) => s.lang)
  const id = useAtelier((s) => s.watchId)
  const ready = useAtelier((s) => s.sceneReady)
  const t = tr(lang)
  const root = useRef<HTMLDivElement>(null)
  const design = useRef<HTMLElement>(null)
  const w = WATCH_BY_ID[id]
  const s = STORIES[id]
  const b = BRANDS[w.brand]
  const h = HOUSES[w.brand]
  const i = WATCHES.indexOf(w)
  const next = WATCHES[(i + 1) % WATCHES.length]
  const family = WATCHES.filter((x) => x.brand === w.brand && x.id !== id).slice(0, 4)
  useCovered(root)

  useEffect(() => {
    document.title = `${b.name} ${w.name} — Watch Atelier`
  }, [b.name, w.name])

  // Montre entière en ouverture, éclatée derrière le chapitre « dessin »
  useEffect(() => {
    const on = () => {
      const top = design.current?.getBoundingClientRect().top ?? Infinity
      anim.scroll = top < innerHeight ? LANDING_KEYS[2].at : LANDING_KEYS[0].at
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [id])

  return (
    <div ref={root} className="relative">
      <SiteHeader />
      {!ready && (
        <WatchImage def={w} size={720} className="pointer-events-none fixed left-1/2 top-[8svh] w-[80vw] -translate-x-1/2 md:left-auto md:right-[7vw] md:top-1/2 md:w-[44vw] md:-translate-y-1/2 md:translate-x-0" />
      )}

      <section data-stage className="flex min-h-[100svh] items-end px-[var(--gutter)] pb-[7svh] pt-24 md:items-center md:pb-0">
        <div className="hero-intro glass-soft max-w-[38rem]">
          <a href={`#/maison/${w.brand}`} className="link">
            {b.name}
          </a>
          <h1 className="display mt-4 text-[clamp(2.7rem,6.4vw,6.2rem)]">{w.name}</h1>
          <p className="lead mt-5 text-fg/85">{w.tagline[lang]}</p>
          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-muted">{t('Née en', 'Born in')}</dt>
            <dd>{s.born}</dd>
            <dt className="text-muted">{t('Créée par', 'Created by')}</dt>
            <dd>{s.designer.name}</dd>
            <dt className="text-muted">{t('Prix', 'Price')}</dt>
            <dd className="tabular-nums">
              {priceText(s.price, lang)} <span className="block text-sm text-muted">{priceKind(s.price, lang)}</span>
            </dd>
          </dl>
          <a href={`#/atelier/${id}`} className="btn-lux mt-8">
            {t('Ouvrir en 3D', 'Open in 3D')} <IconArrow width={16} height={16} />
          </a>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p className="display text-[clamp(6rem,19vw,17rem)] !leading-[0.8] tabular-nums text-accent">{s.born}</p>
          <div className="self-end">
            <h2 className="display text-4xl md:text-5xl">{t("L’idée", 'The idea')}</h2>
            <p className="lead mt-6">{s.origin[lang]}</p>
          </div>
        </div>
      </Section>

      <section ref={design} data-stage className="flex min-h-[130svh] items-end px-[var(--gutter)] pb-[10svh] md:items-center md:pb-0">
        <div className="glass-soft max-w-[30rem]">
          <h2 className="display text-4xl md:text-6xl">{t('Le dessin', 'The design')}</h2>
          <p className="mt-5 text-lg font-semibold">{s.designer.name}</p>
          <p className="text-muted">{s.designer.role[lang]}</p>
          <p className="lead mt-5 text-fg/90">{s.design[lang]}</p>
          <a href={`#/atelier/${id}`} className="link mt-6 inline-block">
            {t('Voir chaque pièce et son rôle', 'See every part and what it does')}
          </a>
        </div>
      </section>

      <Section>
        <h2 className="display mb-12 text-4xl md:text-5xl">{t('Son histoire', 'Its history')}</h2>
        <Timeline items={s.timeline} lang={lang} />
        <blockquote className="display mt-24 max-w-[30ch] text-[clamp(1.7rem,3.4vw,3.1rem)] !leading-[1.18]">{s.fact[lang]}</blockquote>
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display text-4xl md:text-5xl">{t('Les versions', 'The versions')}</h2>
            <ul className="mt-8">
              {s.variants.map((v) => (
                <li key={v.name} className="grid grid-cols-[minmax(0,11rem)_1fr] gap-4 border-t border-line py-4">
                  <span className="font-semibold">{v.name}</span>
                  <span>{v.note[lang]}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-lg font-semibold">{t('Prix', 'Price')}</h3>
            <p className="display mt-2 text-3xl tabular-nums md:text-4xl">{priceText(s.price, lang)}</p>
            <p className="mt-2 max-w-[48ch] text-muted">
              {s.price.kind === 'retail'
                ? t('Ordre de grandeur en boutique pour la version présentée, fin 2026. Les métaux précieux coûtent bien plus cher.', 'Rough boutique price for the version shown, late 2026. Precious metals cost far more.')
                : t("La production est arrêtée : c’est un ordre de grandeur du marché de l’occasion, fin 2026.", 'Production has ended: this is a rough pre-owned market figure, late 2026.')}
            </p>
          </div>
          <div>
            <h2 className="display text-4xl md:text-5xl">{t('La fiche', 'The specs')}</h2>
            <dl className="mt-8">
              {[...specList(w, lang), { label: t('Fonctions', 'Functions'), value: complications(w, lang).join(', ') }].map((x) => (
                <div key={x.label} className="grid grid-cols-[minmax(0,11rem)_1fr] gap-4 border-t border-line py-3">
                  <dt className="text-muted">{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="bench">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,17rem)_1fr_1fr] lg:gap-16">
          <Portrait id={w.brand} credit className="max-w-[17rem]" />
          <div>
            <h2 className="display text-4xl md:text-5xl">{b.name}</h2>
            <p className="mt-3 text-muted">
              {h.founder.name}, {b.founded}
            </p>
            <p className="mt-5 leading-relaxed text-fg/85">{h.founder.bio[lang]}</p>
            <a href={`#/maison/${w.brand}`} className="btn-lux btn-line mt-7">
              {t("L’histoire de la maison", 'The house’s story')} <IconArrow width={16} height={16} />
            </a>
          </div>
          <div>
            <Suspense fallback={null}>
              <CountryMap country={h.country} city={b.city} lang={lang} />
            </Suspense>
            <p className="mt-2 text-center text-muted">
              {cityName(w.brand, lang)}, {COUNTRIES[h.country].name[lang]}
            </p>
          </div>
        </div>
      </Section>

      <Section>
        {family.length > 0 && (
          <>
            <h2 className="display mb-10 text-4xl md:text-5xl">{t('Dans la même maison', 'From the same house')}</h2>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
              {family.map((x) => (
                <li key={x.id}>
                  <WatchPlate w={x} lang={lang} />
                </li>
              ))}
            </ul>
          </>
        )}
        <div className={`flex flex-wrap gap-3 ${family.length ? 'mt-16' : ''}`}>
          <a href={`#/montre/${next.id}`} className="btn-lux">
            {t('Montre suivante :', 'Next watch:')} {next.name} <IconArrow width={16} height={16} />
          </a>
          <a href="#/collection" className="btn-lux btn-line">
            {t('Toutes les montres', 'All watches')}
          </a>
        </div>
      </Section>
      <SiteFooter />
    </div>
  )
}
