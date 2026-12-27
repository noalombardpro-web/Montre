import type { ReactNode } from 'react'
import portraits from '../../data/portraits.json'
import { HOUSES } from '../../data/houses'
import type { Bilingual, Lang } from '../../data/parts'
import { STORIES, type Price } from '../../data/stories'
import { BRANDS, fullName, type BrandId, type WatchDef } from '../../data/watches'
import { useAtelier, type Page } from '../../store/useAtelier'
import { WatchImage } from '../ui/WatchThumb'

export const tr = (lang: Lang) => (fr: string, en: string) => (lang === 'fr' ? fr : en)

const NAV: { page: Page[]; href: string; label: Bilingual }[] = [
  { page: ['collection', 'watch'], href: '#/collection', label: { fr: 'Montres', en: 'Watches' } },
  { page: ['houses', 'house'], href: '#/maisons', label: { fr: 'Maisons', en: 'Houses' } },
  { page: ['atelier'], href: '#/atelier', label: { fr: 'Atelier 3D', en: '3D bench' } },
]

export function SiteHeader() {
  const lang = useAtelier((s) => s.lang)
  const page = useAtelier((s) => s.page)
  return (
    <header className="site-header bench">
      <a href="#/" className="display text-xl md:text-2xl" aria-label="Watch Atelier">
        <span className="max-sm:hidden">Watch Atelier</span>
        <span className="sm:hidden">WA</span>
      </a>
      <nav aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'} className="flex items-center gap-1 sm:gap-3">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="nav-link" aria-current={n.page.includes(page) ? 'page' : undefined}>
            {n.label[lang]}
          </a>
        ))}
        <button
          type="button"
          className="nav-link"
          onClick={() => useAtelier.getState().setLang(lang === 'fr' ? 'en' : 'fr')}
          aria-label={lang === 'fr' ? 'EN — Switch to English' : 'FR — Passer en français'}
        >
          {lang === 'fr' ? 'EN' : 'FR'}
        </button>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  const lang = useAtelier((s) => s.lang)
  const t = tr(lang)
  return (
    <footer className="bench px-[var(--gutter)] py-12 text-sm leading-relaxed text-muted">
      <div className="mx-auto grid max-w-[1320px] gap-8 md:grid-cols-[1fr_auto]">
        <div className="max-w-[70ch] space-y-3">
          <p>
            {t(
              "Projet personnel de passionné, sans lien avec les marques citées. Les montres sont des interprétations 3D. Les marques appartiennent à leurs propriétaires. Les prix sont des ordres de grandeur en euros, relevés fin 2026 : ils changent souvent et varient selon les pays.",
              'A personal enthusiast project, unaffiliated with the brands mentioned. The watches are 3D interpretations. Trademarks belong to their owners. Prices are euro orders of magnitude, gathered in late 2026: they change often and vary by country.',
            )}
          </p>
          <p>{t('Cartes : Natural Earth, domaine public.', 'Maps: Natural Earth, public domain.')}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 md:flex-col" aria-label={t('Pied de page', 'Footer')}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-fg">
              {n.label[lang]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export function Section({ tone = 'paper', id, className = '', children }: { tone?: 'paper' | 'bench'; id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${tone} relative px-[var(--gutter)] py-20 md:py-32 ${className}`}>
      <div className="mx-auto max-w-[1320px]">{children}</div>
    </section>
  )
}

export const priceText = (p: Price, lang: Lang) => {
  const f = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB')
  return lang === 'fr' ? `${f.format(p.lo)} à ${f.format(p.hi)}\u00a0€` : `€${f.format(p.lo)} to €${f.format(p.hi)}`
}
export const priceKind = (p: Price, lang: Lang) =>
  p.kind === 'retail' ? (lang === 'fr' ? 'neuve, prix indicatif' : 'new, indicative price') : lang === 'fr' ? "arrêtée, prix d’occasion indicatif" : 'discontinued, indicative pre-owned price'

type Credit = { src: string; author: string; license: string; url: string }

/** Portrait du fondateur ; initiales gravées quand aucun portrait libre n'existe. */
export function Portrait({ id, credit = false, className = '' }: { id: BrandId; credit?: boolean; className?: string }) {
  const f = HOUSES[id].founder
  const p = (portraits as Partial<Record<BrandId, Credit>>)[id]
  return (
    <figure className={className}>
      <div className="portrait">
        {p ? (
          <img src={p.src} alt={f.name} loading="lazy" decoding="async" />
        ) : (
          <span className="display" role="img" aria-label={f.name}>
            {f.name
              .split(/[\s-]+/)
              .filter((w) => /^[A-Z]/.test(w))
              .map((w) => w[0])
              .join('')}
          </span>
        )}
      </div>
      {credit && p && (
        <figcaption className="mt-2 text-xs text-muted">
          <a href={p.url} target="_blank" rel="noreferrer" className="hover:text-fg">
            {p.author}, {p.license}
          </a>
        </figcaption>
      )}
    </figure>
  )
}

export function Timeline({ items, lang }: { items: [number, Bilingual][]; lang: Lang }) {
  return (
    <ol className="timeline">
      {items.map(([y, txt]) => (
        <li key={y}>
          <span className="display text-3xl tabular-nums md:text-4xl">{y}</span>
          <span className="mt-2 block max-w-[24ch] leading-snug">{txt[lang]}</span>
        </li>
      ))}
    </ol>
  )
}

/** Montre présentée comme une planche : image, naissance, prix, lien vers son histoire. */
export function WatchPlate({ w, lang }: { w: WatchDef; lang: Lang }) {
  const s = STORIES[w.id]
  const t = tr(lang)
  return (
    <a href={`#/montre/${w.id}`} className="plate group" aria-label={`${fullName(w)}, ${t('son histoire', 'its story')}`}>
      <span className="plate-img">
        <WatchImage def={w} size={420} className="h-full w-full" />
      </span>
      <span className="mt-5 block text-sm text-muted">{BRANDS[w.brand].name}</span>
      <span className="display mt-1 block text-[1.75rem] group-hover:text-accent">{w.name}</span>
      <span className="mt-2 block text-sm leading-snug">
        {t('Née en', 'Born in')} {s.born}, {s.designer.name}
      </span>
      <span className="mt-1 block text-sm tabular-nums text-muted">{priceText(s.price, lang)}</span>
    </a>
  )
}
