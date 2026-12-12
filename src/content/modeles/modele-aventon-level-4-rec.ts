import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { ETATS } from '../../lib/engine/regles';
import { nb, usd0 } from '../../lib/blocs';

const M = () => modele('aventon-level-4-rec')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-aventon-level-4-rec', group: 'modele', order: 30, modele: 'aventon-level-4-rec',
  related: ['class-3-e-bike', 'class-2-e-bike', 'e-bike-models-compared', 'electric-bike-for-adults'],
  outil: { kind: 'regles', modele: 'aventon-level-4-rec' },
  en: {
    slug: 'aventon-level-4', nav: 'Aventon Level 4', card: 'Class 2 out of the box, class 3 by setting: where each is legal',
    title: 'Aventon Level 4 2026: Specs, Price, Class 3 Rules by State',
    description: 'Aventon Level 4 REC specs from the maker: 750 W, 733 Wh, class 2 convertible to class 3 at 28 mph. Where each setting is legal, by state and rider age, in 2026.',
    h1: 'Aventon Level 4 REC: figures, price and where you may ride it',
    intro: () => `The Aventon Level 4 REC ships as a class 2 and converts to class 3 at ${M().topAssistMph} mph, ${usd0(M().priceUsd)} on Aventon’s US page. Choose your state and age to see which setting you may use.`,
    resume: (h) => `On Aventon’s US product page, read on ${h.date(M().readOn)}, the Level 4 REC step-through lists at ${usd0(M().priceUsd)} (${usd0(M().listPriceUsd)} before discount), with a ${M().motorW} W rear hub motor, a ${M().batteryWh} Wh removable battery, a range of up to ${M().rangeMaxMi} miles and a weight of ${M().weightLb} lb. It leaves the box as a class 2: a throttle and motor help that stop at 20 mph. A setting in the app turns it into a class 3 with pedal help to ${M().topAssistMph} mph, and that switch is what changes the law around the bike. In ${nb((e) => e.class3MinAge !== null)} jurisdictions a class 3 has a minimum age, in ${nb((e) => !!e.helmetClass3All)} every class 3 rider wears a helmet, and in ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} a class 3 stays off shared paths unless the path’s owner allows it. Because most state definitions describe a class 3 as pedal-only, riding with the throttle active in the 28 mph setting is the gray zone; the class 2 setting is always the safe one.`,
    faqs: (h) => [
      { q: 'Is the Aventon Level 4 a class 2 or a class 3 e-bike?', a: `Both, depending on the setting. Aventon labels it “Class 2 (convertible to Class 3)”: out of the box the throttle and pedal help stop at 20 mph; converted, pedal help runs to ${M().topAssistMph} mph. In states with a class 3 age, a younger rider must stay in the class 2 setting.` },
      { q: 'Can a 15-year-old ride the Aventon Level 4?', a: `In its class 2 setting, in most states, with the helmet the state requires at that age. In the class 3 setting, not in the ${nb((e) => e.class3MinAge !== null && e.class3MinAge > 15)} jurisdictions that set the class 3 age above 15. Type the age and pick the state in the checker above for the exact rule.` },
      { q: 'How much does it cost to charge the Level 4 battery?', a: `About ${charge(h)} for a full charge of its ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. At the maker’s top range claim of ${M().rangeMaxMi} miles, that is well under a cent a mile.` },
      { q: 'Does the Level 4 qualify for an e-bike rebate?', a: 'Its 750 W motor fits the programs that cap power at 750 W, such as Colorado’s point-of-sale credit and Ann Arbor’s rebate, provided you buy from a participating retailer. Programs that take only class 1 and 2 bikes, such as New Orleans, accept it as sold in its class 2 setting; check the program’s own rule before buying.' },
    ],
    body: (h) => `
<h2>Aventon Level 4 REC in the three-class system</h2>
<p>The Level line is a commuter bike: step-through frame, fenders, a suspension fork and 27.5-inch tires. What sets the Level 4 apart legally is the conversion. A bike that can be either class 2 or class 3 has to be judged by how it is set when you ride it. Colorado’s 2025 law created a “multiple mode” category for exactly this kind of bike and, from 2027, asks the label to show each class it can run in; California’s SB 1167 bars selling as an e-bike anything easy to modify past the classes, which the Level’s factory settings do not do.</p>
<h2>Setting by state: what changes</h2>
${h.table(['Setting', 'Motor help stops at', 'Throttle', 'Class 3 age applies', 'Class 3 path rule applies'], [['As shipped', '20 mph', 'Yes', 'No', 'No'], ['Converted', `${M().topAssistMph} mph`, 'Yes, to 20 mph', `Yes, in ${nb((e) => e.class3MinAge !== null)} jurisdictions`, `Yes, in ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions`]], 'From the maker’s figures and each state’s statute.')}
<p>The ${ETATS.filter((e) => e.threeClass === false).length} jurisdictions that do not use the three classes treat the converted bike differently: ${ETATS.filter((e) => e.threeClass === false).map((e) => e.name).join(', ')} each have their own category, and in several of them a 28 mph pedal-assist bike falls outside the bicycle rules altogether. The state pages give the detail where we have one.</p>
<h2>What the figures say about daily use</h2>
<p>A ${M().batteryWh} Wh battery is on the large side for a commuter at this price, and the ${M().rangeMaxMi}-mile claim, divided out, assumes under ${(M().batteryWh! / M().rangeMaxMi!).toFixed(0)} watt-hours per mile, which only gentle assist delivers. The ${M().weightLb} lb weight is typical of a hub-motor bike with a big battery: easy on the road, harder up a flight of stairs. Aventon gives a total weight limit on its page without saying whether it includes the bike, so we leave the payload blank.</p>
<h2>Before you buy</h2>
<p>Check the class label on the frame against the setting you will ride in, keep the receipt that shows the model, and look at the ${h.a('e-bike-rebates', 'rebates open in your state')}: a rebate taken at a participating shop can take a large share off the price.</p>`,
  },
});
