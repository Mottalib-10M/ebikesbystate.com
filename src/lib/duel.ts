/**
 * Two bikes side by side: table, verdict and « for whom », all deduced from the makers' figures (data/modeles.json).
 * Used by the written duels (build) and by « Make your own duel » (browser), so both always say the same thing.
 * A figure a maker does not publish reads « not published », and a criterion missing on either side is never decided.
 */
import { classeModele, classeParVitesse, enOffre, nomModele, tarif, type Modele } from './engine/modeles';
import { ETATS } from './engine/regles';
import { coutCharge } from './engine/couts';
import { P } from './engine/params';

export const NP = 'not published';
const n0 = (x: number, d = 0) => x.toLocaleString('en-US', { maximumFractionDigits: d });
export const usdExact = (n: number | null) => (n === null ? NP : n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }));
export const usdRond = (n: number | null) => (n === null ? NP : `$${n0(Math.round(n))}`);

/** « $1,099 (sale) »: an offer is always named as one next to its price. */
export const prixAffiche = (m: Modele) => `${usdRond(m.priceUsd)}${enOffre(m) ? ' (sale)' : ''}`;
/** Class in two words, for cards and tables. */
export function classeCourte(m: Modele): string {
  const c = classeModele(m);
  // Help stops at 20 mph and no word on a throttle: class 1 without one, class 2 with one, never class 3.
  if (c.inconnu) return m.topAssistMph !== null && m.topAssistMph <= 20 ? 'Class 1 or 2' : 'Not stated';
  if (!c.classe) return 'None';
  return c.mixte ? 'Class 2/3' : `Class ${c.classe}`;
}
/** The three figures of a card (never more): price, class, then weight, else claimed range, else battery. */
export function chiffresCarte(m: Modele): Array<[string, string]> {
  const tiers: [string, string] = m.weightLb ? [`${n0(m.weightLb)} lb`, 'weight'] : m.rangeMaxMi ? [`${n0(m.rangeMaxMi)} mi`, 'range'] : m.batteryWh ? [`${n0(m.batteryWh)} Wh`, 'battery'] : ['–', 'weight not published'];
  return [[usdRond(m.priceUsd), enOffre(m) ? 'sale price' : 'maker’s price'], [classeCourte(m), 'class'], tiers];
}

/** The six key figures beside the photo of a sheet. */
export const enBref = (m: Modele): Array<[string, string]> => [chiffresCarte(m)[0], chiffresCarte(m)[1], [m.weightLb ? `${n0(m.weightLb)} lb` : NP, 'weight'], [m.batteryWh ? `${n0(m.batteryWh)} Wh` : NP, 'battery'], [m.rangeMaxMi ? `${n0(m.rangeMaxMi)} mi` : NP, 'top claimed range'], [m.topAssistMph ? `${m.topAssistMph} mph` : NP, 'help stops at']];

/** What the rider, passengers and bags may weigh together: the maker’s payload, else its total limit minus the bike. */
export const charge = (m: Modele): number | null => m.payloadLb ?? (m.grossLb && m.weightLb ? Math.round(m.grossLb - m.weightLb) : null);

/** Table rows: [label, bike A, bike B]. */
export function lignes(a: Modele, b: Modele): Array<[string, string, string]> {
  const r = (l: string, f: (m: Modele) => string | null): [string, string, string] => [l, f(a) ?? NP, f(b) ?? NP];
  return [
    r('Price on the maker’s US site', (m) => `${usdExact(m.priceUsd)}${m.offre ? ', sale price' : enOffre(m) ? `, on sale; regular ${usdExact(m.listPriceUsd)}` : ''}`),
    r('Class', (m) => { const c = classeModele(m); return c.inconnu ? `${NP}: read the frame label` : c.classe ? (c.mixte ? 'Class 2, with a class 3 setting' : `Class ${c.classe}`) : 'outside the three classes'; }),
    r('Motor', (m) => [m.motorW ? `${n0(m.motorW)} W` : null, m.motorType].filter(Boolean).join(', ') || null),
    r('Throttle', (m) => (m.throttle === null ? null : m.throttle ? 'Yes' : 'No')),
    r('Top assisted speed', (m) => (m.topAssistMph ? `${n0(m.topAssistMph)} mph` : null)),
    r('Battery', (m) => (m.batteryWh ? `${n0(m.batteryWh, 1)} Wh` : null)),
    r('Claimed range', (m) => (m.rangeMi ? `${m.rangeMi}${/mi/.test(m.rangeMi) ? '' : ' miles'}` : null)),
    r('One full charge', (m) => (m.batteryWh ? `${n0(coutCharge(m.batteryWh, P.electricite.centsKwh) * 100, 1)}¢ at the U.S. average price` : null)),
    r('Weight', (m) => (m.weightLb ? `${n0(m.weightLb, 1)} lb` : null)),
    ...(a.nbPassagers || b.nbPassagers ? [r('Passengers, per the maker', (m) => (m.nbPassagers ? n0(m.nbPassagers) : null))] : []),
    r('Maximum load, rider included', (m) => { const c = charge(m); return c === null ? null : `${n0(c)} lb${m.payloadLb ? '' : ' (limit minus the bike)'}`; }),
    ...(a.rackLb || b.rackLb ? [r('Rear rack limit', (m) => (m.rackLb ? `${n0(m.rackLb)} lb` : null))] : []),
    ...(a.grossLb || b.grossLb ? [r('Total limit, bike included', (m) => (m.grossLb ? `${n0(m.grossLb)} lb` : null))] : []),
    r('Wheels and tires', (m) => m.wheel),
    r('Frame', (m) => (m.frame ? `${m.frame}${m.folding ? ', folds' : ''}` : null)),
  ];
}

