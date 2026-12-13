import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0, whm } from '../../lib/blocs';

const M = () => modele('specialized-turbo-vado-2-5-igh')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-specialized-turbo-vado-2-5-igh', group: 'modele', order: 32, modele: 'specialized-turbo-vado-2-5-igh',
  related: ['class-3-e-bike', 'duel-trek-verve-plus-2-vs-specialized-turbo-vado-2', 'e-bike-vs-car-cost', 'marque-specialized'],
  en: {
    slug: 'specialized-turbo-vado-2', nav: 'Specialized Turbo Vado 2', card: 'A 28 mph commuter with a belt and automatic gears: the figures and the class 3 question',
    title: 'Specialized Turbo Vado 2 5.0 2026: Specs and Class Rules',
    description: 'Specialized Turbo Vado 2 5.0 IGH figures from its US page: 710 Wh, 90 Nm, 60 lb, help to 28 mph, belt and automatic hub gear, with the state rules that follow.',
    h1: 'Specialized Turbo Vado 2 5.0 IGH: figures and the 28 mph rules',
    intro: () => `The Turbo Vado 2 5.0 IGH is a commuter with help to ${M().topAssistMph} mph, a belt and gears that shift by themselves, ${usd0(M().priceUsd)} on Specialized’s US page.`,
    resume: (h) => `Specialized’s US page, read on ${h.date(M().readOn)}, lists the Turbo Vado 2 5.0 IGH at ${usd0(M().priceUsd)}, down from ${usd0(M().listPriceUsd)}. IGH stands for internally geared hub: an Enviolo Automatic gear in the rear wheel, driven by a Gates belt, so there is no chain to oil and no derailleur to knock out of line. The motor is a Specialized 2.2 mid-drive with 90 Nm of torque, rated at ${M().motorW} W, and the battery holds ${M().batteryWh} Wh for a claimed ${M().rangeMaxMi} miles at the lowest assist. The bike weighs ${M().weightLb} lb with its rack, fenders, lights and a rear radar that warns of cars on the display. Help runs up to ${M().topAssistMph} mph, the speed that defines class 3, though the page does not print a class. If the label on your frame says class 3, a minimum age applies in ${nb((e) => e.class3MinAge !== null)} jurisdictions, and ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} keep the bike off shared paths unless the path’s owner opens them.`,
    faqs: (h) => [
      { q: 'Is the Turbo Vado 2 a class 3 e-bike?', a: `The page says the motor helps “up to ${M().topAssistMph} mph”, which is the class 3 limit, without naming a class. Look at the label on the frame. Riders who want a lower class should ask a Specialized dealer whether the bike can be set and relabeled, and not rely on an app setting alone.` },
      { q: 'What is the difference between the 5.0 IGH and the regular 5.0?', a: 'The IGH has an automatic Enviolo hub and a belt. The regular 5.0 has a chain, a cassette and a derailleur. Specialized lists step-through versions of both, and also a cheaper 4.0. The claimed range is shorter on the IGH page than on the step-through 5.0 with a chain, 62 miles against 75.' },
      { q: 'How much does a full charge cost?', a: `About ${charge(h)} for ${M().batteryWh} Wh at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. At the claimed ${M().rangeMaxMi} miles that is ${whm(M())!.toFixed(1)} Wh a mile; riding near ${M().topAssistMph} mph uses much more, because wind resistance climbs with speed.` },
      { q: 'Does the Turbo Vado 2 qualify for a rebate?', a: `Its price is under the ${usd0(aide('co-ceo-rebate').priceCap)} cap of Colorado’s income-qualified rebate at the sale price, and over it at the list price, so the date of purchase matters. New Orleans pays for class 1 and 2 only. Washington’s program gives ${usd0(aide('wa-wsdot').amountStandard)} without an income test, by selection.` },
    ],
    body: (h) => `
<h2>Who a 28 mph commuter is for</h2>
<p>The help above 20 mph counts on roads: a lane shared with cars, a shoulder, a long avenue. If most of your route is a greenway, you may have to ride at path speed, or take another way, whatever the bike can do. Map the route before the purchase, then check your state in the ${h.a('e-bike-law-checker', 'law checker')} with class 3 selected.</p>
<h2>Belt and automatic gears: what changes day to day</h2>
<p>An Enviolo hub has no fixed gears. It moves through a continuous range and, on this version, keeps your pedaling rhythm where you set it. You can change ratio while stopped at a light, which a derailleur cannot do. The price is weight in the rear wheel and a little drag, part of the reason Specialized claims fewer miles for the IGH than for the chain version of the same bike. A flat rear tire is also slower to fix; ask the shop to show you how the wheel comes out.</p>
<h2>Weight and storage</h2>
<p>At ${M().weightLb} lb, the Vado 2 needs a ramp or a ground-floor spot. The battery locks in the down tube and comes out for charging indoors. Specialized states UL 2849 for the electrical system or UL 2271 for the battery, as applicable; buildings in New York City that ask for proof will want the certificate for your exact bike.</p>
<h2>Against a car</h2>
<p>A 10-mile commute each way is the case this bike is made for. The ${h.a('e-bike-vs-car-cost', 'commute calculator')} sets its price against the IRS rate of ${h.P.irs.centsMile} cents a mile for the days you would otherwise drive.</p>`,
  },
});
