/**
 * « Which e-bike rebates can I get? »: state, bike price, income-qualified household, cargo bike → programs open, on a
 * waitlist or announced, with the amount for this price; closed programs listed as closed. Engine: lib/engine/aides.ts.
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Note, EtapeSuivante } from '../calc/kit';
import { ETATS, etat as fiche } from '../../lib/engine/regles';
import { actif, aidesEtat, aidesPour, AILLEURS, ensemble, lieuAide, STATUT, surSelection, type Aide } from '../../lib/engine/aides';
import { P } from '../../lib/engine/params';
import { CLE_ETAT } from './RulesTool';
import { readParams } from '../../lib/url-state';

interface Props { id: string; lang?: 'en'; etat?: string; financementHref: string }
/** Answers kept from one rebate page to the next, for this visit only. */
const CLE_REPONSES = 'ebs-aide';
const EX = P.exemple.valeurs;
const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const jour = (iso: string) => new Date(iso.length === 7 ? `${iso}-01T12:00:00Z` : `${iso}T12:00:00Z`).toLocaleDateString('en-US', iso.length === 7 ? { month: 'long', year: 'numeric' } : { month: 'long', day: 'numeric', year: 'numeric' });

/** The next step for the program that pays the most: what to do, at the register or on the program's page. */
function etape(a?: Aide): { texte: string; lien?: [string, string] } {
  if (!a) return { texte: 'No state or city program is open for now; programs reopen with new funding, so check again before a purchase.' };
  const h = a.howItWorks ?? '';
  // A lottery or sign-up comes first, whatever the shop step says (WSDOT: lottery, then a discount at the shop).
  if (surSelection(a)) return { texte: `${a.name}: apply on the ${a.admin} page${a.status === 'upcoming' && a.opens ? ' when it opens' : ''}${/lottery/i.test(`${h} ${a.statusDetail ?? ''}`) ? '; winners are drawn by lottery. Buy only once you are selected' : '. Buy only once you have the voucher'}, at a participating shop.`, lien: ['Open the official page', a.officialUrl] };
  if (/register|off the price/.test(h)) return { texte: `${a.name}: taken off the price at a participating shop, nothing to apply for first.`, lien: ['Participating shops', a.officialUrl] };
  if (/after purchase|check|within \d+ days/.test(h)) return { texte: `${a.name}: buy first, keep the dated receipt, then claim on the ${a.admin} page.`, lien: ['Open the official page', a.officialUrl] };
  return { texte: `${a.name}: apply on the ${a.admin} page${a.status === 'upcoming' && a.opens ? ` when it opens` : ''}, before you buy.`, lien: ['Open the official page', a.officialUrl] };
}

/** The program that needs no selection, for a reader who is not drawn or cannot wait. */
const secours = (a: Aide, m: number) => ` Not selected, or no time to wait? ${a.name}: ${usd(m)}${a.hausse && P.retrieved_at < a.hausse.le ? `, or ${usd(a.hausse.montant)} from ${jour(a.hausse.le)}` : ''}.`;
const quand = (a: Aide) => (a.status === 'waitlist' ? 'Waitlist only for now.' : `${/lottery/i.test(`${a.howItWorks} ${a.statusDetail}`) ? 'Not certain until you are selected in the lottery.' : 'You sign up first.'}${a.status === 'upcoming' && a.opens ? ` Sign-up opens ${jour(a.opens)}.` : ''}`);

