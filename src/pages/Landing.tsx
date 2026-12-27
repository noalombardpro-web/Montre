import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BRANDS, WATCHES, WATCH_BY_ID, type BrandId } from '../data/watches'
import { ERAS, MAKING } from '../data/craft'
import { CITIES, COUNTRIES, HOUSES, cityName, type CountryId } from '../data/houses'
import { anim, useAtelier } from '../store/useAtelier'
import { setLandingAnchors } from '../scenes/landingKeyframes'
import { useCovered } from '../lib/useCovered'
import { IconArrow } from '../components/ui/Icons'
import { HeroPoster } from '../components/ui/HeroPoster'
import { WatchImage } from '../components/ui/WatchThumb'
import { Portrait, Section, SiteFooter, SiteHeader, WatchPlate, tr } from '../components/site/Site'

const Globe = lazy(() => import('../components/globe/Globe'))
const FEATURED = WATCHES.filter((w) => w.featured).slice(0, 8)
const FOUNDERS: BrandId[] = ['breguet', 'patek', 'lange', 'rolex', 'cartier', 'gs']

const STAGE = {
  case: {
    title: { fr: 'La boîte', en: 'The case' },
    text: {
      fr: "Un bloc d’acier ou d’or, usiné, puis poli et satiné à la main. L’arête entre les deux finis doit rester nette comme un pli de papier. Couronne et fond se vissent sur des joints : l’eau ne passe plus.",
      en: 'A block of steel or gold, machined, then polished and brushed by hand. The edge between the two finishes must stay as crisp as a paper fold. Crown and back screw down on gaskets: water stays out.',
    },
  },
  exploded: {
    title: { fr: 'Tout ce que cache un cadran', en: 'Everything a dial hides' },
    text: {
      fr: "Verre, lunette, aiguilles, cadran, platine, rouage, rotor. Les pièces s’écartent sur leur axe de montage, dans l’ordre où l’horloger les pose.",
      en: 'Crystal, bezel, hands, dial, plate, gear train, rotor. The parts spread along their assembly axis, in the order the watchmaker sets them.',
    },
  },
  movement: {
    title: { fr: 'Huit battements par seconde', en: 'Eight beats a second' },
    text: {
      fr: "Un ressort se détend, une ancre le retient, un balancier compte. Rien d’électrique. Le rotor remonte le tout à chaque mouvement du poignet.",
      en: 'A spring unwinds, a fork holds it back, a balance counts. Nothing electric. The rotor winds it all with every move of the wrist.',
    },
  },
}

