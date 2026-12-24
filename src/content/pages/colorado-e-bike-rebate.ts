import { defineGuide } from '../../lib/guide-types';
import { aide, usd0, lienAide, statut, remise, tableApres } from '../../lib/blocs';
import { hausseFaite, montant, standardAu } from '../../lib/engine/aides';

const C = () => aide('co-tax-credit');
const V = () => aide('co-ceo-rebate');
const D = () => aide('co-denver');

export default defineGuide({
  id: 'colorado-e-bike-rebate', group: 'argent', order: 2,
  related: ['denver-e-bike-rebate', 'e-bike-rebates', 'etat-co', 'electric-cargo-bike'],
  outil: { kind: 'aides', etat: 'CO' },
  en: {
    slug: 'colorado-e-bike-rebate', nav: 'Colorado rebate', card: 'Discount at the register for everyone, voucher by lottery for lower incomes',
    title: 'Colorado E-Bike Rebate 2026-2027: Tax Credit and Voucher',
    description: 'Colorado e-bike rebate: $225 off at the shop in 2026 and $450 from January 1, 2027, plus a voucher of $1,000 or more by lottery. Dates, rules and net prices.',
    h1: 'Colorado e-bike rebate: the tax credit discount and the state voucher',
    intro: () => `The Colorado e-bike rebate is two separate programs: ${hausseFaite(C()) ? `${usd0(standardAu(C()))} off at the register for any resident since January 1, 2027 (${usd0(C().amountStandard)} in 2026)` : `${usd0(C().amountStandard)} off at the register for any resident, rising to ${usd0(C().hausse!.montant)} on January 1, 2027`}, and an income-qualified voucher of ${usd0(V().amountIncomeQualified)} or more drawn by lottery.`,
    resume: (h) => `Colorado helps e-bike buyers in two ways, and they can be used together. The first is the e-bike tax credit, which works as a discount: a participating shop takes ${usd0(standardAu(C()))} off the price, and claims a credit from the state itself. There is no income limit and nothing to file. ${hausseFaite(C()) ? `For a purchase made by December 31, 2026, the discount was ${usd0(C().amountStandard)}.` : `For a purchase on or after January 1, 2027, the discount becomes ${usd0(C().hausse!.montant)}.`} The second is the state’s e-bike rebate, a voucher of ${usd0(V().amountIncomeQualified)}, plus ${usd0(V().amountCargoExtra)} for a cargo or adaptive bike, for households under 80% of the county median income or enrolled in programs such as SNAP or LEAP. You register during a one-week window, winners are drawn at random, and the voucher must be used within 60 days. The next two windows are January 11 to 18 and March 15 to 22, 2027. Neither program pays for a bike you have already bought. Both were read on the Colorado Energy Office’s pages on ${h.date(C().readOn)}.`,
    faqs: () => [
      { q: 'Is the Colorado e-bike tax credit something I claim on my tax return?', a: `No. You get the money at the counter: a participating retailer takes ${usd0(C().amountStandard)} off the price in 2026, then claims a ${usd0(250)} credit for itself. What you need is proof of a physical Colorado address dated within three months, such as a driver’s license or a utility bill. If the shop does not take part, there is no later claim to make, so ask before you pay.` },
      { q: 'Should I wait until 2027 to buy an e-bike in Colorado?', a: hausseFaite(C()) ? `The higher discount is here: ${usd0(standardAu(C()))} at participating retailers since January 1, 2027, against ${usd0(C().amountStandard)} for a purchase made in 2026. The limit is one discount per resident per calendar year.` : `If you can wait a few weeks, the discount doubles: ${usd0(C().amountStandard)} in December 2026, ${usd0(C().hausse!.montant)} from January 1, 2027, both at participating retailers. A holiday sale can outweigh that difference, so compare the final price on both dates. The limit is one discount per resident per calendar year.` },
      { q: 'How do I apply for the income-qualified Colorado voucher?', a: 'Create an account on the state portal and register while a window is open: January 11 to 18 or March 15 to 22, 2027, from 11 a.m. on the first day to noon on the last. Winners are told by email that evening and have one week to upload proof of address and income. Order of registration does not matter, since the draw is random.' },
      { q: 'Can I stack the Denver rebate with the Colorado programs?', a: `With the tax credit discount, yes: the shop combines Denver’s ${usd0(D().amountIncomeQualified)} and the state’s ${usd0(standardAu(C()))}. With the state voucher, no: the Energy Office says a voucher cannot be combined with a local program such as Denver’s on the same bike. The voucher and the tax credit can be used together if the shop takes part in both.` },
      { q: 'Which e-bikes are excluded?', a: `For both programs the bike must be new, have working pedals and a motor of 750 W or less, and be certified to UL 2849 or EN 15194. The voucher adds limits: ${usd0(V().priceCap)} at most for a standard bike, and no full-suspension mountain bike. A cargo bike has no price limit but needs an extended frame rated for at least 100 lb of load.` },
    ],
    body: (h) => `
<h2>Colorado e-bike rebate: the two programs side by side</h2>
${h.table(['', 'Tax credit discount', 'Income-qualified voucher'], [
  ['Status', statut(C()), statut(V())],
  ['Amount', hausseFaite(C()) ? `${usd0(standardAu(C()))} since January 1, 2027; ${usd0(C().amountStandard)} in 2026` : `${usd0(C().amountStandard)}; ${usd0(C().hausse!.montant)} from January 1, 2027`, `${usd0(V().amountIncomeQualified)}, plus ${usd0(V().amountCargoExtra)} for a cargo or adaptive bike`],
  ['Income limit', 'None', 'Under 80% of the county median, or enrolled in a listed program'],
  ['How you get it', 'Off the price at a participating shop', 'Registration, lottery, documents, then the shop'],
  ['How often', 'Once per calendar year', 'Once in a lifetime'],
  ['Price limit', 'None', `${usd0(V().priceCap)} for a standard bike, none for a cargo bike`],
  ['Official page', lienAide(C(), 'Colorado Energy Office'), lienAide(V(), 'Colorado Energy Office')],
], `Read on ${h.date(C().readOn)}.`, ['l', 'l', 'l'])}
<h2>What bikes cost after the Colorado discount</h2>
<p>The table takes the prices on this site and removes the tax credit discount in 2026, then in 2027, and the voucher alone. It rests on three assumptions: the shop takes part, the model is accepted, and the price is the same on the day you buy. Several of these brands sell mostly online, and an online order earns the discount only if that retailer is registered in Colorado.</p>
${tableApres(h, [
  { titre: 'After credit, 2026', calc: (m, cargo) => montant(C(), m.priceUsd!, false, cargo, '2026-12-31') },
  { titre: 'After credit, 2027', calc: () => C().hausse!.montant },
  { titre: 'After voucher', calc: (m, cargo) => (m.slug === 'specialized-turbo-levo-4-alloy' ? null : remise('co-ceo-rebate', true)(m, cargo)) },
], (m) => (m.motorW ?? 0) <= 750, 'Before sales tax, which is due on the full price. Voucher column: income-qualified winners only.')}
<h2>When buying in two steps makes sense</h2>
<p>A household under the income limit has a choice. It can buy now with ${usd0(standardAu(C()))} off, or wait for the January draw with no promise of being picked. Because the state does not repay earlier purchases, buying first closes the door for that bike. A reasonable order is to register in January, wait a week for the answer, and buy with the ${usd0(C().hausse!.montant)} discount if the draw goes against you. Someone who wins and finds a shop in both programs could take ${usd0(V().amountIncomeQualified! + C().hausse!.montant)} off a standard bike in 2027.</p>
<h2>What the shop will check</h2>
<ol><li>Your address. A license, a bill, a bank statement or a lease is accepted; the tax credit asks for a document from the last three months.</li><li>The certification mark. UL 2849 covers the bike’s whole electrical system. EN 15194 is the European equivalent and is accepted too.</li><li>The motor rating. The limit is 750 W. Bikes with an “off-road” mode beyond the three classes are left out since August 2025.</li><li>For the voucher, the code sent after the state has approved your documents, and the 60-day deadline.</li></ol>
<p>The Energy Office publishes lists of participating retailers for each program and warns that the tax credit list is self-reported. A phone call settles it faster than a map.</p>
<h2>Sales tax, shipping and assembly</h2>
<p>Neither program covers sales tax. It is worked out on the listed price, before the rebate, so a ${usd0(2000)} bike is taxed as a ${usd0(2000)} bike. Shipping and assembly are also outside the voucher. Budget for a helmet and a lock separately. If you still need to spread what is left, the ${h.a('e-bike-financing', 'payment calculator')} shows the monthly figure and the interest.</p>
<h2>Other help in Colorado</h2>
<p>${h.a('denver-e-bike-rebate', 'Denver’s own voucher')} is fully claimed for 2026 and keeps a waiting list. The City of Boulder ran a round in 2024; we found no later one. Local utilities and counties open and close small programs during the year, so ask yours. For what you may ride once you own the bike, see the ${h.a('etat-co', 'Colorado e-bike rules')}.</p>`,
  },
});
