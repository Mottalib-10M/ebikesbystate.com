/** Strengths and weaknesses of one bike: its rank among the bikes of this site, on figures only (top or bottom third). */
import { MODELES, whParMile, type Modele } from './engine/modeles';
import { usdExact } from './duel';
const n = (x: number, d = 0) => x.toLocaleString('en-US', { maximumFractionDigits: d });
const K: Array<{ l: string; v: (m: Modele) => number | null; petit: boolean; f: (m: Modele) => string }> = [
  { l: 'Price', v: (m) => m.priceUsd, petit: true, f: (m) => usdExact(m.priceUsd) },
  { l: 'Weight', v: (m) => m.weightLb, petit: true, f: (m) => `${n(m.weightLb!, 1)} lb` },
  { l: 'Battery', v: (m) => m.batteryWh, petit: false, f: (m) => `${n(m.batteryWh!)} Wh` },
  { l: 'Maximum load', v: (m) => m.payloadLb, petit: false, f: (m) => `${n(m.payloadLb!)} lb` },
  { l: 'Battery per claimed mile', v: whParMile, petit: false, f: (m) => `${n(whParMile(m)!, 1)} Wh behind each claimed mile: ${whParMile(m)! >= 15 ? 'a cautious claim' : 'an optimistic claim'}` },
];
export function forces(m: Modele): { plus: string[]; moins: string[]; absents: string[] } {
  const plus: string[] = [], moins: string[] = [], absents: string[] = [];
  for (const k of K) {
    const x = k.v(m);
    if (x === null) { if (k.v !== whParMile) absents.push(k.l.toLowerCase()); continue; }
    const tous = MODELES.map(k.v).filter((y): y is number => y !== null), t = tous.length;
    const rang = 1 + tous.filter((y) => (k.petit ? y < x : y > x)).length;
    if (t < 6) continue;
    if (rang <= Math.ceil(t / 3)) plus.push(`${k.l}: ${k.f(m)}, rank ${rang} of ${t} bikes`);
    else if (rang > t - Math.ceil(t / 3)) moins.push(`${k.l}: ${k.f(m)}, rank ${rang} of ${t} bikes`);
  }
  return { plus, moins, absents };
}
