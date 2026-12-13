/**
 * Two bikes side by side: table, verdict and « for whom », all deduced from the makers' figures (data/modeles.json).
 * Used by the written duels (build) and by « Make your own duel » (browser), so both always say the same thing.
 * A figure a maker does not publish reads « not published », and a criterion missing on either side is never decided.
 */
import { classeModele, classeParVitesse, nomModele, type Modele } from './engine/modeles';
import { ETATS } from './engine/regles';
import { coutCharge } from './engine/couts';
import { P } from './engine/params';

export const NP = 'not published';
const n0 = (x: number, d = 0) => x.toLocaleString('en-US', { maximumFractionDigits: d });
export const usdExact = (n: number | null) => (n === null ? NP : n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }));
export const usdRond = (n: number | null) => (n === null ? NP : `$${n0(Math.round(n))}`);

/** Class in two words, for cards and tables. */
export function classeCourte(m: Modele): string {
  const c = classeModele(m);
  if (c.inconnu) return 'On label';
  if (!c.classe) return 'None';
  return c.mixte ? 'Class 2/3' : `Class ${c.classe}`;
}
/** The three figures of a card (never more): price, class, then weight, else claimed range, else battery. */
export function chiffresCarte(m: Modele): Array<[string, string]> {
  const tiers: [string, string] = m.weightLb ? [`${n0(m.weightLb)} lb`, 'weight'] : m.rangeMaxMi ? [`${n0(m.rangeMaxMi)} mi`, 'claimed range'] : m.batteryWh ? [`${n0(m.batteryWh)} Wh`, 'battery'] : ['–', 'weight not published'];
  return [[usdRond(m.priceUsd), 'maker’s price'], [classeCourte(m), 'class'], tiers];
}

/** Table rows: [label, bike A, bike B]. */
export function lignes(a: Modele, b: Modele): Array<[string, string, string]> {
  const r = (l: string, f: (m: Modele) => string | null): [string, string, string] => [l, f(a) ?? NP, f(b) ?? NP];
  return [
    r('Price on the maker’s US site', (m) => usdExact(m.priceUsd)),
    r('Class', (m) => { const c = classeModele(m); return c.inconnu ? `${NP}: read the frame label` : c.classe ? (c.mixte ? 'Class 2, with a class 3 setting' : `Class ${c.classe}`) : 'outside the three classes'; }),
    r('Motor', (m) => [m.motorW ? `${n0(m.motorW)} W` : null, m.motorType].filter(Boolean).join(', ') || null),
    r('Throttle', (m) => (m.throttle === null ? null : m.throttle ? 'Yes' : 'No')),
    r('Top assisted speed', (m) => (m.topAssistMph ? `${n0(m.topAssistMph)} mph` : null)),
    r('Battery', (m) => (m.batteryWh ? `${n0(m.batteryWh, 1)} Wh` : null)),
    r('Claimed range', (m) => (m.rangeMi ? `${m.rangeMi}${/mi/.test(m.rangeMi) ? '' : ' miles'}` : null)),
    r('One full charge', (m) => (m.batteryWh ? `${n0(coutCharge(m.batteryWh, P.electricite.centsKwh) * 100, 1)}¢ at the U.S. average price` : null)),
    r('Weight', (m) => (m.weightLb ? `${n0(m.weightLb, 1)} lb` : null)),
    r('Maximum load', (m) => (m.payloadLb ? `${n0(m.payloadLb)} lb` : null)),
    ...(a.grossLb || b.grossLb ? [r('Total limit, bike included', (m) => (m.grossLb ? `${n0(m.grossLb)} lb` : null))] : []),
    r('Wheels and tires', (m) => m.wheel),
    r('Frame', (m) => (m.frame ? `${m.frame}${m.folding ? ', folds' : ''}` : null)),
  ];
}

