import { defineGuide } from '../../lib/guide-types';
import { mensualite } from '../../lib/engine/couts';
import { MODELES, nomModele } from '../../lib/engine/modeles';
import { aide, usd0 } from '../../lib/blocs';

const c = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const cout = (p: number, apr: number, n: number) => mensualite(p, apr, n) * n - p;
const exemples = () => ['rad-radrunner-plus', 'trek-verve-plus-2-lowstep', 'specialized-haul-st', 'tern-gsd-s10'].map((s) => MODELES.find((m) => m.slug === s)!);

export default defineGuide({
  id: 'e-bike-financing', group: 'argent', order: 7,
  related: ['e-bike-rebates', 'cheap-electric-bike', 'e-bike-vs-car-cost', 'e-bike-models-compared'],
  sources: ['fed_g19', 'reg_z', 'irs_15b'],
  outil: { kind: 'financement' },
  en: {
    slug: 'electric-bike-financing', nav: 'E-bike financing', card: 'Monthly payment, total interest, and the trap in “no interest if paid in full”',
    title: 'Electric Bike Financing 2026: Monthly Payment Calculator',
    description: 'Electric bike financing in 2026: work out the monthly payment and total interest, compare a loan with a card, and read deferred interest and rent-to-own offers.',
    h1: 'Electric bike financing: monthly payment and what it really costs',
    intro: () => 'Electric bike financing spreads a price over months and adds interest to it. Enter the price, what you can put down and the rate you are offered to see both.',
    resume: (h) => `An example: on ${c(1500)} borrowed over 24 months, the average personal loan rate published by the Federal Reserve, ${h.P.credit.pret24}% in ${h.P.credit.periode}, means about ${c(mensualite(1500, h.P.credit.pret24, 24))} a month and ${c(cout(1500, h.P.credit.pret24, 24))} of interest. At the average rate on credit cards that carry a balance, ${h.P.credit.carte}%, the same bike costs ${c(cout(1500, h.P.credit.carte, 24))} of interest. Those are averages: your own rate depends on your credit, the lender and the shop’s partner. Three offers are common at checkout. An installment loan has a fixed rate and an end date. A store card may say “no interest if paid in full”, which is not the same as 0%: federal rules call it deferred interest, and the charges you avoided come back if a balance is left on the last day. Rent-to-own and lease-to-own plans often need no credit check, and the number to ask for is the total of all payments. In every case, compare totals, not monthly figures, and take any rebate off the price before you borrow.`,
    faqs: (h) => [
      { q: 'Can I finance an electric bike with no credit check?', a: 'Some shops offer lease-to-own or rent-to-own plans that do not rest on a credit score. You pay for the use of the bike and own it only at the end, or when you exercise a buyout. Before signing, ask for three numbers in writing: the cash price, the total of all payments, and the buyout price after 90 days. The gap between the first two is what the plan costs.' },
      { q: 'What does “no interest if paid in full within 12 months” mean?', a: 'It is deferred interest. Regulation Z defines it as finance charges that build up and are waived only if you pay the whole balance by a set date. Leave a few dollars unpaid on that date and you can owe the charges for the entire period. Divide the price by the number of months, pay that amount each month, and set the last payment two weeks early.' },
      { q: 'Is a personal loan cheaper than a credit card for an e-bike?', a: `On average, yes. In ${h.P.credit.periode} the Federal Reserve gave ${h.P.credit.pret24}% for a 24-month personal loan and ${h.P.credit.carte}% for card accounts that were charged interest. On ${c(2400)} over two years that is ${c(cout(2400, h.P.credit.pret24, 24))} of interest against ${c(cout(2400, h.P.credit.carte, 24))}. A card paid off within its billing cycle costs nothing, which beats both.` },
      { q: 'Can my employer pay for my e-bike tax-free?', a: 'Not through the old federal bicycle benefit. IRS Publication 15-B states that P.L. 119-21 permanently ended the exclusion for bicycle commuting reimbursements for tax years beginning after 2025. An employer may still give money toward a bike, but the IRS treats it as wages. A state or city rebate is a separate matter: see the rebate page for what is open.' },
      { q: 'Should I use a rebate as the down payment?', a: 'Only if the program pays at the register. Several refund you after the purchase, against a receipt, so you need the full price first and the refund can then pay down the loan. Others ask you to be selected before you buy. The rebate checker on this site names the order for each program.' },
    ],
    body: (h) => `
<h2>Electric bike financing on real prices</h2>
<p>Regular or current prices from the makers’ US pages, borrowed in full over 24 months, before sales tax.</p>
${h.table(['Bike', 'Price', `Monthly at ${h.P.credit.pret24}%`, 'Interest', `Interest at ${h.P.credit.carte}%`], exemples().map((m) => [nomModele(m), usd0(m.priceUsd), c(mensualite(m.priceUsd!, h.P.credit.pret24, 24)), c(cout(m.priceUsd!, h.P.credit.pret24, 24)), c(cout(m.priceUsd!, h.P.credit.carte, 24))]), `Rates: Federal Reserve G.19 averages, ${h.P.credit.periode}. Your offer will differ.`, ['l', 'r', 'r', 'r', 'r'])}
<h2>Read the offer in this order</h2>
<p>Start with the APR, the yearly cost with fees included. Two lenders can quote the same interest rate and very different APRs because one adds an origination fee. Then the number of payments: a longer plan lowers the monthly figure and raises the total. Then the penalty for paying early, if there is one; a loan you can clear ahead of time is worth more than a slightly cheaper one you cannot. Last, what happens when a payment is late. Put the four answers side by side before you look at the bike again.</p>
<p>Watch the length against the life of the parts. A battery ages with use and time. If the plan runs for four or five years, you may be paying for the bike and for a new battery in the same year. Two years is a reasonable ceiling for a bike under ${usd0(2000)}; cargo bikes that replace a car can justify more.</p>
<h2>Deferred interest, with numbers</h2>
<p>Take a ${c(1800)} bike on a 12-month “no interest if paid in full” plan. Paying ${c(150)} a month clears it on time and costs nothing. Paying ${c(120)} a month leaves ${c(360)} at the end of the year, and the plan can then bill the interest built up since the first day. Federal advertising rules require the words “if paid in full” next to “no interest”, with the length of the period. When you see them, you are looking at deferred interest, not at a 0% loan. A true 0% installment loan has no such clause: ask the seller which of the two it is.</p>
<h2>Renting to own, and leasing</h2>
<p>These plans suit someone who needs a bike for work next week and cannot get a loan. They are also the most expensive route when the plan runs to its end. Read who repairs the bike, who bears a theft, and whether missed payments mean losing the bike and the money already paid. If you can wait, a used bike bought with cash, or a cheaper new one, often costs less than the plan on a better model. The ${h.a('cheap-electric-bike', 'low-priced bikes page')} shows what that money buys.</p>
<h2>Lower the amount before you borrow</h2>
<p>A rebate works twice: it cuts the price and the interest on it. Austin Energy pays up to ${usd0(aide('tx-austin-energy').amountStandard)} by price band, Washington ${usd0(aide('wa-wsdot').amountStandard)} by selection, and several cities pay more to households under an income limit. Check the ${h.a('e-bike-rebates', 'rebate where you live')} first, then come back with the lower figure. If the bike replaces part of your driving, the ${h.a('e-bike-vs-car-cost', 'commute calculator')} tells you after how many months it has paid for itself, a better yardstick for the length of a loan than the longest term the shop offers.</p>`,
  },
});
