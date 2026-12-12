/**
 * Models compared: maker figures (data/modeles.json), filtered by budget, sorted, and checked against the reader's
 * state and age with the same rule engine as the checker (`verdict`, `classeModele`).
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Shell, Head, Note, EtapeSuivante } from '../calc/kit';
import { ETATS, etat as fiche, verdict } from '../../lib/engine/regles';
import { parCategorie, nomModele, classeModele, type Modele } from '../../lib/engine/modeles';
import { P } from '../../lib/engine/params';
import { CLE_ETAT } from './RulesTool';
import type { Categorie } from '../../lib/guide-types';

interface Props { id: string; lang?: 'en'; categorie?: Categorie; triDefaut?: Tri; fiches: Record<string, string>; titre: string }
const EX = P.exemple.valeurs;
type Tri = 'price' | 'weight' | 'battery' | 'range';
const usd = (n: number | null) => (n === null ? 'not shown' : n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }));
const TRIS: Array<{ value: Tri; label: string }> = [{ value: 'price', label: 'Lowest price first' }, { value: 'weight', label: 'Lightest first' }, { value: 'battery', label: 'Biggest battery first' }, { value: 'range', label: 'Longest claimed range first' }];
const cle = (m: Modele, t: Tri) => (t === 'price' ? m.priceUsd ?? 1e9 : t === 'weight' ? m.weightLb ?? 1e9 : t === 'battery' ? -(m.batteryWh ?? 0) : -(m.rangeMaxMi ?? 0));

export default function ModelTable({ id, categorie, triDefaut = 'price', fiches, titre }: Props) {
  const tous = parCategorie(categorie);
  const plafondDefaut = Math.max(EX.prixVelo, Math.min(...tous.map((m) => m.priceUsd ?? 1e9)));
  const [budget, setBudget] = useState<number>(plafondDefaut);
  const [tri, setTri] = useState<Tri>(triDefaut);
  const [etat, setEtat] = useState<string>('');
  const [age, setAge] = useState<number>(EX.age);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  useEffect(() => { let mem: string | null = null; try { mem = localStorage.getItem(CLE_ETAT); } catch { /* storage blocked */ } if (mem && fiche(mem)) setEtat(mem); }, []);
  const e = etat ? fiche(etat) : undefined;
  const dedans = tous.filter((m) => m.priceUsd !== null && m.priceUsd <= budget).sort((a, b) => cle(a, tri) - cle(b, tri));
  const pourVous = (m: Modele) => {
    const c = classeModele(m, e);
    if (!c.classe) return c.inconnu ? 'Class not published by the maker: read the frame label' : 'Not an e-bike under the law';
    if (!e) return `Class ${c.classe}${c.mixte ? ' (throttle)' : ''}`;
    const v = verdict(e, c.classe, age);
    return `${v.reponse}${c.mixte ? '; or ride it as class 2' : ''}`;
  };
  const form = (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <NumberField id={`${id}-budget`} label="Most you want to spend" value={budget} onChange={(x) => { toucher('budget'); setBudget(x); }} max={20000} unit="$" />
      <SelectField id={`${id}-sort`} label="Order" value={tri} onChange={(x) => { toucher('sort'); setTri(x as Tri); }} options={TRIS} />
      <SelectField id={`${id}-state`} label="Your state (to check each bike)" value={etat} onChange={(x) => { setEtat(x); try { if (x) localStorage.setItem(CLE_ETAT, x); } catch { /* storage blocked */ } }} options={[{ value: '', label: 'Choose your state' }, ...ETATS.map((s) => ({ value: s.code, label: s.name }))]} />
      <NumberField id={`${id}-age`} label="Rider’s age" value={age} onChange={(x) => { toucher('age'); setAge(x); }} max={110} unit="yrs" />
    </div>
  );
  const result = (
    <>
      <Head label={`${titre} at ${usd(budget)} or less`} value={`${dedans.length} of ${tous.length} ${tous.length === 1 ? 'bike' : 'bikes'}`} sub={dedans.length ? `From ${usd(Math.min(...dedans.map((m) => m.priceUsd ?? 0)))}, maker’s list prices.` : `The cheapest here costs ${usd(Math.min(...tous.map((m) => m.priceUsd ?? 1e9)))}.`} />
      {dedans.length > 0 && <ol className="mt-3 space-y-2 text-sm">
        {dedans.map((m) => (
          <li key={m.slug} className="rounded-lg border border-navy-200 bg-white p-3">
            <a href={fiches[m.slug]} className="font-semibold text-accent-700 underline">{nomModele(m)}</a> <span className="tabular-nums text-navy-900">{usd(m.priceUsd)}</span>
            <p className="text-navy-800">{[m.batteryWh ? `${m.batteryWh} Wh` : null, m.rangeMi ? `${m.rangeMi} mi claimed` : null, m.weightLb ? `${m.weightLb} lb` : null].filter(Boolean).join(' · ')}</p>
            <p className="text-navy-900">{e ? `${e.name}, age ${age}: ` : ''}{pourVous(m)}</p>
          </li>
        ))}
      </ol>}
      <EtapeSuivante texte={e ? 'Open a bike’s page for its full figures, photo and the rule it falls under in each state.' : 'Choose your state: each bike is then checked against its rules for your age.'} />
      <Note>Prices and figures read on each maker’s page; prices move often. We sell none of these bikes.</Note>
    </>
  );
  return <Shell id={id} lang="en" form={form} result={result} exemple={{ touched, suppose: `Example: a budget of ${usd(plafondDefaut)}, rider aged ${EX.age}`, champs: [{}, { options: TRIS }, { options: ETATS, choisir: 'state' }, {}] }} />;
}
