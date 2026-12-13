import { defineGuide } from '../../lib/guide-types';
import { MODELES, modele } from '../../lib/engine/modeles';
import { nb, usd0 } from '../../lib/blocs';

const L = () => MODELES.filter((m) => m.brand === 'Specialized');
const V = () => modele('specialized-turbo-vado-2-5-igh')!, H = () => modele('specialized-haul-st')!, E = () => modele('specialized-turbo-levo-4-alloy')!;

export default defineGuide({
  id: 'marque-specialized', group: 'marque', order: 51,
  related: ['modele-specialized-turbo-vado-2-5-igh', 'modele-specialized-turbo-levo-4-alloy', 'modele-specialized-haul-st', 'class-3-e-bike'],
  outil: { kind: 'grille', marque: 'Specialized' },
  en: {
    slug: 'specialized-electric-bikes', nav: 'Specialized electric bikes', card: 'Vado for the road, Haul for cargo, Levo for trails: three uses, three sets of rules',
    title: 'Specialized Electric Bikes 2026: Vado, Haul, Levo Sorted',
    description: 'Specialized electric bikes in 2026: Turbo Vado 2, Globe Haul ST and Turbo Levo 4 by use, price, battery and weight, and the state rules each of them runs into.',
    h1: 'Specialized electric bikes: Vado, Haul and Levo, sorted by use',
    intro: () => `${L().length} Specialized e-bikes with their US figures, from ${usd0(L()[0].priceUsd)} to ${usd0(L()[L().length - 1].priceUsd)}: one for commuting, one for cargo, one for trails.`,
    resume: () => `Specialized uses the word Turbo for its electric range and Globe for its cargo bikes. Three of them are described here. The Turbo Vado 2 is the commuter, with a ${V().batteryWh} Wh battery and help to ${V().topAssistMph} mph. The Globe Haul ST is the short cargo bike, the least expensive of the three, with a ${H().motorW} W hub motor and a ${H().payloadLb} lb load limit that includes the rider. The Turbo Levo 4 is the full-suspension mountain bike, with the biggest battery, ${E().batteryWh} Wh. Specialized’s US pages are thorough on parts and weights and silent on the point the law cares about: none of the three prints an e-bike class. The Vado and the Haul help beyond 20 mph, so class 3 rules are the ones to check, with a minimum age in ${nb((e) => e.class3MinAge !== null)} jurisdictions. For the Levo, the trail manager’s rule comes first, and many land agencies open their trails to class 1 only. The label on the frame is what counts in each case.`,
    faqs: () => [
      { q: 'Which Specialized e-bike is the cheapest?', a: `Of the three here, the Globe Haul ST at ${usd0(H().priceUsd)}. In the Turbo range, the Vado 2 4.0 is listed below the 5.0 on Specialized’s US site, at $3,999.99 with a step-through frame. Prices there change with the season, so check the page of the exact version and color.` },
      { q: 'What do the numbers 4.0, 5.0 and 6.0 mean?', a: 'They are equipment levels within one model: a higher number brings better brakes, suspension and display, sometimes a larger battery. The generation is the other number: Vado 2 and Vado 3 are different bikes with different motors. Compare both numbers when you look at a used one.' },
      { q: 'Can a Specialized Turbo be unlocked to go faster?', a: 'Do not count on it, and do not do it. A bike that helps past 28 mph, or whose motor exceeds the limit of its class, is no longer an e-bike under most state laws. It then needs registration and insurance as a moped or motor vehicle, and a crash may not be covered.' },
    ],
    body: (h) => `
<h2>Specialized electric bikes and three legal situations</h2>
${h.table(['Bike', 'Help stops at', 'Rule to check first'], [['Turbo Vado 2 5.0 IGH', `${V().topAssistMph} mph`, 'Class 3: age, helmet, shared paths'], ['Globe Haul ST', `${H().topAssistMph} mph`, 'Class 3 as sold; the optional throttle changes the class'], ['Turbo Levo 4 Alloy', 'not published', 'Trail access, decided by the land manager']], 'Speeds from Specialized’s US pages.', ['l', 'r', 'l'])}
<h2>The newer Vado 3</h2>
<p>Specialized now sells a third generation of the Vado in the US, as the Vado 3 EVO, with an 840 Wh battery, and the full-suspension Vado 3 X. The second generation stays on the site at lower prices. We show the second here because we have a verified photo of it; our photo of the third shows a frame that is not on the US site. If you compare them in a shop, look at the weight and at the width of the tires as much as at the motor.</p>
<h2>Sold by dealers, and what that changes</h2>
<p>Motor updates, class settings and battery warranty go through an authorized Specialized dealer. That helps with a class question, since a dealer can read the bike’s setting and tell you what the label should say. It also means a used Turbo without a dealer nearby is a risk: ask the seller for the bike’s registration in the Specialized app before paying.</p>
<h2>Where each one makes sense</h2>
<p>Take the Vado for a commute on roads, the Haul for children and groceries close to home, the Levo for trails that allow e-bikes. A Levo on a city commute wastes most of its price, and a Vado on singletrack is out of its depth. The ${h.a('electric-mountain-bike', 'mountain bike page')} and the ${h.a('class-3-e-bike', 'class 3 page')} go further on the last two points.</p>
<h2>Batteries, weights and what they tell you</h2>
<p>The Vado carries 710 Wh, the Haul 772, the Levo 840. These are large packs by the standards of this site, and they explain part of the weights: 59.7 lb for the Vado, 77.2 for the Haul, 57.3 for the Levo. Only the Levo is close to what one person can lift onto a hitch rack without help; for the other two, check the rack’s limit per bike, often 60 lb, and take the battery out before loading. The Haul’s page gives a load limit, 419 lb with the rider. The Vado’s page gives only the rack’s, 27 kg or about 60 lb, so a heavier rider should ask the dealer for the total the frame accepts.</p>
<h2>Throttle or no throttle</h2>
<p>None of the three is sold with a throttle. Specialized offers one for the Globe Haul as an accessory, limited to 20 mph. In California the maker asks owners to have a class 2 setting loaded when it is fitted. On the Turbo models, adding a throttle from another brand would void what the label says about the bike’s class and could end its warranty.</p>
<h2>Prices and model years</h2>
<p>On the day we read the site, the Vado 2 5.0 IGH was marked down from $5,249.99 to $4,749.99 while the Vado 3 EVO 5.0 was at $5,199.99. That pattern, the older generation discounted next to the new one, is the moment to compare them with care: the older bike keeps its dealer support, and the rebate caps of some programs fall between the two prices. Colorado’s income-qualified rebate, for one, stops at $5,000.</p>`,
  },
});
