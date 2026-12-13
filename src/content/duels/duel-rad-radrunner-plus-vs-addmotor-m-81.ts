import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, usd0, whm } from '../../lib/blocs';
import { montant } from '../../lib/engine/aides';

const A = () => modele('rad-radrunner-plus')!, B = () => modele('addmotor-m-81')!;

export default defineGuide({
  id: 'duel-rad-radrunner-plus-vs-addmotor-m-81', group: 'duel', order: 63, duel: ['rad-radrunner-plus', 'addmotor-m-81'],
  pourQui: ['A renter who runs errands, gives a friend a lift on the passenger seat and wants every limit in writing: class 2, 75 lb, 120 lb on the rack.', 'A buyer who hauls bulky loads on a long rear rack, has a garage, and will get the weight and the class from the seller before paying.'],
  related: ['modele-rad-radrunner-plus', 'cheap-electric-bike', 'class-2-e-bike', 'electric-cargo-bike'],
  en: {
    slug: 'rad-radrunner-plus-vs-addmotor-m-81', nav: 'Rad RadRunner Plus vs Addmotor M-81', card: 'Two budget haulers with 750 W hub motors: what one of the two pages leaves out',
    title: 'Rad RadRunner Plus vs Addmotor M-81: 2026 Budget Cargo',
    description: 'Rad RadRunner Plus vs Addmotor M-81: two 750 W budget cargo e-bikes compared on price, battery, load, class and what each maker’s US page leaves unsaid, 2026.',
    h1: 'Rad RadRunner Plus vs Addmotor M-81',
    intro: () => `Two step-through haulers with ${A().motorW} W hub motors. The M-81 is on sale at ${usd0(B().priceUsd)}, but its regular price is the higher of the two. The RadRunner Plus has the more complete spec sheet.`,
    resume: (h) => `Read the two prices with care. On ${h.date(B().readOn)} the Addmotor M-81 was on sale at ${usd0(B().priceUsd)}, marked down from ${usd0(B().listPriceUsd)}. The Rad RadRunner Plus has a regular price of ${usd0(A().priceUsd)}. So the M-81 costs less while its offer lasts and more once it ends. It also lists the higher load, ${B().payloadLb} lb against ${A().payloadLb} lb, and the larger battery, 48 V and 15 Ah, which makes ${B().batteryWh} Wh, against ${A().batteryWh} Wh. Both have ${A().motorW} W rear hub motors and stop at ${A().topAssistMph} mph. What Addmotor’s page does not say is worth as much attention. Addmotor gives no weight, no class and no word on a throttle, three lines that Rad prints in full: ${A().weightLb} lb, class 2, throttle included. Without a class line you cannot tell in advance which rules your state will apply, and without a weight you cannot tell whether the bike will go up your steps. At its sale price the M-81 may suit a tight budget, provided you ask the seller for those three answers in writing first.`,
    faqs: (h) => [
      { q: 'Is the Addmotor M-81 a class 2 e-bike?', a: `Addmotor’s page does not print a class. It gives ${B().motorW} W and a ${B().topAssistMph} mph top speed, which fit class 1 or class 2 depending on the throttle, and it does not mention one. Read the label on the frame, or ask for a photo of it before ordering. The RadRunner Plus is sold as class 2.` },
      { q: 'Which has the longer range?', a: `Addmotor claims up to ${B().rangeMaxMi} miles at the lowest assist level, Rad ${A().rangeMi} miles. Measured against battery size, Addmotor counts on ${whm(B())!.toFixed(1)} Wh a mile and Rad on ${whm(A())!.toFixed(1)}, so the Rad figure is the more cautious one. The larger pack still gives the M-81 an edge at equal use.` },
      { q: 'Can both carry a passenger?', a: `The RadRunner Plus is sold with a passenger seat, on a rack rated for 120 lb. The M-81 has a long rear rack, and buyers on its page ask whether a pad is included; the answer is not in the specifications. Check the rack limit before you put a child on it.` },
    ],
    body: (h) => `
<h2>Two spec sheets of unequal detail</h2>
<p>Rad states rated power, weight with and without the battery, the rider limit (275 lb) and the rack limit (120 lb). Addmotor states power, voltage and amp-hours, a total payload and UL 2271 certification for the battery. UL 2271 covers the pack; UL 2849 covers the whole electrical system, and some rebate programs ask for the second. If you count on a rebate, check which of the two the program requires.</p>
<h2>What a rebate does to each price</h2>
<p>In Rhode Island the standard rebate is capped at ${aide('ri-oer').pctCap}% of the price: ${usd0(montant(aide('ri-oer'), A().priceUsd!, false))} on the RadRunner Plus, ${usd0(montant(aide('ri-oer'), B().priceUsd!, false))} on the M-81. In Austin the amount rises by price band, so the two bikes fall in the same one. The ${h.a('e-bike-rebates', 'rebate checker')} works it out for your state.</p>
<h2>Rules they share</h2>
<p>Neither bike helps past ${A().topAssistMph} mph, so no class 3 rule applies. New Jersey is the state to watch: it treats a throttle bike as a motorized bicycle, with registration. The ${h.a('class-2-e-bike', 'class 2 page')} lists the states that treat a throttle differently from pedal help.</p>
<h2>Before you order the M-81</h2>
<p>Send Addmotor three questions: how much does the bike weigh with its battery, which class is printed on the frame label, and does it ship with a throttle? Keep the answer with the invoice. If a rebate program, a landlord or an officer asks later, that message is the only document that fills the gaps of the product page. Also ask who assembles and services the bike near you, for either brand: a local mechanic who accepts hub-motor bikes bought online is worth finding first.</p>`,
  },
});
