import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0 } from '../../lib/blocs';

const M = () => modele('aventon-aventure-3')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-aventon-aventure-3', group: 'modele', order: 32, modele: 'aventon-aventure-3',
  related: ['class-2-e-bike', 'class-3-e-bike', 'modele-aventon-level-4-rec', 'e-bike-models-compared'],
  outil: { kind: 'regles', modele: 'aventon-aventure-3' },
  en: {
    slug: 'aventon-aventure-3', nav: 'Aventon Aventure 3', card: 'A fat-tire class 2 whose page also says 28 mph: what each figure means for the law',
    title: 'Aventon Aventure 3 2026: Fat-Tire Specs and Rules by State',
    description: 'Aventon Aventure 3 maker figures: class 2, 750 W, 733 Wh, 76 lb on 4-inch tires, but a 28 mph header. Trail, path and age rules for this fat-tire bike in 2026.',
    h1: 'Aventon Aventure 3: fat-tire figures and where you may ride it',
    intro: () => `The Aventon Aventure 3 is a fat-tire bike at ${usd0(M().priceUsd)} on Aventon’s US page, sold as a class 2 while the same page advertises 28 mph. Choose your state and age to see which rules follow from the class.`,
    resume: (h) => `Aventon’s US page for the Aventure 3, read on ${h.date(M().readOn)}, lists it at ${usd0(M().priceUsd)} (${usd0(M().listPriceUsd)} before discount) with a ${M().motorW} W rear hub motor that peaks at ${M().motorPeakW} W in Boost mode, a ${M().batteryWh} Wh battery, a range of up to ${M().rangeMaxMi} miles, a throttle and a weight of ${M().weightLb} lb. The tires are 26 by 4 inches, with a suspension fork that locks out. The spec table says class 2, which means help stops at 20 mph. The header of the same page says “Top Speed Max 28 MPH”, which is a class 3 figure. The two cannot both describe the bike as sold, so we do not print a top assisted speed. If it ships as a class 2, the class 3 age limits of ${nb((e) => e.class3MinAge !== null)} jurisdictions do not apply. If a setting unlocks 28 mph with the throttle still active, it lands in the same gray zone as other throttle bikes with a class 3 mode.`,
    faqs: (h) => [
      { q: 'Is the Aventon Aventure 3 a class 2 or a class 3?', a: 'Aventon’s spec table says class 2, but the header of the same product page reads “Top Speed Max 28 MPH”. A class 2 stops helping at 20 mph; 28 mph is the class 3 ceiling. Check the label on the frame: it is the class the law looks at, and in most states it must show class, top assisted speed and wattage.' },
      { q: 'Can I ride the Aventure 3 on dirt trails?', a: 'The fat tires suit loose ground, but the law treats natural-surface trails separately from paved paths. In Connecticut a class 2 needs a local ordinance to use them; in Michigan, Massachusetts and Washington e-bikes stay off natural-surface nonmotorized trails unless the authority allows them. Elsewhere the agency that runs the trail decides.' },
      { q: 'What does it cost to charge the Aventure 3?', a: `About ${charge(h)} for its ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. Aventon’s ${M().rangeMaxMi}-mile figure is its best case, about ${(M().batteryWh! / M().rangeMaxMi!).toFixed(1)} watt-hours per mile; riding on the throttle or in Boost mode draws more from the same battery.` },
      { q: 'Does the Aventure 3 qualify for e-bike rebates?', a: `Its ${M().motorW} W rating fits programs with a 750 W cap, such as Colorado’s point-of-sale credit, worth ${usd0(aide('co-tax-credit').amountStandard)} in 2026. As a class 2 it also fits New Orleans, which takes class 1 and 2 only. The ${M().motorPeakW} W Boost peak is not the rated figure those programs read; ask the participating shop to confirm.` },
    ],
    body: (h) => `
<h2>Aventon Aventure 3: class 2 table, 28 mph header</h2>
<p>A buyer reading the page from the top sees 28 mph; one reading the table sees class 2. The law follows the class on the label, and the class follows the speed at which the motor stops helping. A class 2 can use its throttle and its pedal help up to 20 mph. If the Aventure 3 reaches 28 mph only through pedal help in a separate setting, it works like the ${h.a('modele-aventon-level-4-rec', 'Aventon Level 4')}, which Aventon labels class 2 convertible to class 3. Aventon does not use that wording for this model, so treat the bike as a class 2 until the label says otherwise.</p>
<p>That matters most where states have moved against bikes that can be reconfigured. Colorado’s 2025 law says modified or easily reconfigurable vehicles are not e-bikes, and from 2027 asks multi-mode bikes to show each class on the label. Washington’s 2026 amendment excludes vehicles sold to be switched out of e-bike limits by a setting or app. California’s SB 1167 bars selling as an e-bike anything modifiable past 28 mph of help.</p>
<h2>Fat tires off the pavement</h2>
<p>Four-inch tires invite riding off the pavement, and that is where the rules thin out. Paved bike paths fall under state e-bike law; natural-surface trails mostly fall to whoever manages them. ${nb((e) => e.class3OnPaths === 'yes')} jurisdictions let class 3 bikes on shared paths outright, and class 2 has wider access still, but dirt trails are a different matter.</p>
${h.table(['State', 'Class 2 on natural-surface trails'], [['Connecticut', 'Not allowed unless a local ordinance permits (class 1 freed in 2025)'], ['Michigan', 'Not on nonmotorized natural-surface trails unless allowed; class 2 on rail trails only if the authority allows'], ['New Mexico', 'Class 2 only on paths within a street or highway, unless the local government allows'], ['Washington', 'Nonmotorized natural-surface trails closed to e-bikes unless the authority allows them'], ['Florida', 'Local governments and state agencies may bar e-bikes from trails, beaches and dunes']], 'From each state’s path rules in our data.', ['l', 'l'])}
<h2>Weight and daily use</h2>
<p>At ${M().weightLb} lb, the Aventure 3 is heavier than Aventon’s own Level 4 commuter. Aventon gives a total weight limit of 400 lb without saying whether the bike is part of it, so we leave the payload blank rather than subtract a guess. A ${M().batteryWh} Wh pack charged at home costs about ${charge(h)}; the ${h.a('e-bike-battery', 'battery guide')} shows how claimed ranges are built.</p>
<h2>Before you buy</h2>
<p>Read the frame label for the class, keep the receipt, and look at the ${h.a('e-bike-rebates', 'rebates in your state')}. If the label says class 3 on any setting, the ${h.a('class-3-e-bike', 'class 3 rules')} on age, helmets and paths apply whenever you ride in that mode.</p>`,
  },
});
