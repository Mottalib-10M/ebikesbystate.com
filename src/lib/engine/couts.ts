/**
 * Running costs: charging an e-bike battery, and an e-bike commute against the same miles by car.
 * Electricity: EIA national average residential price; car: IRS business standard mileage rate (params-2026.json).
 * Both are defaults the reader can replace; nothing else is assumed (no maintenance or insurance guess).
 */
import { P } from './params';

/** Cost of one full charge, in dollars: battery Wh × price per kWh. Charger losses are not added (stated on the page). */
export const coutCharge = (wh: number, centsKwh: number) => (wh / 1000) * (centsKwh / 100);
/** Dollars per mile from a battery and the range its maker claims. */
export const coutMile = (wh: number, rangeMi: number, centsKwh: number) => (rangeMi > 0 ? coutCharge(wh, centsKwh) / rangeMi : 0);

export interface Trajet { milesAller: number; jours: number; semaines: number; whMile: number; centsKwh: number; prixVelo: number; ans: number; centsMileVoiture: number }
export interface ResultatTrajet { milesAn: number; electriciteAn: number; veloParAn: number; voitureAn: number; ecartAn: number; ecartTotal: number; amortiMois: number | null }
/**
 * Yearly cost of a round-trip commute by e-bike (electricity + bike price spread over `ans` years) against the same miles
 * at the IRS rate (which prices a car's fuel, wear, insurance and depreciation per mile).
 */
export function trajet(t: Trajet): ResultatTrajet {
  const milesAn = Math.max(0, t.milesAller) * 2 * Math.max(0, t.jours) * Math.max(0, t.semaines);
  const electriciteAn = milesAn * (t.whMile / 1000) * (t.centsKwh / 100);
  const veloParAn = t.ans > 0 ? t.prixVelo / t.ans : t.prixVelo;
  const voitureAn = milesAn * (t.centsMileVoiture / 100);
  const ecartAn = voitureAn - (electriciteAn + veloParAn);
  const gainMensuel = (voitureAn - electriciteAn) / 12;
  return { milesAn, electriciteAn, veloParAn, voitureAn, ecartAn, ecartTotal: ecartAn * Math.max(1, t.ans), amortiMois: gainMensuel > 0 ? t.prixVelo / gainMensuel : null };
}
/** Level monthly payment of a loan, `apr` in percent a year, over `mois` months. */
export function mensualite(montant: number, apr: number, mois: number): number {
  if (mois <= 0) return montant;
  const i = apr / 1200;
  return i === 0 ? montant / mois : (montant * i) / (1 - (1 + i) ** -mois);
}
export const DEFAUTS = { centsKwh: P.electricite.centsKwh, centsMileVoiture: P.irs.centsMile } as const;