interface Critere { titre: string; v: (m: Modele) => number | null; petit: boolean; dire: (g: Modele, p: Modele) => string; court: (d: number) => string; pour: (g: Modele) => string }
/** Under this gap (share of the larger figure) two bikes are « close »: no winner, no advice. */
export const ECART_NET = 0.15;
/** Advice must hold on its own, not only against the other bike: 65 lb is not « easy on stairs », 400 Wh is not « far ». */
export const PORTABLE_LB = 45, LONGUE_WH = 700;
const CRITERES: Critere[] = [
  { titre: 'Price', v: tarif, petit: true, dire: (g, p) => `regular prices: ${usdExact(tarif(g))} against ${usdExact(tarif(p))}`, court: (d) => `${usdRond(d)} less`, pour: () => 'you want to spend less' },
  { titre: 'Passengers', v: (m) => m.nbPassagers ?? null, petit: false, dire: (g, p) => `the maker lists it for ${g.nbPassagers}, against ${p.nbPassagers}`, court: (d) => `${n0(d)} more`, pour: (g) => `you carry ${g.nbPassagers === 2 ? 'two children' : 'a passenger'}` },
  { titre: 'Weight', v: (m) => m.weightLb, petit: true, dire: (g, p) => `${n0(g.weightLb!, 1)} lb against ${n0(p.weightLb!, 1)} lb${g.weightLb! <= PORTABLE_LB ? ', which counts on stairs and on a car rack' : '; it is still a heavy bike to lift'}`, court: (d) => `${n0(d, 1)} lb lighter`, pour: (g) => (g.weightLb! <= PORTABLE_LB ? 'you carry the bike up stairs or load it on a car' : 'you want the one that is easier to push and park') },
  { titre: 'Battery', v: (m) => m.batteryWh, petit: false, dire: (g, p) => `${n0(g.batteryWh!)} Wh against ${n0(p.batteryWh!)} Wh; watt-hours compare better than range claims`, court: (d) => `${n0(d)} Wh more`, pour: (g) => (g.batteryWh! >= LONGUE_WH ? 'you ride far between charges' : 'you want to charge less often') },
  { titre: 'Maximum load', v: charge, petit: false, dire: (g, p) => `${n0(charge(g)!)} lb against ${n0(charge(p)!)} lb, rider included`, court: (d) => `${n0(d)} lb more`, pour: () => 'you carry children, cargo or a heavier rider' },
];
/** `gagnant` is null when the two figures are within ECART_NET of each other. */
export interface Point { titre: string; gagnant: Modele | null; court: string; phrase: string; pour: string }
/** Criteria the figures decide, in a fixed order. A missing figure gives no point. */
export function points(a: Modele, b: Modele): Point[] {
  const out: Point[] = [];
  for (const c of CRITERES) {
    const x = c.v(a), y = c.v(b);
    if (x === null || y === null) continue;
    const g = (x <= y) === c.petit ? a : b, p = g === a ? b : a, d = Math.abs(x - y);
    const net = d / Math.max(x, y) >= ECART_NET;
    out.push({ titre: c.titre, gagnant: net ? g : null, court: net ? c.court(d) : 'close', phrase: d === 0 ? 'the two figures are the same' : c.dire(g, p), pour: c.titre === 'Battery' && (p.rangeMaxMi ?? 0) > (g.rangeMaxMi ?? 1e9) ? '' : c.pour(g) });
  }
  return out;
}
/** Criteria that cannot be decided because a maker publishes no figure. */
export const manquants = (a: Modele, b: Modele): string[] => CRITERES.filter((c) => c.titre !== 'Price' && c.titre !== 'Passengers' && (c.v(a) === null || c.v(b) === null)).map((c) => c.titre.toLowerCase());
/** No price gap when a maker shows a sale price alone: an offer is not set against a regular price. */
export const prixSansEcart = (a: Modele, b: Modele): string | null => {
  const o = [a, b].filter((m) => m.offre);
  return o.length ? `${o.map((m) => `the ${nomModele(m)} is shown at a sale price (${usdExact(m.priceUsd)}) with no regular price beside it`).join(', and ')}, so we give no price gap` : null;
};