interface Critere { titre: string; v: (m: Modele) => number | null; petit: boolean; seuil: number; dire: (g: Modele, p: Modele, d: number) => string; court: (d: number, g: Modele) => string; pour: string }
const CRITERES: Critere[] = [
  { titre: 'Price', v: (m) => m.priceUsd, petit: true, seuil: 1, dire: (g, p, d) => `the ${nomModele(g)} costs ${usdRond(d)} less (${usdExact(g.priceUsd)} against ${usdExact(p.priceUsd)})`, court: (d) => `${usdRond(d)} less`, pour: 'you want to spend less' },
  { titre: 'Weight', v: (m) => m.weightLb, petit: true, seuil: 0.5, dire: (g, p, d) => `the ${nomModele(g)} is ${n0(d, 1)} lb lighter (${n0(g.weightLb!, 1)} lb against ${n0(p.weightLb!, 1)} lb), which counts on stairs and on a car rack`, court: (d) => `${n0(d, 1)} lb lighter`, pour: 'you carry the bike up stairs or load it on a car' },
  { titre: 'Battery', v: (m) => m.batteryWh, petit: false, seuil: 5, dire: (g, p, d) => `the ${nomModele(g)} holds ${n0(d)} Wh more (${n0(g.batteryWh!)} Wh against ${n0(p.batteryWh!)} Wh); watt-hours compare better than range claims`, court: (d) => `${n0(d)} Wh more`, pour: 'you ride far between charges' },
  { titre: 'Maximum load', v: (m) => m.payloadLb, petit: false, seuil: 1, dire: (g, p, d) => `the ${nomModele(g)} is rated for ${n0(d)} lb more (${n0(g.payloadLb!)} lb against ${n0(p.payloadLb!)} lb, rider included)`, court: (d) => `${n0(d)} lb more`, pour: 'you carry children, cargo or a heavier rider' },
];
export interface Point { titre: string; gagnant: Modele; court: string; phrase: string; pour: string }
/** Criteria the figures decide, in a fixed order. A tie or a missing figure gives no point. */
export function points(a: Modele, b: Modele): Point[] {
  const out: Point[] = [];
  for (const c of CRITERES) {
    const x = c.v(a), y = c.v(b);
    if (x === null || y === null || Math.abs(x - y) < c.seuil) continue;
    const g = (x < y) === c.petit ? a : b, p = g === a ? b : a, d = Math.abs(x - y);
    out.push({ titre: c.titre, gagnant: g, court: c.court(d, g), phrase: c.dire(g, p, d), pour: c.pour });
  }
  return out;
}
/** Criteria that cannot be decided because a maker publishes no figure. */
export const manquants = (a: Modele, b: Modele): string[] => CRITERES.filter((c) => c.v(a) === null || c.v(b) === null).map((c) => c.titre.toLowerCase());

/** What the class of each bike changes for the rider, counted over the states of this site. */
export function regleDuel(a: Modele, b: Modele): string {
  const ca = classeModele(a), cb = classeModele(b);
  const inconnus = [ca.inconnu ? a : null, cb.inconnu ? b : null].filter((m): m is Modele => !!m);
  if (inconnus.length) {
    const dit = inconnus.filter((m) => m.topAssistMph !== null);
    if (inconnus.length === 2 && inconnus.every((m) => m.topAssistMph !== null && m.topAssistMph <= 20)) return 'Neither maker prints a class. Help stops at 20 mph on both, so each is class 1 without a throttle or class 2 with one, and no class 3 age or path rule applies. The label on the frame settles it.';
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
  const phrase = (m: Modele) => { const g = pts.filter((p) => p.gagnant === m).map((p) => p.pour); return g.length ? `if ${g.length > 1 ? `${g.slice(0, -1).join(', ')} or ${g[g.length - 1]}` : g[0]}.` : 'no published figure puts it ahead here: choose it for its type of frame, or after a test ride.'; };
  return [[a, phrase(a)], [b, phrase(b)]];
}
export const cleDuel = (x: string, y: string) => [x, y].sort().join('|');
