/**
 * E-bike model sheets (src/data/modeles.json): figures read on each maker's US product page (specUrl, readOn), photo
 * under a free license (author, license, source). A figure the maker page did not show is null, never filled in.
 */
import RAW from '../../data/modeles.json';
import { classer, PLAFONDS, type Classe, type Etat, type Classement } from './regles';
import type { Categorie } from '../guide-types';

export interface Photo { file: string; sourcePage: string; author: string; license: string; licenseUrl: string; year?: string | null; alt: string; width?: number; height?: number; note?: string | null }
export interface Modele {
  slug: string; brand: string; model: string; category: Categorie[];
  priceUsd: number | null; listPriceUsd: number | null;
  /** The maker marks the price as a sale price without showing the regular one. */
  offre?: boolean;
  classes: string | null;
  motorW: number | null; motorPeakW: number | null; motorType: string | null; batteryWh: number | null;
  rangeMi: string | null; rangeMaxMi: number | null; weightLb: number | null; payloadLb: number | null;
  /** Limit that counts the bike itself, when the maker gives that one instead of a payload. */
  grossLb?: number;
  topAssistMph: number | null; throttle: boolean | null; wheel: string | null; frame: string | null; folding: boolean | null;
  /** Passengers, as the maker's page says it (cargo bikes). */
  passager?: string;
  /** Passengers the maker lists the bike for, and the limit of its rear rack. */
  nbPassagers?: number;
  rackLb?: number;
  specUrl: string; readOn: string; specNotes: string | null; photo: Photo; unverified: string[];
}
export const MODELES: Modele[] = (RAW as unknown as Modele[]).slice().sort((a, b) => (a.priceUsd ?? 1e9) - (b.priceUsd ?? 1e9));
/** The price shown is an offer. */
export const enOffre = (m: Modele) => !!m.offre || (m.listPriceUsd !== null && m.priceUsd !== null && m.listPriceUsd > m.priceUsd);
/** Regular price: the only one compared between bikes. Null when the maker shows a sale price alone. */
export const tarif = (m: Modele) => (m.offre ? null : m.listPriceUsd ?? m.priceUsd);
export const modele = (slug: string) => MODELES.find((m) => m.slug === slug);
export const nomModele = (m: Modele) => `${m.brand} ${m.model}`;
/** Name in a drop-down list, where the long brand name is cut on a phone. */
export const nomCourt = (m: Modele) => nomModele(m).replace('Rad Power Bikes', 'Rad');
export const parCategorie = (c?: Categorie) => (c ? MODELES.filter((m) => m.category.includes(c)) : MODELES);

/**
 * Brands with the largest US search volume (Google Keyword Planner, United States, read 2026-12-12: 10,000 to 100,000
 * searches a month each). No volume per model is published in that reading: the order is by brand, then by price.
 */
export const MARQUES_CHERCHEES = ['Trek', 'Specialized', 'Rad Power Bikes', 'Aventon', 'Lectric', 'Super73'];
/** Said on the home page, the list and the method page: the list is not the market. */
export const HORS_LISTE = 'Not the whole market: big names such as Aventon, Lectric, Velotric, Ride1Up and Super73 are missing, because we had no free-license photo of the bike now on sale, or could not read the maker’s page.';
const rangMarque = (m: Modele) => (MARQUES_CHERCHEES.includes(m.brand) ? 0 : 1);
export const PAR_RECHERCHE: Modele[] = MODELES.slice().sort((a, b) => rangMarque(a) - rangMarque(b));

/** The bike as the class engine sees it; a null figure falls back to the federal ceiling, and the page says so. */
export const commeVelo = (m: Modele) => ({ assistMph: m.topAssistMph ?? PLAFONDS.mph12, throttle: !!m.throttle, throttleMph: m.throttle ? PLAFONDS.mph12 : 0, watts: m.motorW ?? PLAFONDS.watts });
/**
 * Class of a bike: the class its maker prints, when it does (« Class 2 (convertible to Class 3) » = a class 3 with a
 * throttle); else the class its figures give; else unknown (`inconnu`), never the federal default guessed in.
 */
export function classeModele(m: Modele, e?: Etat): Classement & { inconnu: boolean } {
  const t = m.classes ?? '';
  const ks = [...t.matchAll(/Class\s*([123])/gi)].map((x) => Number(x[1]) as Classe);
  if (ks.length) {
    const max = Math.max(...ks) as Classe;
    const mixte = max === 3 && (!!m.throttle || ks.includes(2));
    return { classe: max, mixte, inconnu: false, pourquoi: `The maker labels it ${t}.` };
  }
  // Without a word on the throttle, class 1 and class 2 cannot be told apart.
  if (m.topAssistMph === null || m.motorW === null || m.throttle === null) return { classe: null, mixte: false, inconnu: true, pourquoi: 'The maker’s page does not give the class, or the speed, motor and throttle figures that decide it.' };
  return { ...classer(commeVelo(m), e), inconnu: false };
}
/** Class the bike can be ridden as when a state bars its top setting: a class 3 with a throttle can be set to class 2. */
/** What the top assisted speed already settles when the class is not printed: at 20 mph a bike is class 1 or 2, never class 3. */
export const classeParVitesse = (m: Modele) => (m.topAssistMph === null ? '' : m.topAssistMph <= PLAFONDS.mph12 ? `help stops at ${m.topAssistMph} mph, so it is class 1 without a throttle, class 2 with one, never class 3` : `help runs to ${m.topAssistMph} mph, the class 3 speed`);
export const classeRepli = (m: Modele): Classe | null => (classeModele(m).mixte ? 2 : null);
/** Watt-hours per mile at the maker's top claimed range (the most favorable figure the maker gives). */
export const whParMile = (m: Modele) => (m.batteryWh && m.rangeMaxMi ? m.batteryWh / m.rangeMaxMi : null);
/** Median of whParMile over every model with both figures: the site's default when no bike is chosen. */
export function whMileMedian(): number {
  const v = MODELES.map(whParMile).filter((x): x is number => x !== null).sort((a, b) => a - b);
  if (!v.length) return 0;
  const k = Math.floor(v.length / 2);
  return v.length % 2 ? v[k] : (v[k - 1] + v[k]) / 2;
}
