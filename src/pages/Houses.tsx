import { lazy, Suspense, useEffect, useState } from 'react'
import { BRANDS } from '../data/watches'
import { CITIES, COUNTRIES, HOUSES, HOUSE_IDS, cityName, type City, type CountryId } from '../data/houses'
import { useAtelier } from '../store/useAtelier'
import { Portrait, Section, SiteFooter, SiteHeader, tr } from '../components/site/Site'

const Globe = lazy(() => import('../components/globe/Globe'))
const CountryMap = lazy(() => import('../components/globe/CountryMap'))
const COUNTRY_IDS = Object.keys(COUNTRIES) as CountryId[]

/** Les maisons, placées sur le globe. */
export function Houses() {
  const lang = useAtelier((s) => s.lang)
  const t = tr(lang)
  const [city, setCity] = useState<City | null>(null)
  const [country, setCountry] = useState<CountryId | null>(null)
  const pick = (c: City | null, k: CountryId | null) => {
    setCity(c)
    setCountry(k)
  }
  useEffect(() => {
    document.title = t('Les maisons — Watch Atelier', 'The houses — Watch Atelier')
  }, [t])

  return (
    <div>
      <SiteHeader />
      <section className="bench relative grid overflow-hidden pt-[60px] lg:h-[100svh] lg:min-h-[720px] lg:grid-cols-[minmax(0,34rem)_1fr]">
        <div className="z-10 flex flex-col px-[var(--gutter)] py-10 lg:overflow-y-auto">
          <h1 className="display text-[clamp(2.6rem,4.4vw,3.8rem)]">{lang === 'fr' ? (
              <>
                D’où <span className="whitespace-nowrap">viennent-elles ?</span>
              </>
            ) : (
              'Where do they come from?'
            )}</h1>
          <p className="lead mt-5 text-fg/80">{t('Choisissez une ville, ou touchez un point sur le globe.', 'Pick a town, or touch a point on the globe.')}</p>
          <div className="mt-8 space-y-6">
            {COUNTRY_IDS.map((k) => (
              <div key={k}>
                <button type="button" className="text-left text-lg font-semibold hover:text-accent" aria-pressed={country === k && !city} onClick={() => pick(null, k)}>
                  {COUNTRIES[k].name[lang]}
                </button>
                <ul className="mt-1">
                  {CITIES.filter((c) => c.country === k).map((c) => (
                    <li key={c.key} className="grid grid-cols-[10.5rem_1fr] items-start border-t border-line max-sm:grid-cols-[8.5rem_1fr]">
                      <button
                        type="button"
                        aria-pressed={city?.key === c.key}
                        onClick={() => pick(c, k)}
                        className={`min-h-[44px] text-left ${city?.key === c.key ? 'text-accent' : 'text-muted hover:text-fg'}`}
                      >
                        {cityName(c.houses[0], lang)}
                      </button>
                      <span className="flex flex-wrap gap-x-5">
                        {c.houses.map((h) => (
                          <a key={h} href={`#/maison/${h}`} className="flex min-h-[44px] items-center hover:text-accent hover:underline">
                            {BRANDS[h].name}
                          </a>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[100vw] max-h-[80svh] max-lg:order-first lg:h-auto lg:max-h-none">
          <Suspense fallback={null}>
            <Globe
              country={country}
              city={city?.key}
              onCity={(c) => pick(c, c.country)}
              label={(c) => `${cityName(c.houses[0], lang)} : ${c.houses.map((h) => BRANDS[h].name).join(', ')}`}
              ariaLabel={t('Globe terrestre et villes horlogères', 'Globe with watchmaking towns')}
            />
          </Suspense>
        </div>
      </section>

      {COUNTRY_IDS.map((k) => (
        <Section key={k} className="border-b border-line">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="display text-[clamp(2.6rem,6vw,5.5rem)]">{COUNTRIES[k].name[lang]}</h2>
              <p className="mt-3 text-lg text-accent">{COUNTRIES[k].region[lang]}</p>
              <p className="lead mt-6">{COUNTRIES[k].text[lang]}</p>
            </div>
            <Suspense fallback={<div className="aspect-[4/3]" />}>
              <CountryMap country={k} city={city?.key} lang={lang} />
            </Suspense>
          </div>
          <dl className="mt-14 grid gap-8 sm:grid-cols-3">
            {COUNTRIES[k].facts.map((f) => (
              <div key={f.v} className="flex flex-col-reverse justify-end border-t border-fg pt-5">
                <dt className="mt-2 max-w-[28ch] leading-snug">{f.l[lang]}</dt>
                <dd className="display text-5xl tabular-nums">{f.v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
            {HOUSE_IDS.filter((h) => HOUSES[h].country === k).map((h) => (
              <li key={h}>
                <a href={`#/maison/${h}`} className="group block">
                  <Portrait id={h} />
                  <span className="display mt-4 block text-2xl group-hover:text-accent">{BRANDS[h].name}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {HOUSES[h].founder.name}, {BRANDS[h].founded}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <SiteFooter />
    </div>
  )
}
