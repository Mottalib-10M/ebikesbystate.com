/**
 * Buying an e-bike over time: monthly payment and total cost of a loan, the same bike on a credit card, and what a
 * « no interest if paid in full » offer asks each month. Engine: `mensualite` in lib/engine/couts.ts; rates: Federal Reserve G.19.
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { mensualite } from '../../lib/engine/couts';
import { P } from '../../lib/engine/params';
import { readParams } from '../../lib/url-state';

const EX = P.exemple.valeurs;
const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function FinanceTool({ id, aidesHref }: { id: string; aidesHref: string }) {
  const [prix, setPrix] = useState<number>(EX.prixVelo);
  const [apport, setApport] = useState<number>(0);
  const [apr, setApr] = useState<number>(P.credit.pret24);
  const [mois, setMois] = useState<number>(24);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const toucher = (k: string) => setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  useEffect(() => { const u = readParams(window.location.search), px = Number(u.get('price')), ap = Number(u.get('down')); if (px > 0 && px <= 20000) { setPrix(px); toucher('price'); if (ap > 0 && ap < px) { setApport(ap); toucher('down'); } } }, []);
  const form = (
    <div className="grid gap-y-5">
      <NumberField id={`${id}-price`} label="Bike price, tax included" value={prix} onChange={(x) => { toucher('price'); setPrix(x); }} max={20000} unit="$" help="A price shown before tax? Add your local sales tax, or the payment will be too low." />
      <NumberField id={`${id}-down`} label="Down payment and rebate" value={apport} onChange={(x) => { toucher('down'); setApport(x); }} max={20000} unit="$" />
      <NumberField id={`${id}-apr`} label="APR of the offer" value={apr} decimals={2} onChange={(x) => { toucher('apr'); setApr(x); }} max={400} unit="%" help={`Average 24-month personal loan: ${P.credit.pret24}% (${P.credit.periode}). Type the one you are offered.`} />
      <NumberField id={`${id}-months`} label="Number of monthly payments" value={mois} onChange={(x) => { toucher('months'); setMois(Math.round(x)); }} max={84} unit="months" />
    </div>
  );
  const du = Math.max(0, prix - apport), m = mensualite(du, apr, mois), interets = m * mois - du, carte = mensualite(du, P.credit.carte, mois) * mois - du;
  const result = du > 0 && mois > 0 ? (
    <>
      <Head label={`Monthly payment over ${mois} ${mois === 1 ? 'month' : 'months'}`} value={usd(m)} sub={`You borrow ${usd(du)} and repay ${usd(m * mois)} in all.`} />
      <Rows rows={[
        ['Interest you pay', usd(interets), true],
        ['Cost of the bike with interest, money down or rebate included', usd(m * mois + apport)],
        [`Interest at the average card rate, ${P.credit.carte}%`, usd(carte)],
        [`Store offer “no interest if paid in full within ${mois} months”: pay at least this each month, or the interest comes back`, usd(du / mois)],
      ]} />
      <EtapeSuivante texte={apport > 0 ? `Your ${usd(apport)} is already counted. Ask the shop or lender for its APR and type it above.` : 'A rebate lowers the amount you borrow, so it saves interest too.'} lien={apport > 0 ? undefined : ['See the rebates where you live', aidesHref]} />
      <Note>Equal monthly payments, no fees counted. If the lender charges an origination fee, use the APR, not the interest rate: the APR includes it. Nothing you type is sent anywhere.</Note>
    </>
  ) : <><p className="text-sm font-medium text-navy-700">Your payment</p><p data-attente className="mt-1 text-lg font-semibold text-navy-900">Enter a price above the down payment and a number of months.</p></>;
  return <Shell id={id} lang="en" form={form} result={result} exemple={{ touched, suppose: `Example for a $${EX.prixVelo.toLocaleString('en-US')} bike paid over 24 months`, champs: [{}, {}, {}, {}] }} />;
}
