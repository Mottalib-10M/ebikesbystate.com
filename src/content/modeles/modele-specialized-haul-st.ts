import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0, whm } from '../../lib/blocs';

const M = () => modele('specialized-haul-st')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-specialized-haul-st', group: 'modele', order: 34, modele: 'specialized-haul-st',
  related: ['electric-cargo-bike', 'duel-tern-quick-haul-d8-vs-specialized-haul-st', 'e-bike-classes', 'marque-specialized'],
  en: {
    slug: 'specialized-globe-haul-st', nav: 'Specialized Globe Haul ST', card: 'A short cargo bike with help to 28 mph, and a throttle that changes its class',
    title: 'Specialized Globe Haul ST 2026: Cargo Specs and Throttle',
    description: 'Specialized Globe Haul ST figures: 700 W, 772 Wh, 77 lb, 419 lb load, help to 28 mph. What the optional throttle does to its class in California and elsewhere.',
    h1: 'Specialized Globe Haul ST: load, range and the throttle question',
    intro: () => `The Globe Haul ST is Specialized’s short cargo bike: ${M().payloadLb} lb of load with the rider, 20-inch tires and help to ${M().topAssistMph} mph, for ${usd0(M().priceUsd)}.`,
    resume: (h) => `The Haul ST, for short tail, is the compact half of Specialized’s Globe cargo pair; the Haul LT is the long one. The US page, read on ${h.date(M().readOn)}, gives ${usd0(M().priceUsd)}, a ${M().motorW} W rear hub motor, a ${M().batteryWh} Wh battery, up to ${M().rangeMaxMi} miles at low assist, ${M().payloadLb} lb of carrying capacity with the rider included, and ${M().weightLb} lb on the scale. One frame size is made to fit everyone, through a very long seat post. The bike is sold with pedal assist, which keeps helping to ${M().topAssistMph} mph, so its figures put it in class 3. Specialized also sells a throttle that plugs in beside the display and drives the bike to 20 mph. With it fitted, the bike no longer matches the class 3 wording of the many states that describe a motor helping only while you pedal. In California the maker says so itself and asks owners to have a class 2 setting loaded by a dealer.`,
    faqs: (h) => [
      { q: 'How many children can the Haul ST carry?', a: `The limits are ${M().payloadLb} lb in all and 132 lb on the rear rack, a figure Specialized raised for every rack it sold with this bike. The page has a passenger-seat guide but gives no number of children, so ask the shop which seat fits. For two children seated in line, the longer Haul LT gives the room.` },
      { q: 'Does the Haul ST come with a throttle?', a: 'No. It is sold as a pedal-assist bike, and the throttle is a plug-in accessory from Specialized. It works to 20 mph. Pedal help still runs to 28 mph with it, except in California, where Specialized says a dealer must install a class 2 setting because state law limits throttle bikes to 20 mph.' },
      { q: 'What does a charge of the Haul ST cost?', a: `About ${charge(h)} at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}). The claim of ${M().rangeMaxMi} miles works out to ${whm(M())!.toFixed(1)} Wh a mile. Loaded, or in the highest mode, plan on well under the claim and charge overnight.` },
      { q: 'Which rebates fit this bike?', a: `At ${usd0(M().priceUsd)} it is under Colorado’s ${usd0(aide('co-ceo-rebate').priceCap)} cap, and that program adds ${usd0(aide('co-ceo-rebate').amountCargoExtra)} for a cargo bike. Portland’s waitlisted program adds ${usd0(aide('or-portland').amountCargoExtra)} for cargo. Programs limited to class 1 and 2, like New Orleans, would turn it down as sold.` },
    ],
    body: (h) => `
<h2>A cargo bike the size of a normal one</h2>
<p>The Haul ST keeps the length of an ordinary bike by using 20-inch wheels and a short rack. The load sits low, over 3.5-inch tires that soften curbs and potholes without a suspension. Subtract a 180 lb rider from ${M().payloadLb} lb and ${M().payloadLb! - 180} lb remain, more than the rack itself allows: the rack, at 132 lb, is the limit you will meet first. A front rack or basket spreads the weight.</p>
<h2>The class, with and without the throttle</h2>
${h.table(['Set-up', 'What the figures say', 'What to check'], [['As sold, pedal assist', 'Class 3: help to 28 mph while you pedal', `Minimum age, set in ${nb((e) => e.class3MinAge !== null)} jurisdictions, and path access`], ['Throttle added, 28 mph help kept', 'Fits no class where class 3 excludes a throttle', 'Your state’s definition of class 3'], ['Throttle added, class 2 setting', 'Class 2: everything stops at 20 mph', 'That the frame label was changed too']], 'From the maker’s two pages (bike and throttle) and the three-class definitions.', ['l', 'l', 'l'])}
<p>The ${h.a('e-bike-classes', 'guide to the three classes')} has the wording, and the ${h.a('e-bike-law-checker', 'law checker')} applies your state’s version.</p>
<h2>Who it suits</h2>
<p>One adult, one child or a week of groceries, a garage or a wide hallway, and a ride that includes some road. People who must lift their bike should look elsewhere: ${M().weightLb} lb is two suitcases. If you never need more than 20 mph, the RadRunner Plus and the Tern Quick Haul D8 do similar work inside class 2 or class 1.</p>`,
  },
});
