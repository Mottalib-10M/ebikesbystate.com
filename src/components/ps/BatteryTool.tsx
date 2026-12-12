/**
 * E-bike battery: what one full charge and one mile cost, and how far the maker says it goes, from its watt-hours.
 * Engine: `coutCharge`, `coutMile` in lib/engine/couts.ts; model figures from data/modeles.json.
 */
import { useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { coutCharge, coutMile, DEFAUTS } from '../../lib/engine/couts';
import { MODELES, modele as fiche, nomModele } from '../../lib/engine/modeles';
import { P } from '../../lib/engine/params';

interface Props { id: string; lang?: 'en'; modele?: string; commuteHref: string }
const EX = P.exemple.valeurs;
const usd2 = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const avecBatterie = MODELES.filter((m) => m.batteryWh);

export default function BatteryTool({ id, modele: slugPage, commuteHref }: Props) {
  const m0 = slugPage ? fiche(slugPage) : undefined;
  const [slug, setSlug] = useState<string>(slugPage ?? '');
  const [wh, setWh] = useState<number>(m0?.batteryWh ?? EX.wh);
  const [range, setRange] = useState<number>(m0?.rangeMaxMi ?? EX.rangeMi);
  const [kwh, setKwh] = useState<number>(DEFAUTS.centsKwh);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  const choisir = (s: string) => { toucher('bike'); setSlug(s); const m = fiche(s); if (m?.batteryWh) setWh(m.batteryWh); if (m?.rangeMaxMi) setRange(m.rangeMaxMi); };
  const charge = coutCharge(wh, kwh);
  const mile = coutMile(wh, range, kwh);
  const form = (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      {!slugPage && <SelectField className="sm:col-span-2" id={`${id}-bike`} label="Fill in from a bike (optional)" value={slug} onChange={choisir} options={[{ value: '', label: 'My own figures' }, ...avecBatterie.map((m) => ({ value: m.slug, label: `${nomModele(m)} · ${m.batteryWh} Wh` }))]} />}
      <NumberField id={`${id}-wh`} label="Battery capacity" value={wh} onChange={(x) => { toucher('wh'); setWh(x); }} max={5000} unit="Wh" help="Volts × amp-hours: 48 V × 14 Ah = 672 Wh." />
      <NumberField id={`${id}-range`} label="Range on one charge" value={range} onChange={(x) => { toucher('range'); setRange(x); }} max={300} unit="mi" help="The maker’s figure is set at low assist on flat ground." />
      <NumberField id={`${id}-kwh`} label="Electricity price" value={kwh} decimals={2} onChange={(x) => { toucher('kwh'); setKwh(x); }} max={100} unit="¢/kWh" help={`U.S. home average, ${P.electricite.periode} (EIA). Your bill shows yours.`} />
    </div>
  );
  const result = wh > 0 ? (
    <>
      <Head label="One full charge from empty" value={usd2(charge)} sub={range > 0 ? `${(wh / range).toFixed(1)} Wh per mile at that range.` : undefined} />
      <Rows rows={[
        ['Per mile', range > 0 ? `${(mile * 100).toFixed(2)}¢` : 'Enter a range'],
        ['Per 1,000 miles', range > 0 ? usd2(mile * 1000) : '–'],
        ['Charges for 1,000 miles', range > 0 ? `${Math.ceil(1000 / range)}` : '–'],
      ]} />
      <EtapeSuivante texte="Electricity is the small line: the bike’s price spread over its life weighs far more." lien={['Compare a commute with the car', commuteHref]} />
      <Note>Losses in the charger are not added, so the real figure is a little higher. Nothing you type is sent anywhere.</Note>
    </>
  ) : <><p className="text-sm font-medium text-navy-700">Battery</p><p data-attente className="mt-1 text-lg font-semibold text-navy-900">Enter the battery’s watt-hours.</p></>;
  return <Shell id={id} lang="en" form={form} result={result} exemple={{ touched, suppose: m0 ? `Figures of the ${nomModele(m0)}, as its maker states them` : `Example: a ${EX.wh} Wh battery rated for ${EX.rangeMi} miles`, champs: [...(!slugPage ? [{ options: avecBatterie, choisir: 'bike' }] : []), {}, {}, {}] }} />;
}
