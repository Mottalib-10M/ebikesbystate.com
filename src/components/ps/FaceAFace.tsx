/** A duel's shared blocks (photos, table, verdict, for whom): drawn at build time in the written duels, in the browser in « Make your own duel ». */
import { nomModele, type Modele } from '../../lib/engine/modeles';
import { chiffresCarte, lignes, manquants, NP, points, pourQui, a750, NOTE_750, prixSansEcart, regleDuel, usdRond, vitesseEtGaz } from '../../lib/duel';

export function Photos({ a, b, liens }: { a: Modele; b: Modele; liens: Record<string, string> }) {
  const fig = (m: Modele) => (
    <figure>
      <img src={m.photo.file} width={m.photo.width ?? 1000} height={m.photo.height ?? 667} alt={m.photo.alt} decoding="async" />
      <a href={liens[m.slug]} className="face-name">{nomModele(m)}</a>
      <div className="face-facts">{chiffresCarte(m).map(([v, l]) => <span key={l}><b>{v}</b>{l}</span>)}</div>
      <figcaption className="text-xs text-navy-700">Photo: <a href={m.photo.sourcePage} rel="nofollow noopener" className="underline">{m.photo.author}</a>, <a href={m.photo.licenseUrl} rel="nofollow noopener" className="underline">{m.photo.license}</a>{m.photo.note ? `. ${m.photo.note}` : ''}</figcaption>
    </figure>
  );
  return <div className="face">{fig(a)}<span className="face-vs" aria-hidden="true">vs</span>{fig(b)}</div>;
}
/** Symmetrical: one bike on each side, the label in the middle (above the two values on a phone, .versus in global.css). */
export function Tableau({ a, b }: { a: Modele; b: Modele }) {
  return (
    <div className="versus">
      <div className="versus-row versus-head"><span>{nomModele(a)}</span><span>{nomModele(b)}</span></div>
      {lignes(a, b).map(([l, x, y]) => (
        <div key={l} className="versus-row">
          <p>{l}</p>
          {[x, y].map((v, i) => <span key={i} className={v.startsWith(NP) ? 'versus-np' : ''}>{v}</span>)}
        </div>
      ))}
    </div>
  );
}
export function Verdict({ a, b }: { a: Modele; b: Modele }) {
  const pts = points(a, b), abs = manquants(a, b), offre = prixSansEcart(a, b), allure = vitesseEtGaz(a, b);
  return (
    <>
      <div className="verdict-tiles mb-4">{pts.map((p) => <div key={p.titre} className="rounded-lg bg-[#EEF2F8] p-4 text-center text-sm text-navy-900"><p className="m-0 font-medium text-navy-700">{p.titre}</p><p className="m-0 mt-1 font-serif text-lg font-bold leading-tight">{p.gagnant ? nomModele(p.gagnant) : 'Close'}</p>{p.gagnant && <p className="m-0 mt-1 font-semibold">{p.court}</p>}<p className="m-0 mt-1">{p.phrase[0].toUpperCase() + p.phrase.slice(1)}.</p></div>)}</div>
      <ul className="m-0 list-none space-y-2 p-0 text-base text-navy-900">
        {offre && <li className="border-l-4 border-[#0A3161] pl-3"><strong>Price:</strong> {offre}.</li>}
        {allure && <li className="border-l-4 border-[#0A3161] pl-3"><strong>Speed and throttle:</strong> {allure}.</li>}
        {[a, b].some(a750) && <li className="border-l-4 border-[#0A3161] pl-3"><strong>750 W motor ({[a, b].filter(a750).map(nomModele).join(' and ')}):</strong> {NOTE_750.avant}<a href={NOTE_750.url} target="_blank" rel="nofollow noopener noreferrer" className="text-accent-700 underline">{NOTE_750.source}</a>{NOTE_750.apres}</li>}
        <li className="border-l-4 border-[#0A3161] pl-3"><strong>Rules:</strong> {regleDuel(a, b)}</li>
      </ul>
      {abs.length > 0 && <p className="mt-2 text-sm text-navy-700">Not decided, because at least one maker publishes no figure: {abs.join(', ')}.</p>}
    </>
  );
}
/** From a duel to the two tools of the site: the rebate on each price, the rule of one's own state. */
export function Suites({ a, b, aides, loi }: { a: Modele; b: Modele; aides: string; loi: string }) {
  const cls = "font-semibold text-accent-700 underline";
  return <p className="mt-4 rounded-lg bg-[#EEF2F8] p-4 text-base text-navy-900"><strong>Does your state or city pay part of it?</strong> See the rebate on {[a, b].filter((m) => m.priceUsd).map((m, i) => <span key={m.slug}>{i > 0 && ' or '}<a className={cls} href={`${aides}?price=${Math.round(m.priceUsd!)}`}>the {nomModele(m)}, {usdRond(m.priceUsd)}</a></span>)}. License, helmet, age: <a className={cls} href={loi}>the rule in your state</a>.</p>;
}
/** `textes`: hand-written sentences of a written duel; without them, the automatic rule of « Make your own duel ». */
export function PourQui({ a, b, textes }: { a: Modele; b: Modele; textes?: [string, string] }) {
  return <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">{(textes ? [[a, textes[0]], [b, textes[1]]] as Array<[Modele, string]> : pourQui(a, b)).map(([m, t]) => <li key={m.slug} className="rounded-lg bg-[#EEF2F8] p-4 text-center text-base text-navy-900"><strong className="block font-serif text-lg">{nomModele(m)}</strong>{t[0].toUpperCase() + t.slice(1)}</li>)}</ul>;
}
