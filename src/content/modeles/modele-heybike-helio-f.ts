import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0, whm } from '../../lib/blocs';
import { montant } from '../../lib/engine/aides';

const M = () => modele('heybike-helio-f')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;
const vt = () => aide('vt-bed');

export default defineGuide({
  id: 'modele-heybike-helio-f', group: 'modele', order: 37, modele: 'heybike-helio-f',
  related: ['class-2-e-bike', 'cheap-electric-bike', 'modele-tenways-cgo600-pro', 'e-bike-models-compared'],
  outil: { kind: 'regles', modele: 'heybike-helio-f' },
  en: {
    slug: 'heybike-helio-f', nav: 'Heybike Helio F', card: 'A 40 lb folding bike with a throttle and two top speeds on one page',
    title: 'Heybike Helio F 2026: Folding E-Bike Specs and Class Rules',
    description: 'Heybike Helio F figures from its US page: 250 W, 360 Wh, 40 lb, folds, throttle, with 20 mph and 25 km/h both quoted. Its likely class and state rules in 2026.',
    h1: 'Heybike Helio F: a folding e-bike, its figures and its class',
    intro: () => `The Heybike Helio F is a folding e-bike with a throttle, ${usd0(M().priceUsd)} on Heybike’s US page, which prints no class. Choose the class on its label, your state and your age to see the rules.`,
    resume: (h) => `Heybike’s US page for the Helio F, read on ${h.date(M().readOn)}, lists it at ${usd0(M().priceUsd)} (${usd0(M().listPriceUsd)} before discount). It has a ${M().motorW} W rear hub motor that peaks at ${M().motorPeakW} W, a torque sensor, a ${M().batteryWh} Wh battery, 20-inch Schwalbe tires and an aluminium frame that folds to 35.4 by 20.5 by 26 inches. It weighs ${M().weightLb} lb. Heybike claims a range of up to ${M().rangeMaxMi} miles. The page states no class and no maximum load, and it gives two different speeds: its FAQ says the bike has a throttle and reaches 20 mph, while the spec block says 25 km/h, about 15.5 mph. Either way, help stops at or below 20 mph, and with a throttle that makes it a class 2 by its figures, which is how our checker treats it. Class 2 escapes the class 3 age and path rules, but not the states that sort every throttle bike apart.`,
    faqs: (h) => [
      { q: 'What class is the Heybike Helio F?', a: 'Heybike’s US page does not print a class. Its FAQ says the bike has a throttle and reaches 20 mph; its spec block says 25 km/h. Both speeds are within the 20 mph ceiling of class 1 and 2, and a throttle makes it class 2. The label on the frame is what counts; choose it in the checker above.' },
      { q: 'Is 75 miles of range realistic on the Helio F?', a: `Heybike claims up to ${M().rangeMaxMi} miles on a ${M().batteryWh} Wh battery, which works out to ${whm(M())!.toFixed(1)} watt-hours per mile. That is the lowest consumption implied by any range claim on this site. It is the maker’s best case: the throttle draws on the battery without help from your legs.` },
      { q: 'How much does it cost to charge the Helio F?', a: `About ${charge(h)} for the ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. At Heybike’s claimed ${M().rangeMaxMi} miles that would be well under a cent a mile, but the claim is the maker’s best case, and riding on the throttle costs more per mile.` },
      { q: 'Does the Helio F qualify for any rebate?', a: `Burlington Electric’s rebate in Vermont asks for a new bike with a motor and battery of at least 250 W and 250 Wh; the Helio F’s ${M().motorW} W and ${M().batteryWh} Wh meet it. The offer runs through December 31, 2026 and pays up to ${usd0(vt().amountStandard)}, capped at ${vt().pctCap}% of the price, so about ${usd0(montant(vt(), M().priceUsd!, false))} on this bike. New Orleans takes class 1 and 2 bikes.` },
    ],
    body: (h) => `
<h2>Heybike Helio F: folding size and weight</h2>
<p>Folded, the Helio F measures 35.4 by 20.5 by 26 inches, and at ${M().weightLb} lb only the ${h.a('modele-tenways-cgo600-pro', 'Tenways CGO600 Pro')} weighs less among the bikes on this site. The law does not treat a folding bike differently; its class comes from the motor, the throttle and the speed at which help stops, the same as any other e-bike.</p>
<h2>Two speeds on one page</h2>
<p>The FAQ gives 20 mph, the spec block 25 km/h. Heybike does not say which applies to the bike shipped in the US. Whichever is right, the Helio F stays inside the classes: ${M().motorW} W is well under the 750 W cap that ${nb((e) => e.maxWatts === 750)} jurisdictions write into their definitions, and neither speed reaches the 28 mph of class 3. The label on the frame should settle the question; ${nb((e) => e.labelRequired === true)} jurisdictions require one showing the class, the top assisted speed and the wattage.</p>
<h2>Where the throttle changes the rules</h2>
<p>A throttle makes the bike class 2, and most states treat class 2 like class 1. A few do not.</p>
${h.table(['State', 'Rule that reaches the Helio F as a class 2'], [['New Jersey', 'Throttle bikes are motorized bicycles: registration, insurance, a helmet, a license and age 15'], ['New York', 'Minimum age 16 for every e-bike; roads posted 30 mph or less, and bike lanes'], ['Connecticut', 'Class 2 kept off natural-surface trails unless a local ordinance allows'], ['Michigan', 'Class 2 on linear trails only if the authority allows'], ['Maine', 'Minimum age 16 for class 2 as well as class 3']], 'From each state’s rules in our data.', ['l', 'l'])}
<h2>Price and what you get for it</h2>
<p>At ${usd0(M().priceUsd)} it is one of the cheaper bikes we list, but the price buys a smaller motor and battery than the class 2 throttle bikes around it, such as the Rad RadRunner Plus. The ${h.a('cheap-electric-bike', 'guide to cheaper e-bikes')} sets the trade-offs side by side, and the ${h.a('e-bike-rebates', 'rebate list')} shows what is open in your state.</p>`,
  },
});