export function Landing({ poster = true }: { poster?: boolean }) {
  const lang = useAtelier((s) => s.lang)
  const t = tr(lang)
  const root = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)
  useCovered(root)

  useEffect(() => {
    document.title = t("Watch Atelier — L’horlogerie racontée et démontée", 'Watch Atelier — Watchmaking, told and taken apart')
  }, [t])

  // Progression du scroll dans le récit 3D ; ancres recalées sur les sections réelles
  useLayoutEffect(() => {
    const el = story.current
    if (!el) return
    const span = () => Math.max(el.offsetHeight - innerHeight, 1)
    const onScroll = () => {
      anim.scroll = Math.min(Math.max(scrollY / span(), 0), 1)
    }
    const onResize = () => {
      const max = span()
      const anchors: number[] = []
      el.querySelectorAll<HTMLElement>('[data-key]').forEach((s) => {
        const top = s.offsetTop
        const h = s.offsetHeight
        if (s.dataset.key === 'hold') anchors.push((top + h * 0.2 - innerHeight * 0.3) / max, (top + h * 0.72 - innerHeight * 0.5) / max)
        else anchors.push(Math.max(0, (top + h / 2 - innerHeight / 2) / max))
      })
      setLandingAnchors([...anchors.map((a) => Math.min(Math.max(a, 0), 1)), 9])
      onScroll()
    }
    onResize()
    addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(onResize)
    ro.observe(el)
    return () => {
      removeEventListener('scroll', onScroll)
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    const items = story.current?.querySelectorAll('.reveal')
    if (!items) return
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { threshold: 0.25 })
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [lang])

  return (
    <div ref={root} className="relative">
      {poster && <HeroPoster />}
      <SiteHeader />

      <div ref={story} data-stage>
        <section data-key="hero" className="flex min-h-[100svh] items-end px-[var(--gutter)] pb-[9svh] md:items-center md:pb-0">
          <div className="hero-intro max-w-[46rem]">
            <h1 className="display text-[clamp(3.4rem,8.2vw,8rem)]">
              {t('Le temps,', 'Time,')}
              <br />
              {t('fait main.', 'made by hand.')}
            </h1>
            <p className="lead mt-7 !max-w-[44ch] text-fg/85">
              {t(
                "36 montres, 16 maisons, trois siècles d’idées fixes. Qui les a dessinées, où, pourquoi, et comment elles marchent.",
                '36 watches, 16 houses, three centuries of obsession. Who drew them, where, why, and how they work.',
              )}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#/collection" className="btn-lux">
                {t('Voir les montres', 'See the watches')}
              </a>
              <a href="#/atelier" className="btn-lux btn-line">
                {t('En démonter une', 'Take one apart')}
              </a>
            </div>
          </div>
        </section>
        <section data-key="case" className="flex min-h-[130svh] items-center justify-end px-[var(--gutter)]">
          <Caption {...STAGE.case} />
        </section>
        <section data-key="hold" className="relative min-h-[240svh] px-[var(--gutter)]">
          <div className="sticky top-0 flex min-h-[100svh] items-end pb-[10svh] md:items-center md:pb-0">
            <Caption {...STAGE.exploded} />
          </div>
        </section>
        <section data-key="movement" className="flex min-h-[140svh] items-end justify-end px-[var(--gutter)] pb-[10svh] md:items-center md:pb-0">
          <Caption {...STAGE.movement} />
        </section>
      </div>

      {/* Pourquoi */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
          <h2 className="display text-[clamp(2.4rem,5vw,4.75rem)]">
            {t("Votre téléphone donne l’heure mieux qu’elles. C’est justement ce qui les rend intéressantes.", 'Your phone tells the time better than they do. That is exactly what makes them interesting.')}
          </h2>
          <div className="lead space-y-5 self-end">
            <p>
              {t(
                "Une montre mécanique n’est plus nécessaire à personne. Des gens passent pourtant des semaines à polir l’angle d’un pont que le propriétaire ne verra peut-être jamais.",
                'Nobody needs a mechanical watch any more. Yet people spend weeks polishing the edge of a bridge its owner may never see.',
              )}
            </p>
            <p>
              {t(
                "J’ai construit ce site pour comprendre pourquoi : remonter à la personne qui a eu l’idée, au village où elle travaillait, au problème qu’elle essayait de résoudre. Puis ouvrir la montre.",
                'I built this site to understand why: to go back to the person who had the idea, the village they worked in, the problem they were trying to solve. Then open the watch.',
              )}
            </p>
          </div>
        </div>
      </Section>

      {/* Chronologie */}
      <Section className="!pt-0 overflow-hidden">
        <h2 className="display text-4xl md:text-5xl">{t('Neuf dates pour comprendre', 'Nine dates that explain it')}</h2>
        <ol className="era mt-12" tabIndex={0} aria-label={t("Chronologie de l’horlogerie", 'Watchmaking timeline')}>
          {ERAS.map((e) => (
            <li key={e.year}>
              <a href={e.href} className="group block">
                {e.watch && (
                  <span className="plate-img">
                    <WatchImage def={WATCH_BY_ID[e.watch]} size={380} className="h-full w-full" />
                  </span>
                )}
                <span className="display mt-6 block text-7xl tabular-nums text-accent md:text-8xl">{e.year}</span>
                <span className="mt-4 block text-lg font-semibold group-hover:underline">{e.title[lang]}</span>
                <span className="mt-2 block leading-relaxed text-muted">{e.text[lang]}</span>
              </a>
            </li>
          ))}
        </ol>
      </Section>

      <Origins />

      {/* Fondateurs */}
      <Section>
        <h2 className="display max-w-[16ch] text-[clamp(2.4rem,5vw,4.75rem)]">{t('Derrière chaque nom, quelqu’un', 'Behind every name, someone')}</h2>
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-10">
          {FOUNDERS.map((id) => (
            <li key={id}>
              <a href={`#/maison/${id}`} className="group block">
                <Portrait id={id} />
                <span className="display mt-5 block text-2xl group-hover:text-accent md:text-3xl">{HOUSES[id].founder.name}</span>
                <span className="mt-1 block text-sm text-muted">
                  {BRANDS[id].name}, {cityName(id, lang)}, {HOUSES[id].founder.life}
                </span>
                <span className="mt-3 block max-w-[38ch] leading-snug max-md:text-sm">{HOUSES[id].line[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href="#/maisons" className="btn-lux mt-14">
          {t('Les 16 maisons', 'All 16 houses')} <IconArrow width={16} height={16} />
        </a>
      </Section>

      {/* Fabrication */}
      <Section tone="bench">
        <h2 className="display max-w-[18ch] text-[clamp(2.4rem,5vw,4.75rem)]">{t('Comment naît une montre', 'How a watch is made')}</h2>
        <ol className="mt-16 space-y-20 md:space-y-28" start={1}>
          {MAKING.map((m, i) => (
            <li key={m.img} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <img src={m.img} alt={m.alt[lang]} width={1200} height={900} loading="lazy" className={`w-full ${i % 2 ? 'md:order-2' : ''}`} />
              <ol className="space-y-10" start={i * 2 + 1}>
                {m.steps.map((s, k) => (
                  <li key={s.title.fr} className="grid grid-cols-[3.5rem_1fr]">
                    <span className="display text-4xl text-accent">{i * 2 + k + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{s.title[lang]}</h3>
                      <p className="mt-3 max-w-[56ch] leading-relaxed text-fg/80">{s.text[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
        <a href="#/atelier" className="btn-lux mt-16">
          {t('Monter une montre pas à pas', 'Assemble a watch step by step')} <IconArrow width={16} height={16} />
        </a>
      </Section>

      {/* Collection */}
      <Section id="collection">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.4rem,5vw,4.75rem)]">{t('Par où commencer', 'Where to start')}</h2>
          <a href="#/collection" className="btn-lux">
            {t(`Voir les ${WATCHES.length} montres`, `See all ${WATCHES.length} watches`)} <IconArrow width={16} height={16} />
          </a>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {FEATURED.map((w) => (
            <li key={w.id}>
              <WatchPlate w={w} lang={lang} />
            </li>
          ))}
        </ul>
      </Section>
      <SiteFooter />
    </div>
  )
}

function Caption({ title, text }: { title: { fr: string; en: string }; text: { fr: string; en: string } }) {
  const lang = useAtelier((s) => s.lang)
  return (
    <div className="reveal glass-soft max-w-[27rem]">
      <h2 className="display text-5xl md:text-6xl">{title[lang]}</h2>
      <p className="lead mt-6 text-fg/85">{text[lang]}</p>
    </div>
  )
}

/** Globe : quatre pays, onze villes. */
function Origins() {
  const lang = useAtelier((s) => s.lang)
  const t = tr(lang)
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [country, setCountry] = useState<CountryId | null>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '600px' })
    if (box.current) io.observe(box.current)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={box} className="bench relative overflow-hidden">
      <div className="mx-auto grid max-w-[1500px] lg:min-h-[92svh] lg:grid-cols-[minmax(0,1fr)_1.25fr]">
        <div className="z-10 px-[var(--gutter)] pt-20 lg:self-center lg:py-20">
          <h2 className="display text-[clamp(2.4rem,5vw,4.75rem)]">{t('Une affaire de vallées', 'A matter of valleys')}</h2>
          <p className="lead mt-6 text-fg/85">
            {t(
              `Seize maisons, ${CITIES.length} villes, quatre pays. La plupart tiennent dans un rayon de cent kilomètres, entre Genève et Bienne.`,
              `Sixteen houses, ${CITIES.length} towns, four countries. Most sit within a hundred kilometres, between Geneva and Biel.`,
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t('Pays', 'Countries')}>
            {(Object.keys(COUNTRIES) as CountryId[]).map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={country === c} onClick={() => setCountry(country === c ? null : c)}>
                {COUNTRIES[c].name[lang]}
              </button>
            ))}
          </div>
          <p className="mt-6 max-w-[56ch] leading-relaxed text-fg/80 lg:min-h-[13rem]" aria-live="polite">
            {country && COUNTRIES[country].text[lang]}
          </p>
          <a href="#/maisons" className="btn-lux mt-4">
            {t('Explorer les maisons', 'Explore the houses')} <IconArrow width={16} height={16} />
          </a>
        </div>
        <div className="relative h-[92vw] max-h-[80svh] lg:h-auto lg:max-h-none">
          {near && (
            <Suspense fallback={null}>
              <Globe
                country={country}
                onCity={(c) => setCountry(c.country)}
                label={(c) => cityName(c.houses[0], lang)}
                ariaLabel={t('Globe terrestre et villes horlogères', 'Globe with watchmaking towns')}
              />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  )
}
