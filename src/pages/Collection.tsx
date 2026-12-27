import { useEffect, useMemo, useState } from 'react'
import { BRANDS, CATEGORIES, WATCHES, fullName, type BrandId, type Category, type WatchDef } from '../data/watches'
import type { Lang } from '../data/parts'
import { HOUSES, cityName } from '../data/houses'
import { STORIES } from '../data/stories'
import { useAtelier } from '../store/useAtelier'
import { navigate } from '../lib/router'
import { SiteFooter, SiteHeader, WatchPlate } from '../components/site/Site'
import { CompareOverlay } from '../components/ui/CompareOverlay'
import { IconArrow, IconClose } from '../components/ui/Icons'

type Sort = 'brand' | 'born' | 'price' | 'diameter' | 'water'
type Group = { brand: BrandId | null; items: WatchDef[] }

const L = (lang: Lang) => (fr: string, en: string) => (lang === 'fr' ? fr : en)

function WatchCard({ w, lang, compared, onCompare }: { w: WatchDef; lang: Lang; compared: boolean; onCompare: () => void }) {
  const t = L(lang)
  return (
    <li className="coll-card flex flex-col">
      <WatchPlate w={w} lang={lang} />
      <div className="mt-3 flex flex-wrap items-center gap-x-5">
        <a href={`#/atelier/${w.id}`} className="link flex min-h-[44px] items-center text-sm" aria-label={`${t('Ouvrir en 3D', 'Open in 3D')} ${fullName(w)}`}>
          {t('Ouvrir en 3D', 'Open in 3D')}
        </a>
        <button type="button" onClick={onCompare} aria-pressed={compared} className={`min-h-[44px] text-sm ${compared ? 'font-semibold text-accent' : 'text-muted hover:text-fg'}`}>
          {compared ? '✓ ' : '+ '}
          {t('Comparer', 'Compare')}
        </button>
      </div>
    </li>
  )
}

