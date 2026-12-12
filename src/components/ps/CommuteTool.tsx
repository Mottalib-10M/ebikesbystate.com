/**
 * E-bike commute against the same miles by car: electricity (EIA average) + the bike's price spread over the years kept,
 * against the IRS business rate per mile. Engine: `trajet` in lib/engine/couts.ts.
 */
import { useState } from 'react';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { REPLI, Chevron } from '../calc/MiniSim';
import { trajet, DEFAUTS } from '../../lib/engine/couts';
import { whMileMedian } from '../../lib/engine/modeles';
import { P } from '../../lib/engine/params';

interface Props { id: string; lang?: 'en'; aidesHref: string; methodHref?: string }
const EX = P.exemple.valeurs;
const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function CommuteTool({ id, aidesHref, methodHref }: Props) {
  const med = Math.round(whMileMedian() * 10) / 10 || EX.whMile;
  const [miles, setMiles] = useState<number>(EX.milesAller);
  const [jours, setJours] = useState<number>(EX.jours);
  const [prix, setPrix] = useState<number>(EX.prixVelo);
  const [ans, setAns] = useState<number>(EX.ans);
  const [kwh, setKwh] = useState<number>(DEFAUTS.centsKwh);
  const [voiture, setVoiture] = useState<number>(DEFAUTS.centsMileVoiture);
  const [whMile, setWhMile] = useState<number>(med);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  const r = trajet({ milesAller: miles, jours, semaines: EX.semaines, whMile, centsKwh: kwh, prixVelo: prix, ans, centsMileVoiture: voiture });
  const form = (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <NumberField id={`${id}-miles`} label="Commute, one way" value={miles} decimals={1} onChange={(x) => { toucher('miles'); setMiles(x); }} max={60} unit="mi" />
      <NumberField id={`${id}-days`} label="Days a week by e-bike" value={jours} onChange={(x) => { toucher('days'); setJours(Math.min(7, x)); }} max={7} unit="days" help={`Counted over ${EX.semaines} weeks a year.`} />
      <NumberField id={`${id}-price`} label="Bike price" value={prix} onChange={(x) => { toucher('price'); setPrix(x); }} max={20000} unit="$" />
      <NumberField id={`${id}-years`} label="Years you keep it" value={ans} onChange={(x) => { toucher('years'); setAns(x); }} max={20} unit="yrs" />
      <details className="group sm:col-span-2">
        <summary className={REPLI}>Change the prices used (optional)<Chevron /></summary>
        <div className="mt-3 grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <NumberField id={`${id}-kwh`} label="Electricity" value={kwh} decimals={2} onChange={(x) => { toucher('kwh'); setKwh(x); }} max={100} unit="¢/kWh" help={`U.S. home average, ${P.electricite.periode} (EIA).`} />
          <NumberField id={`${id}-car`} label="Car, all costs per mile" value={voiture} decimals={1} onChange={(x) => { toucher('car'); setVoiture(x); }} max={300} unit="¢/mi" help="IRS business rate since July 1, 2026." />
          <NumberField id={`${id}-whm`} label="E-bike energy use" value={whMile} decimals={1} onChange={(x) => { toucher('whm'); setWhMile(x); }} max={100} unit="Wh/mi" help="Median of the bikes on this site, from their makers’ range claims." />
        </div>
      </details>
    </div>
  );
  const gagne = r.ecartAn >= 0;
  const result = r.milesAn > 0 ? (
    <>
      <Head label={gagne ? 'Saved each year against driving the same miles' : 'Extra cost each year against driving'} value={usd(Math.abs(r.ecartAn))} sub={`${r.milesAn.toLocaleString('en-US')} miles a year by e-bike instead of by car.`} />
      <Rows rows={[
        ['Electricity for the e-bike', usd(r.electriciteAn)],
        ['Bike price, spread over the years kept', usd(r.veloParAn)],
        ['Same miles by car at the IRS rate', usd(r.voitureAn)],
        [`Gap over ${ans} ${ans === 1 ? 'year' : 'years'}`, usd(r.ecartTotal), true],
        ['Bike paid back after', r.amortiMois === null ? 'Never at these figures' : `${Math.ceil(r.amortiMois)} ${Math.ceil(r.amortiMois) === 1 ? 'month' : 'months'}`],
      ]} />
      <EtapeSuivante texte="A state or city rebate shortens the payback." lien={['See the rebates open now', aidesHref]} />
      <Note>The IRS rate prices fuel, wear, insurance and depreciation of a car; if the car stays in the driveway anyway, only its fuel is saved. E-bike repairs, tires and a replacement battery are not counted. {methodHref ? <a href={methodHref} className="underline">How it is computed</a> : null}</Note>
    </>
  ) : <><p className="text-sm font-medium text-navy-700">Your commute</p><p data-attente className="mt-1 text-lg font-semibold text-navy-900">Enter the one-way distance and the days a week.</p></>;
  return <Shell id={id} lang="en" form={form} result={result} exemple={{ touched, suppose: P.exemple.description.en, champs: [{}, {}, {}, {}] }} />;
}
