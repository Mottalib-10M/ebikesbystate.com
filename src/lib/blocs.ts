/** Small reusable readers for page texts: every figure comes from the data files, never typed in a page. */
import { AIDES, actif, STATUT, type Aide } from './engine/aides';
import { ETATS, etat } from './engine/regles';
import { dateLongue } from './helpers';

export const aide = (id: string): Aide => { const a = AIDES.find((x) => x.id === id); if (!a) throw new Error(`unknown rebate ${id}`); return a; };
export const usd0 = (n: number | null) => (n === null ? 'not published' : n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }));
export const ouverts = () => AIDES.filter(actif);
export const clos = () => AIDES.filter((a) => !actif(a));
export const statut = (a: Aide) => `${STATUT[a.status]}${a.closes && a.status !== 'closed' ? ` until ${dateLongue(a.closes)}` : ''}`;
export const lienAide = (a: Aide, texte?: string) => `<a href="${a.officialUrl}" target="_blank" rel="nofollow noopener noreferrer">${texte ?? a.name}</a>`;
export const nom = (code: string) => etat(code)?.name ?? code;
export const nb = (f: (e: (typeof ETATS)[number]) => boolean) => ETATS.filter(f).length;
export const noms = (codes: string[]) => { const n = codes.map(nom); return n.length <= 1 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`; };

import { enOffre, parCategorie, nomModele, classeModele, whParMile, type Modele } from './engine/modeles';
import type { Categorie, Helpers } from './guide-types';
/** Table of the bikes of one category, maker figures only. */
export const tableModeles = (h: Helpers, c: Categorie | undefined, legende: string) => {
  const l = parCategorie(c);
  if (!l.length) return '';
  return h.table(['Bike', 'Price', 'Class', 'Battery', 'Claimed range', 'Weight'], l.map((m: Modele) => { const k = classeModele(m); return [h.a(`modele-${m.slug}`, nomModele(m)), m.priceUsd ? `${h.usd(m.priceUsd)}${enOffre(m) ? ' (sale)' : ''}` : '–', k.classe ? `${k.classe}${k.mixte ? ' (throttle)' : ''}` : k.inconnu ? 'on label' : 'none', m.batteryWh ? `${m.batteryWh} Wh` : '–', m.rangeMi ? `${m.rangeMi} mi` : '–', m.weightLb ? `${m.weightLb} lb` : '–']; }), legende, ['l', 'r', 'l', 'r', 'r', 'r']);
};
export const premier = (c: Categorie | undefined, f: (m: Modele) => number | null, plusPetit = true) => {
  const l = parCategorie(c).filter((m) => f(m) !== null).sort((a, b) => (plusPetit ? f(a)! - f(b)! : f(b)! - f(a)!));
  return l[0];
};
export const nbModeles = (c?: Categorie) => parCategorie(c).length;
export const whm = whParMile;
