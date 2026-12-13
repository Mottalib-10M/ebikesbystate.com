/**
 * « What may I ride here? »: state + rider's age + the bike's class (or a model sheet's bike) → the state rule applied.
 * Engine: lib/engine/regles.ts (`verdict` is the only place a rule is applied). First render: no state, no class, the
 * site's example age; the remembered state and the link are applied after mount (RECETTE §17.5).
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { REPLI, Chevron } from '../calc/MiniSim';
import { ETATS, etat as fiche, nomEtat, verdict, casque, type Classe } from '../../lib/engine/regles';
import { modele as ficheModele, nomModele, classeModele } from '../../lib/engine/modeles';
import { aidesEtat, actif } from '../../lib/engine/aides';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';

interface Props { id: string; lang?: 'en'; classe?: Classe; etat?: string; modele?: string; methodHref?: string;
  /** The page's own question: the answer in large type is about it (license, helmet or paths), the full rule below. */
  focus?: 'license' | 'helmet' | 'paths';
  /** Pages of the site: state code → path, and the rebates and class-finder pages. */
  pagesEtats: Record<string, string>; aidesHref: string; classesHref: string; classe2Href?: string }
const EX = P.exemple.valeurs;
export const CLE_ETAT = 'ebs-etat';
const CLASSES = [{ value: '1', label: 'Class 1' }, { value: '2', label: 'Class 2' }, { value: '3', label: 'Class 3' }];

