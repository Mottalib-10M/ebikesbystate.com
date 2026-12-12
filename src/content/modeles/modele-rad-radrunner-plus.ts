import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0 } from '../../lib/blocs';

const M = () => modele('rad-radrunner-plus')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-rad-radrunner-plus', group: 'modele', order: 31, modele: 'rad-radrunner-plus',
  related: ['class-2-e-bike', 'e-bike-helmet-age-laws', 'modele-tern-gsd-s10', 'e-bike-models-compared'],
  outil: { kind: 'regles', modele: 'rad-radrunner-plus' },
  en: {
    slug: 'rad-radrunner-plus', nav: 'Rad RadRunner Plus', card: 'A class 2 utility bike with a passenger seat: who may ride it, and who may ride behind',
    title: 'Rad RadRunner Plus 2026: Specs and Passenger Rules by State',
    description: 'Rad RadRunner Plus figures from the maker: class 2, 750 W, 624 Wh, 75 lb, seat for a passenger. Rider age, helmet and passenger rules by state for 2026.',
    h1: 'Rad RadRunner Plus: figures, passenger seat and the rules by state',
    intro: () => `The Rad RadRunner Plus is a class 2 utility bike with a passenger seat on its rack, ${usd0(M().priceUsd)} on Rad Power Bikes’ US page. Pick your state and age to see what applies to you and to whoever rides behind.`,
    resume: (h) => `Rad Power Bikes’ US product page, read on ${h.date(M().readOn)}, lists the RadRunner Plus at ${usd0(M().priceUsd)}, a holiday price down from ${usd0(M().listPriceUsd)}. The maker labels it class 2: a ${M().motorW} W rear hub motor, a throttle, and motor help that stops at ${M().topAssistMph} mph. The battery holds ${M().batteryWh} Wh and Rad gives a range of ${M().rangeMi} miles, a spread that depends on how much you lean on the throttle. The bike weighs ${M().weightLb} lb with its battery and carries up to ${M().payloadLb} lb in total, with a separate limit on the rider and on the rear rack. That rack is built in and takes a seat, which is what most buyers look at it for. Because it is class 2, the class 3 age limits and path bans do not reach it, but ${nb((e) => e.minAgeAny !== null)} jurisdictions set a minimum age for any e-bike, and several states put helmet rules on passengers as well as riders.`,
    faqs: (h) => [
      { q: 'Is the Rad RadRunner Plus a class 2 e-bike?', a: `Yes. Rad prints “Class 2” on its US page: the throttle and the pedal help both stop at ${M().topAssistMph} mph. That keeps it clear of the class 3 age limits and path bans. The page also states the motor as ${M().motorW} W, the ceiling in most state definitions, and notes that the power reaching the ground is under that figure.` },
      { q: 'Can I carry a child on the RadRunner Plus?', a: 'The bike has a passenger seat on its rack, and no state rule we read bans a passenger on a class 2 bike built for one. Helmet rules reach passengers in several states: Connecticut at any age, Rhode Island under 21, Maine under 16, Florida under 16, West Virginia under 15. From January 2027, Illinois limits riders under 18 to carrying a brother, sister or child.' },
      { q: 'How much does a full charge of the RadRunner Plus cost?', a: `About ${charge(h)} for its ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. Rad’s range runs from 17 miles to more than 55, so the cost per mile moves a lot with throttle use, weight on board and hills.` },
      { q: 'Does the RadRunner Plus qualify for an e-bike rebate?', a: `Its ${M().motorW} W motor sits at the limit of the programs that cap power at 750 W, such as Colorado’s point-of-sale credit (${usd0(aide('co-tax-credit').amountStandard)} in 2026). New Orleans takes class 1 and 2 bikes only, which includes it. Programs pay only at participating shops, so check that one sells it before you count on the money.` },
    ],
    body: (h) => `
<h2>Rad RadRunner Plus as a two-person bike</h2>
<p>Most e-bikes are built for one. The RadRunner Plus is sold with a seat on an integrated rack, a low step-through frame and 20-inch tires, which puts a second person at the center of the buying decision. Rad’s page gives three limits that work together: ${M().payloadLb} lb for everything on board, 275 lb for the rider and 120 lb on the rear rack. A rider and a passenger have to fit inside the first figure, and the passenger inside the third.</p>
<p>State e-bike laws rarely speak about passengers outside class 3. The class 3 rules that let an under-16 ride only as a passenger, on a bike designed for one, do not apply here, since this bike never assists past ${M().topAssistMph} mph. What does reach passengers on any class is the helmet law of a handful of states, and one new rule on who a young rider may carry.</p>
${h.table(['State', 'Rule that reaches a RadRunner passenger', 'Source in our data'], [['Connecticut', 'Helmet for riders and passengers, every age, every class', '§ 14-289k(f)'], ['Rhode Island', 'Helmet for riders and passengers under 21, every class', '§ 31-19.7-3'], ['Maine', 'Helmet for riders and passengers under 16 on any e-bike', 'State e-bike law'], ['Florida', 'Helmet for riders and passengers under 16', '§ 316.2065(3)(d)'], ['West Virginia', 'Helmet for riders and passengers under 15', '§ 17C-11-8(i)(2)'], ['Illinois (from 2027)', 'A rider under 18 may carry only a sibling, stepsibling, child or stepchild', 'P.A. 104-0854']], 'Read on each state’s statute; see the state pages for the full text.', ['l', 'l', 'l'])}
<h2>Who may ride it, by age</h2>
<p>As a class 2, the bike escapes the class 3 minimum ages that ${nb((e) => e.class3MinAge !== null)} jurisdictions set. A few places set an age for every e-bike, throttle or not: New York and Pennsylvania at 16, Minnesota at 15, and New Jersey at 15 with a license. New Jersey is the odd one out for this bike: its law sorts throttle bikes as motorized bicycles, so a RadRunner Plus there needs registration, insurance and a helmet on every rider. Maine sets 16 as the minimum age for class 2 as well as class 3. The ${h.a('e-bike-helmet-age-laws', 'helmet and age table')} lists every state.</p>
<h2>Weight, battery and the moped look</h2>
<p>At ${M().weightLb} lb with the battery, and 65 lb without it, this is a heavy bike to carry up steps; Pennsylvania’s definition and the DC transport department’s guide both stop at 100 lb, so it stays inside them. The moped-style seat does not change its legal status: what decides the class is the motor, the throttle and the speed at which help stops, and Rad’s figures keep it a class 2. Charging the ${M().batteryWh} Wh battery costs about ${charge(h)} at average U.S. rates; the ${h.a('e-bike-battery', 'battery guide')} explains what the range spread means.</p>
<h2>Price and rebates</h2>
<p>The ${usd0(M().priceUsd)} price on the page was a holiday offer dated to December 13, 2026, so expect ${usd0(M().listPriceUsd)} after that. It sits well under the ${usd0(aide('co-ceo-rebate').priceCap)} price cap of Colorado’s income-qualified rebate, which adds ${usd0(aide('co-ceo-rebate').amountCargoExtra)} for a cargo bike when the program counts the bike as one. The ${h.a('e-bike-rebates', 'rebate list')} shows which programs are open now.</p>`,
  },
});