/** A motor printed at exactly 750 W: the federal definition and the states do not draw the line the same way. No verdict. */
export const NOTE_750 = { avant: 'federal law defines the consumer e-bike with a motor of “less than 750 watts” (', source: '15 U.S.C. § 2085', url: (P.sources as Record<string, { url: string }>).usc_2085.url, apres: '). Some states, such as Colorado and Maryland, write 750 watts or less; others, such as Florida and Texas, write less than 750. Read the frame label and your state’s rule.' };
export const a750 = (m: Modele) => m.motorW === 750;
/** Throttle and top assisted speed, when both makers give both: what decides a ride in town. */
export function vitesseEtGaz(a: Modele, b: Modele): string | null {
  if ([a, b].some((m) => m.throttle === null || m.topAssistMph === null) || (a.throttle === b.throttle && a.topAssistMph === b.topAssistMph)) return null;
  return [a, b].map((m) => `the ${nomModele(m)} helps to ${m.topAssistMph} mph ${m.throttle ? 'and moves without pedaling' : 'and only while you pedal'}`).join('; ');
}
/** What the class of each bike changes for the rider, counted over the states of this site. */
export function regleDuel(a: Modele, b: Modele): string {
  const ca = classeModele(a), cb = classeModele(b);
  const inconnus = [ca.inconnu ? a : null, cb.inconnu ? b : null].filter((m): m is Modele => !!m);
  if (inconnus.length) {
    const dit = inconnus.filter((m) => m.topAssistMph !== null);
    if (inconnus.length === 2 && inconnus.every((m) => m.topAssistMph !== null && m.topAssistMph <= 20)) return `${a.brand === b.brand ? `${a.brand} prints no class for either bike` : 'Neither maker prints a class'}. Help stops at 20 mph on both, so each is class 1 without a throttle or class 2 with one, and no class 3 age or path rule applies. The label on the frame settles it.`;
    return `The maker’s page does not print the class of the ${inconnus.map(nomModele).join(' or the ')}.${dit.map((m) => ` ${nomModele(m)}: ${classeParVitesse(m)}.`).join('')} Read the label on the frame before you rely on a state rule.`;
  }
  const age = ETATS.filter((e) => e.class3MinAge !== null).length, voies = ETATS.filter((e) => e.class3OnPaths === 'no-unless-allowed').length;
  const trois = [a, b].filter((m) => classeModele(m).classe === 3);
  if (trois.length === 1) return `Only the ${nomModele(trois[0])} can be ridden as a class 3: that brings a minimum age in ${age} states and keeps it off bike paths, unless they are opened to it, in ${voies}.${classeModele(trois[0]).mixte ? ' Set to class 2, it follows the same rules as the other bike.' : ''}`;
  if (trois.length === 2) return `Both can be ridden as a class 3: a minimum age applies in ${age} states, and ${voies} keep class 3 off bike paths unless they are opened to it.`;
  if (ca.classe !== cb.classe) return `The ${nomModele(ca.classe === 2 ? a : b)} has a throttle (class 2), the ${nomModele(ca.classe === 2 ? b : a)} does not (class 1). Most states treat both like a bicycle; trails for class 1 only are the usual difference.`;
  return `Both are class ${ca.classe}: your state applies the same rules to the two bikes.`;
}
/** « For whom »: one sentence per bike, built only from the points it wins. */
export function pourQui(a: Modele, b: Modele): Array<[Modele, string]> {
  const pts = points(a, b);
  const phrase = (m: Modele) => { const deux = pts.some((p) => p.titre === 'Passengers' && p.gagnant === m); const g = pts.filter((p) => p.gagnant === m && p.pour && !(deux && p.titre === 'Maximum load')).map((p) => p.pour); return g.length ? `if ${g.length > 1 ? `${g.slice(0, -1).join(', ')} or ${g[g.length - 1]}` : g[0]}.` : 'no published figure puts it clearly ahead here: choose it for its type of frame, or after a test ride.'; };
  return [[a, phrase(a)], [b, phrase(b)]];
}
export const cleDuel = (x: string, y: string) => [x, y].sort().join('|');
