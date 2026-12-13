import { defineGuide } from '../../lib/guide-types';
import { aide, usd0, lienAide, tableApres } from '../../lib/blocs';
import { cumulDenver } from '../../lib/engine/aides';

const D = () => aide('co-denver');
const C = () => aide('co-tax-credit');
const cumul = (prix: number) => cumulDenver(prix, D().amountIncomeQualified!, C().amountStandard!, D().combineCap!);
const somme = () => D().amountIncomeQualified! + C().amountStandard!;
const seuil = () => somme() / (D().combineCap! / 100);

export default defineGuide({
  id: 'denver-e-bike-rebate', group: 'argent', order: 3,
  related: ['colorado-e-bike-rebate', 'e-bike-rebates', 'cheap-electric-bike', 'etat-co'],
  outil: { kind: 'aides', etat: 'CO' },
  en: {
    slug: 'denver-e-bike-rebate', nav: 'Denver rebate', card: 'All 2026 vouchers claimed: the waiting list, the income cap and the amount',
    title: 'Denver E-Bike Rebate 2026: Waitlist, Income Cap, Amount',
    description: 'Denver e-bike rebate: all 2026 vouchers are claimed and a waitlist is open. See the $675 amount, the income cap by household, the 80% limit and the documents.',
    h1: 'Denver e-bike rebate: fully claimed for 2026, waitlist open',
    intro: () => `The Denver e-bike rebate is fully claimed for 2026. New applicants join a waiting list and may receive a voucher that someone else let expire. It is worth ${usd0(D().amountIncomeQualified)} on a standard e-bike, for households at or under the city’s median income.`,
    resume: (h) => `Denver’s e-bike voucher takes ${usd0(D().amountIncomeQualified)} off a standard e-bike at a participating shop. The city says all 2026 rebates have been claimed, and its page read on ${h.date(D().readOn)} gives no date or amount for 2027. What is left is the waiting list: a voucher not used in time goes to the next person, who hears by email and has 45 days to buy. To qualify you must live in the City and County of Denver, be at least 16, and have a household income at or under ${usd0(100800)} for one person or ${usd0(144000)} for four. The shop can add the state tax credit discount of ${usd0(C().amountStandard)}, for ${usd0(somme())} in total, but the two together may not pay more than ${D().combineCap}% of the bike’s price. Under about ${usd0(seuil())}, that limit decides the amount. Denver does not repay a bike bought without a voucher. Until a new round is announced, the Colorado discount alone is the sure one, since it has no income test and no draw.`,
    faqs: () => [
      { q: 'When does the next Denver e-bike rebate open?', a: 'The city had not published a 2027 release date when we read its page in December 2026. In earlier years vouchers were released on set days at 11 a.m. and claimed very quickly. Subscribe to the newsletter on the city’s page for a reminder, create your Submittable account ahead of time, and have the two documents ready as files under 5 MB.' },
      { q: 'What is the income limit for the Denver e-bike voucher?', a: 'The household must be at or under the area median income: $100,800 for one person, $115,200 for two, $129,600 for three, $144,000 for four, $155,600 for five and $167,100 for six or more. The city accepts the first page of last year’s Form 1040, or proof of certain programs such as CARE or SSI. It does not accept SNAP, Medicaid or W-2 papers.' },
      { q: 'Can I use the Denver voucher to buy online?', a: 'No. It is used in person at a participating shop with a retail location, and the shop checks that the name on the voucher matches the buyer. The bike must be fully assembled. A brand that sells only on its website is out unless a participating shop carries it.' },
      { q: 'Does Denver pay more for a cargo e-bike?', a: 'The city’s page calls the program a voucher for an e-bike or an e-cargo bike but prints the 2026 amount for a standard e-bike only. We do not guess the other figure. Ask EBikeRebates@denvergov.org before you plan a cargo purchase around it.' },
    ],
    body: (h) => `
<h2>Denver e-bike rebate at a glance</h2>
${h.table(['Point', 'Rule'], [
  ['Status', 'All 2026 vouchers claimed; waiting list; nothing published for 2027'],
  ['Amount', `${usd0(D().amountIncomeQualified)} on a standard e-bike`],
  ['With the state discount', `${usd0(somme())}, up to ${D().combineCap}% of the price`],
  ['Who', 'Denver residents aged 16 or older, household at or under the median income'],
  ['Time to use it', '45 days; you can ask for a 90-day extension'],
  ['Where', 'In person, at a participating shop'],
  ['Official page', lienAide(D(), 'City and County of Denver')],
], `Read on ${h.date(D().readOn)}.`, ['l', 'l'])}
<h2>How much comes off, by price</h2>
<p>On paper the discount is ${usd0(somme())}: ${usd0(D().amountIncomeQualified)} from the city and ${usd0(C().amountStandard)} from the state. In practice the ${D().combineCap}% ceiling cuts it on the cheapest bikes. The city gives the example of a ${usd0(1000)} bike, on which the two pay ${usd0(cumul(1000))}. The full amount is reached at ${usd0(seuil())}.</p>
${h.table(['Bike price', 'City and state together', 'Left to pay, before tax'], [700, 1000, 1125, 1500, 2500, 4000].map((p) => [usd0(p), usd0(cumul(p)), usd0(p - cumul(p))]), `${D().combineCap}% of the price, or ${usd0(somme())}, whichever is smaller. 2026 amounts.`, ['r', 'r', 'r'])}
<h2>Real bikes after the two discounts</h2>
<p>Here are the bikes on this site, left to pay if you held a voucher today. The assumption is a participating shop that carries the model at the maker’s US price. Full-suspension mountain bikes are missing because Denver excludes them. Motors over 750 W are out too.</p>
${tableApres(h, [{ titre: 'After city and state', calc: (m) => cumul(m.priceUsd!) }], (m) => m.slug !== 'specialized-turbo-levo-4-alloy' && !m.category.includes('cargo'), 'Cargo bikes are left out: Denver’s page does not print their amount. Sales tax is due on top.')}
<h2>Getting on the waiting list, step by step</h2>
<ol><li>Open the city’s rebate page and follow the link to the application. It runs on Submittable and asks for an account.</li><li>Upload proof of a Denver address less than a year old: a license, a lease or an Xcel Energy bill.</li><li>Upload proof of income. The wrong paper can lead to a refusal, and the city does not promise a second try.</li><li>Wait for an email. The review takes up to 14 business days; if a paper is missing you have seven days to send it.</li><li>When a voucher code arrives, buy within 45 days, in person, with your ID.</li></ol>
<h2>If you cannot wait for Denver</h2>
<p>The ${h.a('colorado-e-bike-rebate', 'state programs')} do not depend on the city. The tax credit discount is open to every Coloradan and goes up to ${usd0(C().hausse!.montant)} on January 1, 2027. The income-qualified state voucher, ${usd0(aide('co-ceo-rebate').amountIncomeQualified)}, opens for registration from January 11 to 18. It is larger than Denver’s, but the two cannot go on the same bike, and the state gives one per person for life. If you are on Denver’s list and win the state draw, use the state voucher.</p>
<p>A third route is a lower price. The ${h.a('cheap-electric-bike', 'low-priced bikes')} page lists what you get, and what you give up, around ${usd0(1500)}. Denver’s shops may only accept vouchers for bikes whose battery meets the city’s safety standards, so check the certification before you fall for a price.</p>
<h2>What you can ride in Denver afterward</h2>
<p>All three classes are eligible for the voucher, yet they do not have the same access to paths or the same age rule. The ${h.a('etat-co', 'Colorado page')} gives the state rule for each class. The voucher also forbids resale: the bike is for your own use.</p>`,
  },
});
