/**
 * E-bike model sheets (src/data/modeles.json): figures read on each maker's US product page (specUrl, readOn), photo
 * under a free license (author, license, source). A figure the maker page did not show is null, never filled in.
 */
import RAW from '../../data/modeles.json';
import { classer, PLAFONDS, type Classe, type Etat } from './regles';
import type { Categorie } from '../guide-types';

export interface Photo { file: string; sourcePage: string; author: string; license: string; licenseUrl: string; year?: string | null; alt: string; width?: number; height?: number }
export interface Modele {
  slug: string; brand: string; model: string; category: Categorie[];
  priceUsd: number | null; listPriceUsd: number | null; classes: string | null;
  motorW: number | null; motorPeakW: number | null; motorType: string | null; batteryWh: number | null;
  rangeMi: string | null; rangeMaxMi: number | null; weightLb: number | null; payloadLb: number | null;
  topAssistMph: number | null; throttle: boolean | null; wheel: string | null; frame: string | null; folding: boolean | null;
  specUrl: string; readOn: string; specNotes: string | null; photo: Photo; unverified: string[];
}
export const MODELES: Modele[] = (RAW as unknown as Modele[]).slice().sort((a, b) => (a.priceUsd ?? 1e9) - (b.priceUsd ?? 1e9));
export const modele = (slug: string) => MODELES.find((m) => m.slug === slug);
export const nomModele = (m: Modele) => `${m.brand} ${m.model}`;
export const parCategorie = (c?: Categorie) => (c ? MODELES.filter((m) => m.category.includes(c)) : MODELES);

/** The bike as the class engine sees it; a null figure falls back to the federal ceiling, and the page says so. */
export const commeVelo = (m: Modele) => ({ assistMph: m.topAssistMph ?? PLAFONDS.mph12, throttle: !!m.throttle, throttleMph: m.throttle ? PLAFONDS.mph12 : 0, watts: m.motorW ?? PLAFONDS.watts });
export const classeModele = (m: Modele, e?: Etat) => classer(commeVelo(m), e);
/** Class the bike can be ridden as when a state bars its top setting: a class 3 with a throttle can be set to class 2. */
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
