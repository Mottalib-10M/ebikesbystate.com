/** Where each bike and each duel lives: its own sheet, else its card on « All bikes » (where a window shows its full figures). */
import { PAGES } from './guides';
import { route } from '../i18n/routes';
import { modele, nomModele, type Modele } from './engine/modeles';
import { cleDuel } from './duel';
const fiche = new Map(PAGES.filter((p) => p.modele).map((p) => [p.modele!, p]));
export const aFiche = (slug: string) => fiche.has(slug);
export const hrefModele = (slug: string) => (fiche.has(slug) ? route(fiche.get(slug)!.id, 'en') : `${route('e-bike-models-compared', 'en')}#${slug}`);
export const hrefOutilDuel = (a: string, b?: string) => `${route('make-your-own-duel', 'en')}?a=${a}${b ? `&b=${b}` : ''}`;
export interface DuelEcrit { id: string; a: Modele; b: Modele; titre: string; href: string }
export const DUELS: DuelEcrit[] = PAGES.filter((p) => p.duel).map((p) => { const [a, b] = p.duel!.map((s) => { const m = modele(s); if (!m) throw new Error(`${p.id}: unknown bike ${s}`); return m; }); return { id: p.id, a, b, titre: `${nomModele(a)} vs ${nomModele(b)}`, href: route(p.id, 'en') }; });
export const duelsAvec = (slug: string) => DUELS.filter((d) => d.a.slug === slug || d.b.slug === slug);
/** Pair of slugs → address of the written duel, for « Make your own duel ». */
export const duelsEcrits = (): Record<string, string> => Object.fromEntries(DUELS.map((d) => [cleDuel(d.a.slug, d.b.slug), d.href]));