export default function RebateTool({ id, etat: etatPage, financementHref }: Props) {
  const [etat, setEtat] = useState<string>(etatPage ?? '');
  const [prix, setPrix] = useState<number>(EX.prixVelo);
  const [modeste, setModeste] = useState<string>('');
  const [cargo, setCargo] = useState<string>('no');
  const [lieu, setLieu] = useState<string>('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  // State and price carried by a link from the home page or a bike sheet (?state=CO&price=1699).
  useEffect(() => {
    try {
      const v = JSON.parse(sessionStorage.getItem(CLE_REPONSES) ?? 'null') as { prix?: number; modeste?: string; cargo?: string; lieu?: string } | null;
      if (v?.prix && v.prix > 0 && v.prix <= 20000) { setPrix(v.prix); toucher('price'); }
      if (v?.modeste) { setModeste(v.modeste); toucher('income'); }
      if (v?.lieu) setLieu(v.lieu);
      if (v?.cargo === 'yes') { setCargo('yes'); toucher('cargo'); }
    } catch { /* storage blocked or unreadable */ }
  }, []);
  useEffect(() => { if (Object.keys(touched).some((k) => k !== 'state')) try { sessionStorage.setItem(CLE_REPONSES, JSON.stringify({ prix, modeste, cargo, lieu })); } catch { /* storage blocked */ } }, [touched, prix, modeste, cargo, lieu]);
  useEffect(() => { if (etatPage) return; const u = readParams(window.location.search); const px = Number(u.get('price')); if (px > 0 && px <= 20000) { setPrix(px); toucher('price'); } const st = u.get('state'); if (st && fiche(st)) { setEtat(st); toucher('state'); return; } let mem: string | null = null; try { mem = localStorage.getItem(CLE_ETAT); } catch { /* storage blocked */ } if (mem && fiche(mem)) setEtat(mem); }, []);
  const choisir = (x: string) => { toucher('state'); setEtat(x); setLieu(''); try { if (x) localStorage.setItem(CLE_ETAT, x); } catch { /* storage blocked */ } };
  const e = etat ? fiche(etat) : undefined;
  const locaux = etat ? aidesEtat(etat).filter((a) => actif(a) && a.level !== 'state') : [];
  const form = (
    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      {!etatPage && <SelectField id={`${id}-state`} label="Where you live" value={etat} onChange={choisir} options={[{ value: '', label: 'Choose your state' }, ...ETATS.map((s) => ({ value: s.code, label: s.name }))]} />}
      <NumberField id={`${id}-price`} label="Bike price before tax" value={prix} onChange={(x) => { toucher('price'); setPrix(x); }} max={20000} unit="$" />
      <Toggle id={`${id}-income`} label="Household income under the program’s limit? (Not sure? Each program’s limit is shown with the result)" value={modeste} onChange={(x) => { toucher('income'); setModeste(x); }} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }, { value: 'unsure', label: 'Not sure' }]} />
      <Toggle id={`${id}-cargo`} label="Cargo e-bike? (built to carry loads or a passenger)" value={cargo} onChange={(x) => { toucher('cargo'); setCargo(x); }} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} />
      {e && locaux.length > 0 && <SelectField id={`${id}-place`} label={`Where in ${e.name}? Some programs are local`} value={locaux.some((a) => a.id === lieu) || lieu === AILLEURS ? lieu : ''} onChange={setLieu} options={[{ value: '', label: 'Show every area' }, ...locaux.map((a) => ({ value: a.id, label: a.area ?? a.admin })), { value: AILLEURS, label: `Elsewhere in ${e.name}` }]} />}
    </div>
  );
  let result;
  if (!e) {
    result = <><p className="text-sm font-medium text-navy-700">Rebates where you live</p><p data-attente className="mt-1 text-lg font-semibold text-navy-900">Choose your state to see the programs.</p></>;
  } else {
    const r = aidesPour(e.code, prix, modeste === 'yes', cargo === 'yes', locaux.some((a) => a.id === lieu) || lieu === AILLEURS ? lieu : '');
    const ouverts = r.programmes;
    const tete = ouverts.find((p) => p.montant && !p.prixDepasse), choix = !!tete && surSelection(tete.aide);
    const sur = choix ? ouverts.find((p) => p.montant && !p.prixDepasse && p.aide.status === 'open' && !surSelection(p.aide) && (p.aide.level === 'state' || p.aide.id === lieu)) : undefined;
    const deux = tete?.montant ? ensemble(tete.aide, tete.montant, prix) : null;
    const apres = /after purchase/.test(tete?.aide.howItWorks ?? '');
    const suite = etape(tete?.aide ?? ouverts[0]?.aide);
    result = (
      <>
        <Head label={choix ? `${tete!.aide.name}, if you are selected, for a ${usd(prix)} bike` : `Your rebate ${lieuAide(r, e.name)} for a ${usd(prix)} bike`} value={r.total > 0 ? usd(r.total) : ouverts.length ? 'Amount not published' : 'No program open'} sub={r.total > 0 ? `${choix ? `${quand(tete!.aide)} ` : ''}Net cost after this rebate: about ${usd(Math.max(0, prix - r.total))} before sales tax.${cargo === 'yes' && tete?.aide.amountCargoExtra ? ` The amount includes ${usd(tete.aide.amountCargoExtra)} because it is a cargo bike.` : ''}${modeste === '' && tete?.aide.amountIncomeQualified ? ' No answer on income: this is the amount with no income test.' : ''}${modeste === 'unsure' ? ' This is the amount anyone eligible gets; with a low enough income you may get more, see each program.' : ''}${(() => { const h = ouverts.find((p) => p.aide.hausse && P.retrieved_at < p.aide.hausse.le && p.montant === r.total)?.aide.hausse; return h ? ` Buying on or after ${jour(h.le)}? This discount rises to ${usd(h.montant)} (net about ${usd(Math.max(0, prix - h.montant))}).` : ''; })()}` : ouverts.length ? undefined : `No rebate is open in ${e.name} right now; programs reopen with new funding, so check again before you buy.`} />
        <EtapeSuivante texte={`${suite.texte}${sur?.montant ? secours(sur.aide, sur.montant) : ''}`} lien={suite.lien} />
        {deux && <p className="mt-2 text-sm text-navy-900">{`Can be added to the ${deux.autre.name.replace(/ \(.*/, '')}, at a shop that takes part in both: ${usd(deux.total)} off in all, about ${usd(prix - deux.total)} left before sales tax.`}</p>}
        {r.total > 0 && <p className="mt-2 text-sm text-navy-900">{apres ? 'Paid after you buy: you need the full price first. ' : 'Need to spread the rest? '}<a data-lien-outil href={`${financementHref}?price=${prix}${apres ? '' : `&down=${r.total}`}`} className="font-medium text-accent-700 underline">See the monthly payment</a></p>}
        {ouverts.length > 0 && <ul data-programmes className="mt-3 space-y-3 text-sm">
          {ouverts.map(({ aide: a, montant, prixDepasse }) => (
            <li key={a.id} className="rounded-lg border border-navy-200 bg-white p-3">
              <div className="font-semibold text-navy-900">{a.name}</div>
              <div className="text-navy-800">{a.status === 'upcoming' && a.opens ? `Opens ${jour(a.opens)}` : `${STATUT[a.status]}${a.closes && a.status !== 'upcoming' ? `, until ${jour(a.closes)}` : ''}`}{a.area && !a.admin.includes(a.area) ? ` · ${a.area}` : ''} · {a.admin}</div>
              {a.statusDetail && a.statusDetail !== `${STATUT[a.status]}.` && !/^Open[,.]/.test(a.statusDetail) ? <div className="text-navy-800">{a.statusDetail}</div> : a.statusDetail && <div className="text-navy-800">{a.statusDetail.replace(/^Open[,.]\s*/, '')}</div>}
              {montant !== null && !prixDepasse && (() => { const iq = modeste === 'yes' && a.amountIncomeQualified !== null; const base = iq ? a.amountIncomeQualified! : a.amountStandard; const pct = iq && a.pctCapIQ ? a.pctCapIQ : a.pctCap; return base !== null && pct && montant < base ? <div className="text-navy-900">{`The program pays at most ${pct}% of the price: ${pct}% of ${usd(prix)} is ${usd(montant)}, under its ${usd(base)} cap.`}</div> : a.paliers ? <div className="text-navy-900">{`The amount rises with the bike’s price: ${a.paliers.map((b) => `${usd(modeste === 'yes' ? b.iq : b.std)} from ${usd(b.min)}`).join(', ')}.`}</div> : null; })()}
              <div className="mt-1 text-navy-900">{prixDepasse ? `Not for this bike: price cap ${usd(a.priceCap!)}.` : montant !== null ? `${usd(montant)} for this bike${a.howItWorks ? `, ${a.howItWorks}` : ''}.` : a.amountIncomeQualified !== null ? `Only for qualifying households: ${usd(a.amountIncomeQualified)}.` : 'Amount not published by the program.'}</div>
              {(a.amountStandard !== null && a.amountIncomeQualified !== null) && <div className="text-navy-800">{`${a.paliers ? 'At most ' : ''}${usd(a.amountStandard!)} for any eligible resident; ${a.paliers ? 'at most ' : ''}${usd(a.amountIncomeQualified!)} if the household qualifies`}.</div>}
              {a.incomeRule && <div className="text-navy-700">Income rule: {a.incomeRule}</div>}
              <a href={a.officialUrl} target="_blank" rel="nofollow noopener noreferrer" className="font-medium text-accent-700 underline">{a.status === 'waitlist' ? 'Official page, to join the waitlist' : 'Official page'}</a> <span className="text-navy-700">· read on {jour(a.readOn)}</span>
            </li>
          ))}
        </ul>}
        {r.clos.length > 0 && <p className="mt-3 text-sm text-navy-800"><span className="font-semibold">Closed or paused: </span>{r.clos.map((a) => a.name).join('; ')}.</p>}
        <Note>The large figure counts one program, not a sum: two add up only where the official pages say so, as each program’s line shows. A program listed may pay more if you qualify. Nothing you type is sent anywhere.</Note>
      </>
    );
  }
  return <Shell id={id} lang="en" form={form} result={result} exemple={!e ? undefined : { touched, suppose: `Example for a ${usd(EX.prixVelo)} bike`, champs: [...(!etatPage ? [{ options: ETATS, choisir: 'state' }] : []), {}, { options: ['no', 'yes'], choisir: 'income' }, { options: ['no', 'yes'] }] }} />;
}
