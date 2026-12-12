/**
 * « Which class is my e-bike? »: top assisted speed, throttle, motor watts (and optionally the state, whose ceilings
 * can differ) → class 1, 2, 3 or outside the classes. Engine: `classer` in lib/engine/regles.ts.
 */
import { useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { ETATS, etat as fiche, classer } from '../../lib/engine/regles';
import { P } from '../../lib/engine/params';

interface Props { id: string; lang?: 'en'; pages: Record<string, string> }
const EX = P.exemple.valeurs;

export default function ClassTool({ id, pages }: Props) {
  const [assist, setAssist] = useState<number>(20);
  const [gaz, setGaz] = useState<string>('yes');
  const [gazMph, setGazMph] = useState<number>(20);
  const [watts, setWatts] = useState<number>(500);
  const [etat, setEtat] = useState<string>('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  const e = etat ? fiche(etat) : undefined;
  const c = classer({ assistMph: assist, throttle: gaz === 'yes', throttleMph: gaz === 'yes' ? gazMph : 0, watts }, e);
  const form = (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <NumberField id={`${id}-assist`} label="Top speed with motor help" value={assist} onChange={(x) => { toucher('assist'); setAssist(x); }} max={60} unit="mph" help="On the spec sheet: « top assisted speed »." />
      <NumberField id={`${id}-watts`} label="Motor power, continuous" value={watts} onChange={(x) => { toucher('watts'); setWatts(x); }} max={5000} unit="W" help="The nominal figure, not the « peak »." />
      <Toggle id={`${id}-throttle`} label="Has a throttle?" value={gaz} onChange={(x) => { toucher('throttle'); setGaz(x); }} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} />
      {gaz === 'yes' && <NumberField id={`${id}-tmph`} label="Top speed on throttle alone" value={gazMph} onChange={(x) => { toucher('tmph'); setGazMph(x); }} max={60} unit="mph" />}
      <SelectField className="sm:col-span-2" id={`${id}-state`} label="State (optional: a few set other ceilings)" value={etat} onChange={(x) => { setEtat(x); }} options={[{ value: '', label: 'No state: federal and model-law ceilings' }, ...ETATS.map((s) => ({ value: s.code, label: s.name }))]} />
    </div>
  );
  const valeur = c.classe ? `Class ${c.classe}` : 'Outside the classes';
  const lien = c.classe === 3 ? ['Where a class 3 may ride', pages.c3] : c.classe === 2 ? ['Where a class 2 may ride', pages.c2] : c.classe === 1 ? ['Rules for your state', pages.home] : null;
  const result = (
    <>
      <Head label={e ? `In ${e.name}` : 'Under the three-class model'} value={valeur} sub={c.pourquoi} />
      <Rows rows={[
        ['Motor ceiling used', `${e?.maxWatts ?? P.federal.watts} W`],
        ['Class 1 and 2 cut-off', `${e?.class1Mph ?? P.federal.mph} mph`],
        ['Class 3 cut-off', `${e?.class3Mph ?? 28} mph`],
      ]} />
      <EtapeSuivante texte={c.classe ? 'Check that the label on the frame shows the same class: the label is what an officer reads.' : 'Ask the seller whether the bike has a setting that keeps it inside the e-bike limits.'} lien={lien as [string, string] | undefined} />
      <Note>Figures as the maker states them. Nothing you type is sent anywhere.</Note>
    </>
  );
  return <Shell id={id} lang="en" form={form} result={result} exemple={{ touched, suppose: `Example: a ${EX.classe === 2 ? 'class 2' : 'typical'} bike with a 500 W motor and a throttle`, champs: [{}, {}, { options: ['no', 'yes'] }, ...(gaz === 'yes' ? [{}] : []), { options: ETATS, choisir: 'state' }] }} />;
}
