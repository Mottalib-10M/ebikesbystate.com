/** A duel's shared blocks (photos, table, verdict, for whom): drawn at build time in the written duels, in the browser in « Make your own duel ». */
import { enOffre, nomModele, type Modele } from '../../lib/engine/modeles';
import { classeCourte, lignes, manquants, NP, points, pourQui, prixSansEcart, regleDuel, usdRond, vitesseEtGaz } from '../../lib/duel';

export function Photos({ a, b, liens }: { a: Modele; b: Modele; liens: Record<string, string> }) {
  const fig = (m: Modele) => (
    <figure>
      <img src={m.photo.file} width={m.photo.width ?? 1000} height={m.photo.height ?? 667} alt={m.photo.alt} decoding="async" />
      <a href={liens[m.slug]} className="face-name">{nomModele(m)}</a>
      <p className="m-0 text-sm text-navy-800"><b className="text-base text-navy-900">{usdRond(m.priceUsd)}</b>{enOffre(m) ? ' sale price' : ''} · {classeCourte(m)}{m.weightLb ? ` · ${Math.round(m.weightLb)}\u00a0lb` : ''}</p>
      <figcaption className="text-xs text-navy-700">Photo: <a href={m.photo.sourcePage} rel="nofollow noopener" className="underline">{m.photo.author}</a>, <a href={m.photo.licenseUrl} rel="nofollow noopener" className="underline">{m.photo.license}</a>{m.photo.note ? `. ${m.photo.note}` : ''}</figcaption>
    </figure>
  );
  return <div className="face">{fig(a)}<span className="face-vs" aria-hidden="true">vs</span>{fig(b)}</div>;
}
export function Tableau({ a, b }: { a: Modele; b: Modele }) {
  return (
    <div className="rounded-lg border border-navy-300">
      <div className="grid grid-cols-2 gap-3 border-b-2 border-[#0A3161] bg-navy-50 px-3 py-2 text-sm font-bold text-navy-900"><span>{nomModele(a)}</span><span>{nomModele(b)}</span></div>
      {lignes(a, b).map(([l, x, y]) => (
        <div key={l} className="border-b border-navy-200 px-3 py-2 last:border-b-0">
          <p className="m-0 text-xs font-medium text-navy-700">{l}</p>
          <div className="grid grid-cols-2 gap-3 text-sm tabular-nums text-navy-900">{[x, y].map((v, i) => <span key={i} className={v.startsWith(NP) ? 'italic text-navy-700' : ''}>{v}</span>)}</div>
        </div>
      ))}
    </div>
  );
}
export function Verdict({ a, b }: { a: Modele; b: Modele }) {
  const pts = points(a, b), abs = manquants(a, b), offre = prixSansEcart(a, b), allure = vitesseEtGaz(a, b);
  return (
    <>
      <ul className="m-0 list-none space-y-2 p-0 text-base text-navy-900">
        {offre && <li className="border-l-4 border-[#0A3161] pl-3"><strong>Price:</strong> {offre}.</li>}
        {pts.map((p) => <li key={p.titre} className="border-l-4 border-[#0A3161] pl-3"><strong>{p.titre}, {p.court}{p.gagnant ? `: ${nomModele(p.gagnant)}` : ''}.</strong> {p.phrase[0].toUpperCase() + p.phrase.slice(1)}.</li>)}
        {allure && <li className="border-l-4 border-[#0A3161] pl-3"><strong>Speed and throttle:</strong> {allure}.</li>}
        <li className="border-l-4 border-[#0A3161] pl-3"><strong>Rules:</strong> {regleDuel(a, b)}</li>
      </ul>
      {abs.length > 0 && <p className="mt-2 text-sm text-navy-700">Not decided, because at least one maker publishes no figure: {abs.join(', ')}.</p>}
    </>
  );
}
/** From a duel to the two tools of the site: the rebate on each price, the rule of one's own state. */
export function Suites({ a, b, aides, loi }: { a: Modele; b: Modele; aides: string; loi: string }) {
  const cls = "font-semibold text-accent-700 underline";
  return <p className="mt-4 rounded-lg bg-[#EEF2F8] p-4 text-base text-navy-900"><strong>Does your state or city pay part of it?</strong> See the rebate on {[a, b].filter((m) => m.priceUsd).map((m, i) => <span key={m.slug}>{i > 0 && ' or '}<a className={cls} href={`${aides}?price=${Math.round(m.priceUsd!)}`}>the {nomModele(m)}, {usdRond(m.priceUsd)}</a></span>)}. Riding it: <a className={cls} href={loi}>the rule in your state</a>.</p>;
}
export function PourQui({ a, b }: { a: Modele; b: Modele }) {
  return <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">{pourQui(a, b).map(([m, t]) => <li key={m.slug} className="rounded-lg bg-[#EEF2F8] p-4 text-base text-navy-900"><strong className="block font-serif text-lg">{nomModele(m)}</strong>{t[0].toUpperCase() + t.slice(1)}</li>)}</ul>;
}
