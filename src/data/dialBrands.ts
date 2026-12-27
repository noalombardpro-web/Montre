import type { BrandId } from './watches'

/* Signature de chaque maison sur les cadrans et les masses oscillantes. Emblèmes simplifiés, dessinés par le code. */

export type DialFont = 'roman' | 'sans' | 'didone' | 'gothic'
export type Emblem = 'crown' | 'omega' | 'shield' | 'star' | 'cross' | 'wings' | 'ap' | 'gs' | 'tag'

export interface DialBrand {
  /** Nom imprimé ; vide si l'emblème le contient déjà. */
  text: string
  font: DialFont
  /** Hauteur de police en mm. */
  size: number
  weight: number
  spacing: number
  emblem?: Emblem
  /** Mention sous le nom (ville). */
  sub?: string
  /** Mention de part et d'autre de 6 h. */
  foot: [string, string]
  /** Nom gravé sur la masse oscillante, si différent. */
  rotor?: string
}

const SWISS: [string, string] = ['SWISS', 'MADE']

export const DIAL_BRANDS: Record<BrandId, DialBrand> = {
  rolex: { text: 'ROLEX', font: 'roman', size: 1.65, weight: 600, spacing: 0.16, emblem: 'crown', foot: SWISS },
  patek: { text: 'PATEK PHILIPPE', font: 'sans', size: 1.05, weight: 500, spacing: 0.08, sub: 'GENEVE', foot: SWISS },
  ap: { text: 'AUDEMARS PIGUET', font: 'roman', size: 1.1, weight: 600, spacing: 0.05, emblem: 'ap', foot: SWISS },
  vc: { text: 'VACHERON CONSTANTIN', font: 'roman', size: 1.0, weight: 600, spacing: 0.04, emblem: 'cross', sub: 'GENEVE', foot: SWISS },
  omega: { text: 'OMEGA', font: 'roman', size: 1.45, weight: 600, spacing: 0.1, emblem: 'omega', foot: SWISS },
  tudor: { text: 'TUDOR', font: 'roman', size: 1.45, weight: 700, spacing: 0.12, emblem: 'shield', sub: 'GENEVE', foot: SWISS },
  iwc: { text: 'IWC', font: 'roman', size: 1.7, weight: 700, spacing: 0.06, sub: 'SCHAFFHAUSEN', foot: SWISS },
  breitling: { text: 'BREITLING', font: 'roman', size: 1.2, weight: 700, spacing: 0.08, emblem: 'wings', foot: SWISS },
  zenith: { text: 'ZENITH', font: 'sans', size: 1.25, weight: 600, spacing: 0.14, emblem: 'star', foot: SWISS },
  jlc: { text: 'JAEGER-LECOULTRE', font: 'sans', size: 0.98, weight: 500, spacing: 0.06, foot: SWISS },
  lange: { text: 'A. LANGE & SÖHNE', font: 'roman', size: 1.15, weight: 600, spacing: 0.06, sub: 'GLASHÜTTE I/SA', foot: ['MADE IN', 'GERMANY'] },
  gs: { text: 'Grand Seiko', font: 'gothic', size: 1.3, weight: 700, spacing: 0.02, emblem: 'gs', foot: ['JAPAN', ''] },
  blancpain: { text: 'BLANCPAIN', font: 'didone', size: 1.25, weight: 700, spacing: 0.1, foot: SWISS },
  breguet: { text: 'BREGUET', font: 'roman', size: 1.4, weight: 600, spacing: 0.1, foot: SWISS },
  cartier: { text: 'CARTIER', font: 'roman', size: 1.4, weight: 500, spacing: 0.14, foot: SWISS },
  tag: { text: '', font: 'sans', size: 1, weight: 700, spacing: 0.02, emblem: 'tag', foot: SWISS, rotor: 'TAG HEUER' },
}