export default function RulesTool({ id, classe: classePage, etat: etatPage, modele: slugModele, methodHref, focus, pagesEtats, aidesHref, classesHref, classe2Href = classesHref }: Props) {
  const m = slugModele ? ficheModele(slugModele) : undefined;
  const cm = m ? classeModele(m) : null;
  const [etat, setEtat] = useState<string>(etatPage ?? '');
  const [libre, setLibre] = useState(false);
  const [memo, setMemo] = useState<string>('');
  const [age, setAge] = useState<number>(EX.age);
  const [classe, setClasse] = useState<string>(classePage ? String(classePage) : cm?.mixte ? '2' : cm?.classe ? String(cm.classe) : '');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  useEffect(() => {
    const u = readParams(window.location.search);
    let mem: string | null = null;
    try { mem = localStorage.getItem(CLE_ETAT); } catch { /* storage blocked */ }
    if (mem && fiche(mem)) setMemo(mem);
    if (!etatPage) { const c = u.get('state') ?? mem; if (c && fiche(c)) setEtat(c); if (u.get('state')) toucher('state'); }
    const a = Number(u.get('age')); if (a > 0 && a < 120) setAge(a);
    const k = u.get('class'); if (!classePage && !m && k && ['1', '2', '3'].includes(k)) setClasse(k);
  }, []);
  useEffect(() => { updateURL({ state: etatPage && !libre ? undefined : etat || undefined, age: age !== EX.age ? age : undefined, class: classePage || m ? undefined : classe || undefined }); }, [etat, age, classe]);

  const choisirEtat = (x: string) => { toucher('state'); setEtat(x); try { if (x) { localStorage.setItem(CLE_ETAT, x); setMemo(x); } else { localStorage.removeItem(CLE_ETAT); setMemo(''); } } catch { /* storage blocked */ } };
  const oublier = () => { try { localStorage.removeItem(CLE_ETAT); } catch { /* storage blocked */ } setMemo(''); if (!etatPage) setEtat(''); };
  const e = etat ? fiche(etat) : undefined;
  const k = classe ? (Number(classe) as Classe) : null;
  const montrerSelect = !etatPage || libre;

  const form = (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      {montrerSelect
        ? <SelectField id={`${id}-state`} label="Your state" value={etat} onChange={choisirEtat} options={[{ value: '', label: 'Choose your state' }, ...ETATS.map((s) => ({ value: s.code, label: s.name }))]} />
        : <div className="sm:col-span-2 text-sm text-navy-800" data-fixe>Showing {nomEtat(etatPage!)} on this page. <button type="button" className="font-medium text-accent-700 underline" onClick={() => setLibre(true)}>Change</button>{memo && memo !== etatPage && <> · <button type="button" className="font-medium text-accent-700 underline" onClick={() => { setLibre(true); setEtat(memo); }}>Show your choice: {nomEtat(memo)}</button></>}</div>}
      <NumberField id={`${id}-age`} label="Rider’s age" value={age} onChange={(x) => { toucher('age'); setAge(x); }} max={110} unit="yrs" help="Age rules differ for class 3 and for helmets." />
      {m && cm?.inconnu && <p className="sm:col-span-2 text-sm text-navy-800" data-fixe>Bike: <strong>{nomModele(m)}</strong>. Its maker’s page does not give the class: choose the one on the frame label.</p>}
      {m && cm?.inconnu && <Toggle className="sm:col-span-2" id={`${id}-class`} label="Class on the frame label" value={classe} onChange={(x) => { toucher('class'); setClasse(x); }} options={CLASSES} />}
      {m && !cm?.inconnu
        ? <div className="sm:col-span-2 text-sm text-navy-800" data-fixe>Bike: <strong>{nomModele(m)}</strong>, {cm?.mixte ? `${classe === '3' ? 'ridden in its class 3 setting' : 'ridden as class 2, its other setting is class 3'}` : cm?.classe ? `class ${cm.classe}` : 'outside the classes'}, from its maker’s figures.{cm?.mixte && <> <button type="button" className="font-medium text-accent-700 underline" onClick={() => { toucher('class'); setClasse(classe === '3' ? '2' : '3'); }}>{classe === '3' ? 'Switch to its class 2 setting' : 'Switch to its class 3 setting'}</button></>}</div>
        : !m && !classePage && <Toggle className="sm:col-span-2" id={`${id}-class`} label="Your bike’s class (on the label near the pedals)" value={classe} onChange={(x) => { toucher('class'); setClasse(x); }} options={CLASSES} />}
      {(!m || cm?.inconnu) && !classePage && <p className="sm:col-span-2 -mt-3 text-sm text-navy-700">Class 1: pedal help only, to 20 mph. Class 2: has a throttle, to 20 mph. Class 3: pedal help to 28 mph. No label? <a href={classesHref} className="font-medium text-accent-700 underline">Find the class from the bike’s speed and motor</a>.</p>}
      {memo && !etatPage && <p className="sm:col-span-2 -mt-3 text-sm text-navy-700">Your state is remembered on this device. <button type="button" className="font-medium text-accent-700 underline" onClick={oublier}>Forget it</button></p>}
    </div>
  );

  let result;
  if (m && !cm?.classe && !cm?.inconnu) {
    result = (<><Head label={nomModele(m)} value="Not an e-bike under state law" sub={cm?.pourquoi} /><EtapeSuivante texte="Ask the seller for its moped or motorcycle papers before riding it on public roads." /></>);
  } else if (!e || !k) {
    result = (<><p className="text-sm font-medium text-navy-700">Your answer</p><p data-attente className="mt-1 text-lg font-semibold text-navy-900">{!e && !k ? 'Choose your state and your bike’s class.' : !e ? 'Choose your state.' : 'Choose your bike’s class.'}</p><Note>The answer uses the state’s own statute, read on {new Date(P.retrieved_at + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.</Note></>);
  } else {
    const v0 = verdict(e, k, age);
    const v = { ...v0 };
    if (focus) {
      const ligne = (l: string) => v0.lignes.find(([x]) => x === l)?.[1] ?? '';
      const lic = ligne('Driver’s license');
      if (focus === 'license') { const req = /^Required/.test(lic); v.reponse = req ? 'A license is required' : lic === 'Not required' ? 'No license needed' : 'License: not settled'; v.ton = lic === 'Not required' ? 'favorable' : 'attention'; }
      if (focus === 'helmet') { const c = casque(e, k, age); v.reponse = c.requis === true ? 'Helmet required' : c.requis === false ? 'No helmet required by state law' : 'Helmet rule not settled'; v.ton = c.requis === false ? 'favorable' : 'attention'; }
      if (focus === 'paths') { v.reponse = k === 3 && e.class3OnPaths === 'no-unless-allowed' ? 'Not on paths unless allowed' : e.class3OnPaths === null && !e.bikePaths ? 'Path rule not settled' : 'Paths: see the rule below'; v.ton = 'attention'; }
      const premier = focus === 'license' ? ['Driver’s license', 'Registration and plate', 'Insurance'] : focus === 'helmet' ? ['Helmet'] : ['Where you can ride', 'Sidewalks'];
      v.lignes = [...v0.lignes.filter(([l]) => premier.includes(l)), ...v0.lignes.filter(([l]) => !premier.includes(l))];
      if (v0.ton === 'defavorable') v.avertissements = [`${v0.reponse}.`, ...v0.avertissements];
    }
    const aides = aidesEtat(e.code).filter(actif);
    const page = pagesEtats[e.code];
    const ouvertsSurs = aides.filter((a) => a.status !== 'unclear');
    // After a « No », the next step is what the rider MAY ride at that age (testers of 2026-12-12), not a rebate.
    const permis = ([1, 2] as Classe[]).filter((c) => c !== k && verdict(e, c, age).ton !== 'defavorable');
    const ensuite = v0.ton === 'defavorable' && permis.length
      ? { texte: `At ${age} in ${e.name}, a class ${permis.join(' or class ')} e-bike is allowed${casque(e, permis[0], age).requis ? ', with a helmet' : ''}.`, lien: ['What a class 2 may do', classe2Href] as [string, string] }
      : ouvertsSurs.length
        ? { texte: `Rebates in ${e.name}: ${ouvertsSurs.map((a) => `${a.name}${a.area ? ` (${a.area} only)` : ''}`).join('; ')}.`, lien: ['See the amounts', aidesHref] as [string, string] }
        : aides.length ? { texte: `No ${e.name} rebate is confirmed open as of ${new Date(P.retrieved_at + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}: ${aides.map((a) => `${a.name}${a.area ? ` (${a.area})` : ''}, status not confirmed`).join('; ')}.`, lien: ['See the details', aidesHref] as [string, string] }
        : page && !etatPage ? { texte: e.registrationRequired ? `Register the bike before you ride it. Our ${e.name} page explains who must, and what changed recently.` : `${e.name}: the law, the exceptions and what changed recently.`, lien: [`Open the ${e.name} page`, page] as [string, string] }
          : { texte: aides.length ? `No ${e.name} rebate is confirmed open as of ${new Date(P.retrieved_at + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${aides.length ? `: ${aides.map((a) => `${a.name} (${a.area ?? e.name}), status not confirmed`).join('; ')}` : ''}.` : 'Before you buy or ride: check that the label on the frame shows the class, the top assisted speed and the motor’s power.' };
    const locales = ouvertsSurs.filter((a) => a.level !== 'state');
    const ligneAide = !ouvertsSurs.length ? `No rebate is open in ${e.name} right now${aides.length ? ` (not confirmed: ${aides.map((a) => a.area ?? a.name).join(', ')})` : ''}.`
      : locales.length === ouvertsSurs.length ? `No statewide rebate is open in ${e.name} right now; local only: ${locales.map((a) => `${a.name} (${a.area})`).join('; ')}.`
      : `Open in ${e.name}: ${ouvertsSurs.map((a) => a.name).join('; ')}.`;
    v.lignes = [...v.lignes, ['Rebates', ligneAide]];
    result = (
      <>
        <Head label={`${e.name}, rider aged ${age}`} value={`class ${k}${m ? ` · ${nomModele(m)}` : ''}`} reponse={v.reponse} ton={v0.neutre && !focus ? undefined : v.ton} sub={v0.neutre && !focus ? `At ${age}, nothing in the state text we read stops you riding a class ${k}. Cities and parks can add their own rules.` : undefined} verdict />
        {v.avertissements.map((a) => <p key={a} className="mt-2 text-sm text-navy-900">{a}</p>)}
        <Rows rows={v.lignes} />
        <EtapeSuivante {...ensuite} />
        {page && !etatPage && ensuite.lien?.[1] !== page && <p className="mt-2 text-sm"><a href={page} className="font-medium text-accent-700 underline">All {e.name} e-bike rules on one page</a></p>}
        <details data-details className="group mt-3 border-t border-navy-200 pt-3 text-sm">
          <summary className={REPLI}>Details and sources<Chevron /></summary>
          {e.bikePaths && <p className="mt-2 text-navy-800"><span className="font-semibold">Paths, as read: </span>{e.bikePaths}</p>}
          {e.sidewalks && <p className="mt-2 text-navy-800"><span className="font-semibold">Sidewalks, as read: </span>{e.sidewalks}</p>}
          <p className="mt-2 text-navy-800"><span className="font-semibold">Searched for age, helmet, license and insurance rules: </span>{e.lu}.</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-navy-800">
            {e.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="underline">{s.label}</a>, read on {new Date(s.readOn + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</li>)}
          </ul>
          <Note>A city, county or park can add rules on top of the state’s (sidewalks, trails). Nothing you type is sent anywhere. {methodHref ? <a href={methodHref} className="underline">How each state was read</a> : null}</Note>
        </details>
      </>
    );
  }
  const suppose = `Example for a rider aged ${EX.age}${etatPage ? ` in ${nomEtat(etatPage)}` : ''}`;
  const champs = [...(montrerSelect ? [{ options: ETATS, choisir: 'Choose your state' }] : []), {}, ...((!m && !classePage) || cm?.inconnu ? [{ options: CLASSES, choisir: 'class' }] : [])];
  // No example banner while the card only asks for a choice (tester 3, 2026-12-12): the example is shown with a result.
  return <Shell id={id} lang="en" form={form} result={result} exemple={e && k ? { touched, suppose, champs } : undefined} />;
}
