/** « Make your own duel »: pick two bikes, same table and verdict as the written duels. The pair is kept in the address (?a=…&b=…), the canonical has no parameter; a written duel on the same pair is linked. */
import { useEffect, useState } from 'react';
import { MODELES, modele, nomCourt, nomModele } from '../../lib/engine/modeles';
import { cleDuel } from '../../lib/duel';
import { readParams } from '../../lib/url-state';
import { Photos, PourQui, Suites, Tableau, Verdict } from './FaceAFace';

const LISTE = [...MODELES].sort((x, y) => nomModele(x).localeCompare(nomModele(y)));
const autre = (s: string) => MODELES.find((m) => m.slug !== s)!.slug;

export default function DuelTool({ id, liens, ecrits, aides, loi }: { id: string; aides: string; loi: string; liens: Record<string, string>; ecrits: Record<string, string> }) {
  const [pair, setPair] = useState<[string, string]>([MODELES[0].slug, MODELES[1].slug]);
  useEffect(() => {
    const u = readParams(window.location.search), a = u.get('a'), b = u.get('b');
    const x = a && modele(a) ? a : null, y = b && modele(b) && b !== x ? b : null;
    if (x || y) setPair([x ?? autre(y!), y ?? autre(x!)]);
  }, []);
  const choisir = (i: 0 | 1, s: string) => {
    const p: [string, string] = i === 0 ? [s, pair[1] === s ? pair[0] : pair[1]] : [pair[0] === s ? pair[1] : pair[0], s];
    setPair(p);
    history.replaceState(null, '', `${location.pathname}?a=${p[0]}&b=${p[1]}`);
  };
  const a = modele(pair[0])!, b = modele(pair[1])!, ecrit = ecrits[cleDuel(pair[0], pair[1])];
  const champ = (i: 0 | 1) => (
    <label className="block text-sm font-medium text-navy-900" htmlFor={`${id}-${i}`}>{i === 0 ? 'First bike' : 'Second bike'}
      <select id={`${id}-${i}`} className="pick mt-1 block" value={pair[i]} onChange={(e) => choisir(i, e.currentTarget.value)}>{LISTE.map((m) => <option key={m.slug} value={m.slug}>{nomCourt(m)}</option>)}</select>
    </label>
  );
  return (
    <div className="rounded-lg border-t-[6px] border-[#0A3161] bg-white p-4 text-navy-900 sm:p-5">
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Choose two bikes">{champ(0)}{champ(1)}</form>
      <div data-resultat aria-live="polite" className="mt-5">
        <Photos a={a} b={b} liens={liens} />
        {ecrit && <p className="mt-4 rounded-lg bg-[#EEF2F8] p-3 text-base">We wrote this duel in full: <a href={ecrit} className="font-semibold text-accent-700 underline">{nomModele(a)} and {nomModele(b)}, page in detail</a>.</p>}
        <h2 className="mb-3 mt-7 text-2xl font-bold">What the figures say</h2>
        <Verdict a={a} b={b} />
        <h2 className="mb-3 mt-7 text-2xl font-bold">For whom</h2>
        <PourQui a={a} b={b} />
        <Suites a={a} b={b} aides={aides} loi={loi} />
        <h2 className="mb-3 mt-7 text-2xl font-bold">Every published figure</h2>
        <Tableau a={a} b={b} />
      </div>
      <p className="mt-3 text-sm text-navy-800">The address of this page keeps your two bikes: copy it to share the duel.</p>
    </div>
  );
}
