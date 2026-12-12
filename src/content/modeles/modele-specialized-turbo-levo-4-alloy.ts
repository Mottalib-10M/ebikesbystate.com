import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0 } from '../../lib/blocs';

const M = () => modele('specialized-turbo-levo-4-alloy')!;
const usd2 = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-specialized-turbo-levo-4-alloy', group: 'modele', order: 34, modele: 'specialized-turbo-levo-4-alloy',
  related: ['e-bike-classes', 'class-3-e-bike', 'e-bike-battery', 'e-bike-models-compared'],
  outil: { kind: 'regles', modele: 'specialized-turbo-levo-4-alloy' },
  en: {
    slug: 'specialized-turbo-levo-4', nav: 'Specialized Levo 4', card: 'An electric mountain bike with no class on its page: which trails take which class',
    title: 'Specialized Turbo Levo 4 Alloy 2026: Specs and Trail Rules',
    description: 'Specialized Turbo Levo 4 Alloy figures: 840 Wh, 810 W peak, 57 lb, no class on the US page. Which trails and paths each e-bike class may use, by state, in 2026.',
    h1: 'Specialized Turbo Levo 4 Alloy: figures and the trail rules that apply',
    intro: () => `The Specialized Turbo Levo 4 Alloy is a full-suspension electric mountain bike at ${usd2(M().priceUsd!)} on Specialized’s US page, which does not state its class. Pick the class on the frame label, your state and your age to see the rules.`,
    resume: (h) => `Specialized’s US product page for the Turbo Levo 4 Alloy, read on ${h.date(M().readOn)}, shows ${usd2(M().priceUsd!)}, while the family listing for the Turbo Levo starts at $4,299.99; the two prices do not match, and the product page is the one we use. The motor is the Specialized 3.1 mid-drive with 105 Nm of torque and an ${M().motorPeakW} W peak; the page gives no continuous rating, no class, no top assisted speed and no word on a throttle. The battery holds ${M().batteryWh} Wh, with an optional 280 Wh range extender, and the range is quoted as “up to 5 hours”, in hours rather than miles. The bike weighs ${M().weightLb} lb on 150 mm of rear and 160 mm of front travel, with a 29-inch front and 27.5-inch rear wheel. Because the class is not on the page, the frame label decides it, and on a mountain bike the class decides one thing above all: which trails you may ride.`,
    faqs: (h) => [
      { q: 'What class is the Specialized Turbo Levo 4 Alloy?', a: 'Specialized’s US page does not say, and gives no top assisted speed or throttle detail. Most states require a label on the frame showing class, top assisted speed and motor wattage; that label is what a ranger or police officer reads. Choose the class it shows in the checker above to see the rules in your state.' },
      { q: 'Can I ride the Turbo Levo 4 on mountain bike trails?', a: 'It depends on who manages the trail. Ohio bars e-bikes from mountain-bike and natural-surface trails unless the authority allows them; Washington, Michigan and Massachusetts close natural-surface nonmotorized trails unless allowed. Connecticut freed class 1 from its trail limit in 2025. In most other states the managing agency sets the rule trail by trail.' },
      { q: 'Is the 810 W peak over the 750 W limit?', a: `State definitions cap the motor at 750 W, and some, like Utah’s, say “continuous rated power”. A peak figure is a different measure: ${M().motorPeakW} W peak does not tell you the rated power, which the page leaves out. The rated wattage on the frame label is the figure the law and the 750 W rebate programs check.` },
      { q: 'How much does it cost to charge the Levo 4 battery?', a: `About ${charge(h)} for the ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. Specialized quotes up to 5 hours of riding rather than a distance, so there is no cost per mile to work out from its page.` },
    ],
    body: (h) => `
<h2>Specialized Turbo Levo 4 Alloy on singletrack: the class decides</h2>
<p>Paved bike paths are covered by state e-bike law. Dirt is not, in most states: the statute hands natural-surface nonmotorized trails to the agency that manages them, which can open them to e-bikes, open them to class 1 only, or keep them closed. For an electric mountain bike, that makes the label and the trail sign the two things to read.</p>
${h.table(['State', 'E-bikes on natural-surface or mountain-bike trails'], [['Ohio', 'Not on mountain-bike, hiking or natural-surface trails unless the authority allows'], ['Washington', 'Nonmotorized natural-surface trails closed unless the managing authority allows'], ['Michigan', 'Natural-surface nonmotorized trails banned unless allowed; public hearing first'], ['Massachusetts', 'Natural-surface nonmotorized trails banned unless the authority allows'], ['Connecticut', 'Class 1 free since 2025; class 2 needs a local ordinance; class 3 off all trails and paths'], ['South Dakota', 'Class 3 may use natural-surface trails unless prohibited'], ['Texas', 'E-bikes may be kept off paths closed to motor vehicles with a natural-surface tread']], 'From the path and trail rules in our state data.', ['l', 'l'])}
<p>If the label says class 3, the class 3 rules come along on the road as well: a minimum age in ${nb((e) => e.class3MinAge !== null)} jurisdictions and a helmet for every rider in ${nb((e) => !!e.helmetClass3All)}. The ${h.a('class-3-e-bike', 'class 3 guide')} has the detail.</p>
<h2>What the figures say about a ride</h2>
<p>At ${M().weightLb} lb the Levo 4 Alloy weighs less than Aventon’s Aventure 3 while carrying a bigger battery: ${M().batteryWh} Wh, the largest of any bike on this site whose maker prints a watt-hour figure. Specialized quotes riding time rather than distance, so the page gives no miles-per-charge figure to compare. The range extender adds 280 Wh for longer days. One full charge costs about ${charge(h)} at average U.S. rates, as the ${h.a('e-bike-battery', 'battery guide')} explains.</p>
<h2>Price and rebates</h2>
<p>At ${usd2(M().priceUsd!)}, the bike sits one cent under the ${usd0(aide('co-ceo-rebate').priceCap)} price cap of Colorado’s income-qualified rebate, which opens for sign-up in January 2027. Programs that cap the motor at 750 W, like Colorado’s point-of-sale credit, need the rated wattage, so ask the shop for the label before you count on them. The ${h.a('e-bike-rebates', 'rebate list')} shows every program and its status.</p>`,
  },
});