export function Collection() {
  const lang = useAtelier((s) => s.lang)
  const compare = useAtelier((s) => s.compare)
  const t = L(lang)
  const [q, setQ] = useState('')
  const [brand, setBrand] = useState<BrandId | null>(null)
  const [cat, setCat] = useState<Category | null>(null)
  const [sort, setSort] = useState<Sort>('brand')
  const [comparing, setComparing] = useState(false)

  const brands = useMemo(() => [...new Set(WATCHES.map((w) => w.brand))], [])
  const cats = useMemo(() => [...new Set(WATCHES.map((w) => w.category))] as Category[], [])

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const out = WATCHES.filter(
      (w) =>
        (!brand || w.brand === brand) &&
        (!cat || w.category === cat) &&
        (!needle || `${fullName(w)} ${w.reference} ${w.specs.calibre} ${STORIES[w.id].designer.name} ${HOUSES[w.brand].founder.name}`.toLowerCase().includes(needle)),
    )
    const by: Record<Sort, (a: WatchDef, b: WatchDef) => number> = {
      brand: (a, b) => BRANDS[a.brand].name.localeCompare(BRANDS[b.brand].name) || a.year - b.year,
      born: (a, b) => STORIES[a.id].born - STORIES[b.id].born,
      price: (a, b) => STORIES[a.id].price.lo - STORIES[b.id].price.lo,
      diameter: (a, b) => b.style.diameter - a.style.diameter,
      water: (a, b) => b.specs.water - a.specs.water,
    }
    return [...out].sort(by[sort])
  }, [q, brand, cat, sort])

  const groups = useMemo<Group[]>(() => {
    if (sort !== 'brand') return [{ brand: null, items: list }]
    const map = new Map<BrandId, WatchDef[]>()
    list.forEach((w) => map.set(w.brand, [...(map.get(w.brand) ?? []), w]))
    return [...map.entries()].map(([b, items]) => ({ brand: b, items }))
  }, [list, sort])

  const open = (id: string) => {
    useAtelier.getState().setWatch(id)
    navigate('atelier', id)
  }

  useEffect(() => {
    document.title = `${t('La collection', 'The collection')} — Watch Atelier`
  }, [t])

  return (
    <div className="paper min-h-[100svh]">
      <SiteHeader />
      <div className="mx-auto max-w-[1500px] px-[var(--gutter)] pb-32">
        <section className="grid gap-6 pb-4 pt-28 md:grid-cols-[1fr_minmax(0,30rem)] md:items-end md:pt-36">
          <h1 className="display text-[clamp(3rem,8vw,7rem)]">{t(`${WATCHES.length} montres`, `${WATCHES.length} watches`)}</h1>
          <p className="lead">
            {t(
              'Chacune a une date de naissance, un auteur et une raison d’exister. Ouvrez-en une pour lire son histoire, ou démontez-la en 3D.',
              'Each has a birth date, an author and a reason to exist. Open one to read its story, or take it apart in 3D.',
            )}
          </p>
        </section>

        <section className="md:sticky md:top-[60px] z-30 -mx-[var(--gutter)] mt-8 border-y border-line bg-surface px-[var(--gutter)] py-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <label className="flex min-w-[240px] flex-1 items-center gap-3 border-b border-line pb-1">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-muted" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span className="sr-only">{t('Rechercher', 'Search')}</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t('Marque, modèle, référence, calibre…', 'Brand, model, reference, calibre…')}
                className="w-full bg-transparent py-1.5 text-sm text-fg outline-none placeholder:text-muted/70"
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-muted">
              {t('Trier', 'Sort')}
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="border border-line bg-panel px-2 py-1.5 text-fg">
                <option value="brand">{t('Maison', 'House')}</option>
                <option value="born">{t('Année de naissance', 'Year of birth')}</option>
                <option value="price">{t('Prix', 'Price')}</option>
                <option value="diameter">{t('Diamètre', 'Diameter')}</option>
                <option value="water">{t('Étanchéité', 'Water resistance')}</option>
              </select>
            </label>
            <span className="text-xs text-muted" aria-live="polite">
              {list.length} {t('résultat(s)', 'result(s)')}
            </span>
          </div>
          <div role="group" aria-label={t('Maisons', 'Houses')} className="scrollbar-none mt-4 flex gap-2 overflow-x-auto pb-1">
            <button type="button" className="chip" aria-pressed={!brand} onClick={() => setBrand(null)}>
              {t('Toutes', 'All')}
            </button>
            {brands.map((b) => (
              <button key={b} type="button" className="chip" aria-pressed={brand === b} onClick={() => setBrand(brand === b ? null : b)}>
                {BRANDS[b].name}
              </button>
            ))}
          </div>
          <div role="group" aria-label={t('Familles', 'Families')} className="scrollbar-none mt-2 flex gap-2 overflow-x-auto pb-1">
            {cats.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}>
                {CATEGORIES[c][lang]}
              </button>
            ))}
          </div>
        </section>

        {list.length === 0 && <p className="mt-16 text-muted">{t('Aucune montre ne correspond à cette recherche.', 'No watch matches this search.')}</p>}

        {groups.map((g) => {
          const b = g.brand ? BRANDS[g.brand] : null
          return (
            <section key={g.brand ?? 'all'} className="mt-20">
              {b && g.brand && (
                <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-fg pt-5">
                  <h2 className="display text-4xl md:text-6xl">{b.name}</h2>
                  <p>
                    {HOUSES[g.brand].founder.name}, {b.founded}, {cityName(g.brand, lang)}.{' '}
                    <a href={`#/maison/${g.brand}`} className="link">
                      {t('La maison', 'The house')}
                    </a>
                  </p>
                </header>
              )}
              <ul className={`${b ? 'mt-8' : ''} grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-10 2xl:grid-cols-4`}>
                {g.items.map((w) => (
                  <WatchCard
                    key={w.id}
                    w={w}
                    lang={lang}
                    compared={compare.includes(w.id)}
                    onCompare={() => useAtelier.getState().toggleCompare(w.id)}
                  />
                ))}
              </ul>
            </section>
          )
        })}

      </div>
      <SiteFooter />

      {compare.length > 0 && (
        <div className="bench border border-line rounded-lg fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-4 px-4 py-3 md:inset-x-auto md:left-1/2 md:w-[640px] md:-translate-x-1/2">
          <div className="flex items-center gap-2 overflow-x-auto">
            {compare.map((id) => {
              const w = WATCHES.find((x) => x.id === id)
              return (
                <span key={id} className="flex shrink-0 items-center gap-1.5 border border-line px-2 py-1 text-xs">
                  {w?.name}
                  <button type="button" onClick={() => useAtelier.getState().toggleCompare(id)} aria-label={t('Retirer', 'Remove')} className="text-muted hover:text-fg">
                    <IconClose width={11} height={11} />
                  </button>
                </span>
              )
            })}
          </div>
          <button type="button" className="btn-lux shrink-0 !py-2.5" disabled={compare.length < 2} onClick={() => setComparing(true)}>
            {t('Comparer', 'Compare')} ({compare.length}) <IconArrow width={14} height={14} />
          </button>
        </div>
      )}
      {comparing && (
        <div className="bench">
          <CompareOverlay onClose={() => setComparing(false)} onOpen={open} />
        </div>
      )}
    </div>
  )
}
