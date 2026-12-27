import { lazy, Suspense, useEffect } from 'react'
import { BRANDS, WATCHES } from '../data/watches'
import { COUNTRIES, HOUSES, HOUSE_IDS, cityName } from '../data/houses'
import { useAtelier } from '../store/useAtelier'
import { IconArrow } from '../components/ui/Icons'
import { Portrait, Section, SiteFooter, SiteHeader, Timeline, WatchPlate, tr } from '../components/site/Site'

const Globe = lazy(() => import('../components/globe/Globe'))
const CountryMap = lazy(() => import('../components/globe/CountryMap'))

/** Une maison : qui l'a fondée, où, et ce qu'elle a changé. */
export function House() {
  const lang = useAtelier((s) => s.lang)
  const id = useAtelier((s) => s.houseId)
  const t = tr(lang)
  const b = BRANDS[id]
  const h = HOUSES[id]
  const c = COUNTRIES[h.country]
  const next = HOUSE_IDS[(HOUSE_IDS.indexOf(id) + 1) % HOUSE_IDS.length]
  useEffect(() => {
    document.title = `${b.name} — Watch Atelier`
  }, [b.name])

  return (
    <div key={id}>
      <SiteHeader />
      <Section className="!pt-32 md:!pt-40">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20">
          <div className="flex flex-col justify-between gap-12">
            <div>
              <h1 className="display text-[clamp(3rem,8vw,7.5rem)]">{b.name}</h1>
              <p className="display mt-8 max-w-[24ch] text-[clamp(1.5rem,2.6vw,2.4rem)] !leading-[1.15] text-accent">{h.line[lang]}</p>
            </div>
            <div>
              <p className="text-lg">
                {t('Depuis', 'Since')} {b.founded}, {cityName(id, lang)}, {c.name[lang]}
              </p>
              <p className="lead mt-5">{h.story[lang]}</p>
            </div>
          </div>
          <div>
            <Portrait id={id} credit />
            <h2 className="display mt-6 text-3xl">{h.founder.name}</h2>
            <p className="mt-1 text-muted">
              {h.founder.role[lang]}, {h.founder.life}
            </p>
            <p className="mt-4 leading-relaxed">{h.founder.bio[lang]}</p>
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <h2 className="display mb-12 text-4xl md:text-5xl">{t('Les dates', 'Key dates')}</h2>
        <Timeline items={h.timeline} lang={lang} />
      </Section>

      <section className="bench relative grid overflow-hidden lg:min-h-[88svh] lg:grid-cols-2">
        <div className="relative h-[92vw] max-h-[70svh] lg:h-auto lg:max-h-none">
          <Suspense fallback={null}>
            <Globe country={h.country} city={b.city} label={() => cityName(id, lang)} ariaLabel={`${cityName(id, lang)}, ${c.name[lang]}`} />
          </Suspense>
        </div>
        <div className="z-10 self-center px-[var(--gutter)] py-16">
          <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)]">{cityName(id, lang)}</h2>
          <p className="lead mt-6">{h.place[lang]}</p>
          <h3 className="mt-10 text-lg font-semibold">{c.name[lang]}</h3>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-fg/80">{c.text[lang]}</p>
          <div className="mt-8 max-w-md">
            <Suspense fallback={null}>
              <CountryMap country={h.country} city={b.city} lang={lang} />
            </Suspense>
          </div>
        </div>
      </section>

      <Section>
        <h2 className="display mb-12 text-4xl md:text-5xl">{t('Ses montres', 'Its watches')}</h2>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {WATCHES.filter((w) => w.brand === id).map((w) => (
            <li key={w.id}>
              <WatchPlate w={w} lang={lang} />
            </li>
          ))}
        </ul>
        <a href={`#/maison/${next}`} className="btn-lux btn-line mt-16">
          {t('Maison suivante :', 'Next house:')} {BRANDS[next].name} <IconArrow width={16} height={16} />
        </a>
      </Section>
      <SiteFooter />
    </div>
  )
}
