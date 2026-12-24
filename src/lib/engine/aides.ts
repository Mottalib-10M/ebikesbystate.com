/**
 * E-bike purchase rebates, vouchers and tax credits (src/data/rebates.json): each program read on the page of the agency
 * that runs it, with its status on the reading date. The only place a rebate amount is chosen (RECETTE §17.9-4).
 */
import RAW from '../../data/rebates.json';
import { JOUR } from './regles';

export type Statut = 'open' | 'waitlist' | 'upcoming' | 'closed' | 'paused' | 'unclear';
export interface Aide {
  id: string; state: string; level: 'state' | 'city' | 'county' | 'utility'; name: string; admin: string;
  status: Statut; statusDetail: string | null;
  amountStandard: number | null; amountIncomeQualified: number | null; amountCargoExtra: number | null;
  incomeRule: string | null; priceCap: number | null; pctCap: number | null;
  eligibility: string[]; howItWorks: string | null; opens: string | null; closes: string | null;
  officialUrl: string; readOn: string; notes: string | null; unverified: string[];
  /** City or area served, for local programs. */
  area?: string | null;
  /** Share-of-price cap for the income-qualified amount, when it differs from the standard one. */
  pctCapIQ?: number | null;
  /** Amount by price band (Austin Energy): the band that holds the price sets the amount. */
  paliers?: Array<{ min: number; max: number | null; std: number; iq: number }> | null;
  /** Cap on all public help combined, as a share of the price (Denver). */
  combineCap?: number | null;
  /** Announced raise of a flat amount on a date (Colorado: $450 from 2027-01-01). */
  hausse?: { le: string; montant: number };
  /** The price cap does not apply to a cargo bike (Colorado’s voucher). */
  priceCapSaufCargo?: boolean;
  /** Bike categories (data/modeles.json) the program turns down. */
  exclut?: string[];
  /** Other states whose residents may apply (Fort Smith metro area: Arkansas and Oklahoma). */
  autresEtats?: string[];
  /** Local programs whose residents may also apply here (Bentonville lies in the Tri-Region area). */
  couvre?: string[];
  /** Bike brands of our catalog found on the program’s own list. */
  marques?: string[];
  /** Program the official page says can be added on the same bike. */
  cumulAvec?: string;
  /** Who the amount is for, when the area does not fit in a sentence. */
  lieu?: string;
}
/** Standard amount on a given day: `amountStandard` until an announced raise applies (Colorado: $450 from 2027-01-01). */
export const standardAu = (a: Aide, jour: string = JOUR): number | null => (a.hausse && jour >= a.hausse.le ? a.hausse.montant : a.amountStandard);
/** True once the announced raise applies: the texts then name the new amount as the current one. */
export const hausseFaite = (a: Aide, jour: string = JOUR) => !!a.hausse && jour >= a.hausse.le;
/** A program whose published end date has passed is no longer shown as open (Burlington, Minnesota Power, Rochester, Bentonville: December 31, 2026). */
export const aideAu = (a: Aide, jour: string = JOUR): Aide => (a.status === 'open' && a.closes && a.closes.length === 10 && a.closes < jour ? { ...a, status: 'closed' } : a);
export const AIDES: Aide[] = (RAW as unknown as Aide[]).map((a) => aideAu(a)).sort((a, b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name));
export const STATUT: Record<Statut, string> = { open: 'Open', waitlist: 'Waitlist', upcoming: 'Not open yet', closed: 'Closed', paused: 'Paused', unclear: 'Status not confirmed' };
export const actif = (a: Aide) => a.status === 'open' || a.status === 'waitlist' || a.status === 'upcoming' || a.status === 'unclear';
export const aidesEtat = (code: string) => AIDES.filter((a) => a.state === code || !!a.autresEtats?.includes(code));
/** States with at least one program that is open, on a waitlist or announced. */
export const etatsAvecAide = () => [...new Set(AIDES.filter(actif).map((a) => a.state))];

/**
 * Amount a buyer can expect from one program: the income-qualified amount when the buyer says the household qualifies
 * and the program has one, else the standard amount, capped by a share of the price when the program sets one.
 */
