import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0 } from '../../lib/blocs';

const M = () => modele('trek-verve-plus-2-lowstep')!;
const usd2 = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-trek-verve-plus-2-lowstep', group: 'modele', order: 33, modele: 'trek-verve-plus-2-lowstep',
  related: ['e-bike-classes', 'e-bike-helmet-age-laws', 'modele-tern-quick-haul-d8', 'e-bike-models-compared'],
  outil: { kind: 'regles', modele: 'trek-verve-plus-2-lowstep' },
  en: {
    slug: 'trek-verve-plus-2', nav: 'Trek Verve+ 2', card: 'A class 1 with no throttle: the class with the fewest limits on paths and riders',
    title: 'Trek Verve+ 2 Lowstep 2026: Class 1 Specs and Path Access',
    description: 'Trek Verve+ 2 Lowstep figures from Trek: class 1, Bosch mid-drive, 400 Wh, about 52 lb, no throttle. Where a class 1 may ride, by state and age, in 2026.',
    h1: 'Trek Verve+ 2 Lowstep: a class 1 commuter and where it may go',
    intro: () => `The Trek Verve+ 2 Lowstep is a class 1 e-bike with no throttle, ${usd2(M().priceUsd!)} on Trek’s US page. Choose your state and age: class 1 is the class the rules restrict least.`,
    resume: (h) => `Trek’s US product page, read on ${h.date(M().readOn)}, lists the Verve+ 2 Lowstep at ${usd2(M().priceUsd!)}, marked down from ${usd2(M().listPriceUsd!)}. Trek labels it class 1: pedal help only, which stops at ${M().topAssistMph} mph, and no throttle. The motor is a Bosch Active Line Plus mid-drive; the page gives no wattage. The battery is a ${M().batteryWh} Wh Bosch CompactTube, and Trek prints no range figure, sending buyers to Bosch’s range calculator instead. The weight is ${M().weightLb} lb for a size medium. On the law, class 1 is the easy case. The class 3 minimum ages of ${nb((e) => e.class3MinAge !== null)} jurisdictions do not reach it, and neither do the path bans that ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions put on class 3. In some states class 1 also gets trail access that class 2 does not, which suits a bike built for greenways and errands.`,
    faqs: (h) => [
      { q: 'Is the Trek Verve+ 2 a class 1 e-bike?', a: `Yes. Trek labels it class 1 on its US page: the Bosch motor helps only while you pedal, and stops helping at ${M().topAssistMph} mph. There is no throttle, which keeps it out of the rules some states write for throttle bikes, such as New Jersey’s, where throttle bikes count as motorized bicycles.` },
      { q: 'What is the range of the Verve+ 2 Lowstep?', a: `Trek does not print one. The page points to Bosch’s range calculator, which works from assist level, terrain and rider weight. What the page does give is the battery: ${M().batteryWh} Wh. Any range figure is that capacity divided by the watt-hours your riding uses per mile, so a lighter assist level stretches it.` },
      { q: 'What does charging the Verve+ 2 battery cost?', a: `About ${charge(h)} for the ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. A smaller battery charges for less but needs charging more often; the battery guide compares capacities across the bikes on this site.` },
      { q: 'Does the Verve+ 2 qualify for rebates?', a: `Class 1 fits programs limited to class 1 and 2, such as New Orleans. Programs with a 750 W cap, such as Colorado’s point-of-sale credit (${usd0(aide('co-tax-credit').amountStandard)} in 2026), need the motor’s rating, which Trek’s page does not give. The retailer can show the Bosch motor’s rating on the label.` },
    ],
    body: (h) => `
<h2>Trek Verve+ 2 Lowstep and the class 1 advantage</h2>
<p>Class 1 is the narrowest e-bike class: pedal help only, cut at 20 mph. In return it gets the widest access. Several states that keep class 2 and 3 off certain paths or trails name class 1 as allowed. The table sets out where the line falls between class 1 and the rest.</p>
${h.table(['State', 'Class 1', 'Class 2'], [['Michigan', 'Allowed on paved, crushed-limestone and rail trails unless regulated', 'Only if the authority allows'], ['New Mexico', 'Allowed on bicycle and pedestrian paths unless banned locally', 'Only on paths within a street, or if allowed'], ['Connecticut', 'Freed from the natural-surface trail limit in 2025', 'Natural-surface trails only with a local ordinance'], ['Rhode Island', 'Allowed on state bicycle trails and paths', 'No statewide rule found'], ['Maine', 'No minimum age', 'Minimum age 16']], 'From each state’s rules in our data.', ['l', 'l', 'l'])}
<p>New Jersey treats a pedal-assist bike that stops at 20 mph as a low-speed e-bike, its gentlest category, but since January 2026 even those must be registered with the state. New York sets 16 as the minimum age for every e-bike, class 1 included. The ${h.a('e-bike-classes', 'guide to the three classes')} explains the rest.</p>
<h2>A step-through frame and a mid-drive</h2>
<p>The lowstep frame lets you mount without lifting a leg over the bar, and the rack is rated for 60 lb, enough for panniers or a shopping run. Trek gives a 300 lb maximum covering bike, rider and cargo together, so the payload left for the rider and luggage is that total minus the bike’s ${M().weightLb} lb. At that weight the Verve+ 2 is among the lighter bikes on this site, carried up a flight of steps more easily than a hub-drive cargo bike. The mid-drive motor sits at the cranks and has no throttle, which is what makes it class 1.</p>
<h2>Battery and running cost</h2>
<p>The ${M().batteryWh} Wh battery costs about ${charge(h)} to fill at average U.S. rates. It is smaller than the packs on most throttle bikes in our list, which matches a bike that only adds to your own pedaling. The ${h.a('e-bike-vs-car-cost', 'commute cost calculator')} turns that into a yearly figure against driving.</p>
<h2>Helmets and young riders</h2>
<p>Helmet rules for class 1 come from general bicycle law or from state rules that cover every e-bike: Connecticut requires one at every age, Rhode Island under 21. The ${h.a('e-bike-helmet-age-laws', 'helmet and age table')} lists each state.</p>`,
  },
});
