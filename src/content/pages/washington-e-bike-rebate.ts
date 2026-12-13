import { defineGuide } from '../../lib/guide-types';
import { aide, admis, usd0, lienAide, remise, tableApres } from '../../lib/blocs';

const W = () => aide('wa-wsdot');

export default defineGuide({
  id: 'washington-e-bike-rebate', group: 'argent', order: 4,
  related: ['e-bike-rebates', 'etat-wa', 'e-bike-financing', 'electric-cargo-bike'],
  outil: { kind: 'aides', etat: 'WA' },
  en: {
    slug: 'washington-e-bike-rebate', nav: 'Washington WE-Bike', card: 'One application, monthly draws until March 2027, and which brands are on the list',
    title: 'Washington E-Bike Rebate 2026: WE-Bike, $300 or $1,200',
    description: 'Washington e-bike rebate (WE-Bike): $300, or $1,200 under an income limit, with monthly draws until March 29, 2027. Who can apply, which bikes count, net price.',
    h1: 'Washington e-bike rebate: how WE-Bike works and what it takes off',
    intro: () => `The Washington e-bike rebate, called WE-Bike, is open until March 29, 2027. It takes ${usd0(W().amountStandard)} off a new e-bike, or ${usd0(W().amountIncomeQualified)} for households at or under 80% of their county’s median income. You apply first and buy after.`,
    resume: (h) => `WE-Bike is run by the Washington State Department of Transportation and paid for by the Climate Commitment Act. Anyone aged 16 or older who lives in the state can send one application, which stays in every monthly draw until it is picked or the money runs out. Draws fall on the second Monday; the next one is December 14, 2026. The program’s site, read on ${h.date(W().readOn)}, says that every applicant for the ${usd0(W().amountStandard)} rebate will be selected, and that a limited number of ${usd0(W().amountIncomeQualified)} rebates remain. The rebate comes off the price at a participating shop in Washington, in person. The bike must be new, class 1, 2 or 3, certified to UL 2849 and UL 2271, and on the program’s qualified list. Electric mountain bikes, used bikes and conversion kits do not count. If the bike costs less than the rebate, the rest can pay for a helmet, a lock, a child seat or delivery, but is never handed over in cash.`,
    faqs: () => [
      { q: 'Is the Washington e-bike rebate still open?', a: 'Yes. Applications run until March 29, 2027, with a draw on the second Monday of each month. In December 2026 the site said all $300 applicants would be selected and that a limited number of $1,200 rebates remained. People who applied in the 2025 pilot have to send a new application; the old one was not carried over.' },
      { q: 'What income qualifies for the $1,200 WE-Bike rebate?', a: 'Household income at or under 80% of the area median for your county and household size. The program’s eligibility page has a lookup by county. Proof can be the 2025 Form 1040, line 11, or current enrollment in SNAP, SSI, Medicaid, an income-based student loan plan or a property tax exemption program.' },
      { q: 'Can two people in the same home get a WE-Bike rebate?', a: 'Both can apply, but only one rebate is paid per tax household, and a household that received one in the past cannot receive another. Two rebates cannot be put on one bike either. Roommates who file taxes separately are separate households under that wording; ask the program if your case is unclear.' },
      { q: 'Can I use the Washington rebate at an online store?', a: 'Only a participating retailer can redeem it, and the program says rebates are redeemed in person at an approved shop in Washington that sells and services e-bikes. The bike must leave fully assembled. Delivery cost can be covered by what is left of the rebate.' },
    ],
    body: (h) => `
<h2>Washington e-bike rebate: the rules in one table</h2>
${h.table(['Point', 'Rule'], [
  ['Status', 'Open until March 29, 2027; monthly draw'],
  ['Amount', `${usd0(W().amountStandard)}, or ${usd0(W().amountIncomeQualified)} with a household income at or under 80% of the county median`],
  ['Who', 'Washington residents aged 16 or older; one rebate per tax household'],
  ['Bike', 'New class 1, 2 or 3, UL 2849 and UL 2271, on the program’s list'],
  ['Not accepted', 'Electric mountain bikes, used bikes, conversion kits, bikes already bought'],
  ['Official page', lienAide(W(), 'WSDOT')],
], `Read on ${h.date(W().readOn)}.`, ['l', 'l'])}
<h2>Which bikes on this site could take the rebate</h2>
<p>The program keeps its own list of accepted bikes and updates it each month. Among the brands we cover, ${W().marques!.slice(0, -1).join(', ')} and ${W().marques!.slice(-1)} are on it; Brompton, Jansno, Stromer and Tenways were not in the brand menu on the day we looked. A brand on the list does not mean that every model is, so look up the exact name before you go to the shop.</p>
${tableApres(h, [{ titre: `After ${usd0(W().amountStandard)}`, calc: remise('wa-wsdot', false) }, { titre: `After ${usd0(W().amountIncomeQualified)}`, calc: remise('wa-wsdot', true) }], admis('wa-wsdot'), 'Before sales tax. Assumes the model is on the list and a participating shop sells it at the maker’s US price.')}
<p>The list is much wider than our catalog. Aventon, Lectric, Velotric, Pedego, Blix, Momentum and Retrospec also appear in its menu, which makes it a good place to start if you have no brand in mind.</p>
<h2>From application to purchase</h2>
<ol><li>Fill out the short application on the program’s site and confirm your email address.</li><li>Wait for the next draw. You do not need to apply again each month.</li><li>If you are picked, send proof of address, and proof of income for the larger amount. The names on your ID and on the application have to match.</li><li>Once approved, take the rebate to a participating shop and choose the bike, plus any equipment, in a single transaction.</li></ol>
<p>The site did not state, on the pages we read, how many days you have to use an approved rebate. The approval email does; plan the shop visit before you apply rather than after.</p>
<h2>Spending what is left of the rebate</h2>
<p>With ${usd0(W().amountIncomeQualified)} and an inexpensive bike, some of the money may remain. The program lets you put it toward a helmet, lock, lights, reflective vest, child seat, basket, rack and bags, mirrors, a phone holder or a trailer, and toward assembly, a tune-up or delivery. All of it has to be on the same receipt as the bike. Someone planning to carry children should price the seat and the rails at this step; our ${h.a('electric-cargo-bike', 'cargo bike page')} explains which accessories each model asks for.</p>
<h2>What changes in 2027</h2>
<p>The current round closes to applications on March 29, 2027, and the program says it will run until late spring. Its budget, ${usd0(7000000)} for 2025 to 2027, was set by the Legislature for two years. What follows depends on the next state budget, and nothing had been published as of ${h.date(W().readOn)}. Waiting for a better offer is a gamble; applying now costs nothing.</p>
<h2>Plan for the part it does not cover</h2>
<p>WSDOT is plain about it: the rebate is unlikely to cover the whole price. On a ${usd0(1800)} bike the smaller rebate leaves ${usd0(1500)} plus tax. The ${h.a('e-bike-financing', 'financing page')} turns that into a monthly payment, and the ${h.a('e-bike-vs-car-cost', 'commute calculator')} estimates how quickly the bike pays for itself if it replaces car trips. For ages, helmets and paths, see the ${h.a('etat-wa', 'Washington e-bike rules')}.</p>`,
  },
});