export function montant(a: Aide, prix: number, revenuModeste: boolean, cargo = false, jour: string = JOUR): number | null {
  const iq = revenuModeste && a.amountIncomeQualified !== null;
  let m: number | null = iq ? a.amountIncomeQualified : standardAu(a, jour);
  if (a.paliers) { const p = a.paliers.find((b) => prix >= b.min && (b.max === null || prix <= b.max)); m = p ? (iq ? p.iq : p.std) : 0; }
  if (m === null) return null;
  if (cargo && a.amountCargoExtra) m += a.amountCargoExtra;
  const pct = iq && a.pctCapIQ ? a.pctCapIQ : a.pctCap;
  if (pct !== null && pct !== undefined && prix > 0) m = Math.min(m, (pct / 100) * prix);
  if (prix > 0) m = Math.min(m, prix);
  return Math.round(m);
}

/** Is the bike too expensive for the program? */
export const tropCher = (a: Aide, prix: number, cargo = false) => a.priceCap !== null && prix > a.priceCap && !(cargo && a.priceCapSaufCargo);
/** Denver’s voucher and Colorado’s tax credit on the same bike: the shop adds them, up to a share of the price. */
export const cumulDenver = (prix: number, voucher: number, credit: number, plafond: number) => Math.round(Math.min(voucher + credit, (plafond / 100) * prix));

/** Two programs its official page allows together, at the date the first one opens, never above the price. */
export function ensemble(a: Aide, m: number, prix: number): { autre: Aide; total: number } | null {
  const autre = a.cumulAvec ? AIDES.find((x) => x.id === a.cumulAvec) : undefined;
  if (!autre) return null;
  const plus = autre.hausse && a.opens && a.opens >= autre.hausse.le ? autre.hausse.montant : autre.amountStandard ?? 0;
  return { autre, total: Math.min(prix, m + plus) };
}

export interface Resultat { programmes: Array<{ aide: Aide; montant: number | null; prixDepasse: boolean }>; total: number; clos: Aide[] }
/** « Elsewhere in the state »: no local program applies. */
export const AILLEURS = 'elsewhere';
/** A selection comes first (lottery or sign-up): the amount is never certain, and a bike bought before is not covered. */
export const surSelection = (a: Aide) => /lottery|sign-up|sign up|selected|entries|waitlist/i.test(`${a.howItWorks ?? ''} ${a.statusDetail ?? ''}`);
/** Programs a buyer in `etat` can look at today, with the amount for this price and household. `lieu`: id of the local program where the buyer lives, AILLEURS, or '' when not said. */
export function aidesPour(etat: string, prix: number, revenuModeste: boolean, cargo = false, lieu = ''): Resultat {
  const toutes = aidesEtat(etat).filter((a) => !lieu || a.level === 'state' || a.id === lieu || !!a.couvre?.includes(lieu));
  const programmes = toutes.filter(actif).map((aide) => ({ aide, montant: montant(aide, prix, revenuModeste, cargo), prixDepasse: tropCher(aide, prix, cargo) }))
    .sort((x, y) => Number(x.prixDepasse) - Number(y.prixDepasse) || (y.montant ?? 0) - (x.montant ?? 0));
  // A state program and a city program can stack only where both pages say so: the total takes the largest single amount.
  const total = programmes.filter((p) => !p.prixDepasse).reduce((m, p) => Math.max(m, p.montant ?? 0), 0);
  return { programmes, total, clos: toutes.filter((a) => !actif(a)) };
}

/** Where the largest program applies: the city or area when it is a local program (Ann Arbor, Denver…), else the state. */
export function lieuAide(r: Resultat, etat: string): string {
  const top = r.programmes.find((p) => !p.prixDepasse && r.total > 0 && (p.montant ?? 0) === r.total)?.aide;
  if (top?.lieu) return top.lieu;
  if (!top || top.level === 'state' || !top.area) return `in ${etat}`;
  return `if you live in ${top.area.replace(/^City (and County )?of /, '').replace(/ \(.*\)$/, '')}, ${etat}`;
}
