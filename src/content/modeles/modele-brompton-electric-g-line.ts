import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, usd0, whm } from '../../lib/blocs';

const M = () => modele('brompton-electric-g-line')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-brompton-electric-g-line', group: 'modele', order: 37, modele: 'brompton-electric-g-line',
  related: ['folding-electric-bike', 'duel-heybike-helio-f-vs-brompton-electric-g-line', 'e-bike-battery', 'class-2-e-bike'],
  en: {
    slug: 'brompton-electric-g-line', nav: 'Brompton Electric G Line', card: 'The Brompton with big wheels: folded size, weight in two parts and range',
    title: 'Brompton Electric G Line 2026: Weight, Fold, US Figures',
    description: 'Brompton Electric G Line figures from the US site: $4,950, 20-inch wheels, 345 Wh, from 42.9 lb, folded size in inches, help to 20 mph and its likely class.',
    h1: 'Brompton Electric G Line: folded size, weight and US figures',
    intro: () => `The Electric G Line is the folding Brompton with 20-inch wheels, disc brakes and a battery in its front bag, ${usd0(M().priceUsd)} on the US site.`,
    resume: (h) => `Classic Bromptons roll on 16-inch wheels; the G Line moves to 20 inches, with wider tires and hydraulic disc brakes, so that rough streets and gravel stop being a problem. The electric version is listed at ${usd0(M().priceUsd)} on Brompton’s US site, read on ${h.date(M().readOn)}. It weighs from ${M().weightLb} lb with four gears, or 34.6 lb with the battery off, and folds to 28.3 by 26.2 by 16 inches. The battery holds ${M().batteryWh} Wh and sits in a bag at the front, which doubles as a small daypack. The specification table gives ${M().rangeMi} miles; a line higher on the same page says up to 50, so trust the table. The motor is tuned for the United States and stops at ${M().topAssistMph} mph. Brompton prints no wattage, no class and nothing about a throttle. Help to ${M().topAssistMph} mph makes it class 1 without a throttle and class 2 with one, and either class stays clear of the class 3 limits.`,
    faqs: (h) => [
      { q: 'How heavy is the Brompton Electric G Line to carry?', a: `From ${M().weightLb} lb complete, and 34.6 lb once the battery bag is off. At that weight you can lift it onto a train, but not carry it up three floors every evening. The non-electric G Line starts about ten pounds lighter than the electric one.` },
      { q: 'How long does the battery last?', a: `Brompton gives ${M().rangeMi} miles for ${M().batteryWh} Wh, about ${whm(M())!.toFixed(1)} Wh a mile at the top of the range. A full charge takes 4 hours with the 2 A charger in the box and costs about ${charge(h)} at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh.` },
      { q: 'Is it allowed in buildings that ban uncertified e-bikes?', a: 'The page states that the e-bike system meets UL 2849 and New York City’s rules for the sale and use of e-bikes. Landlords and offices can still set their own policy. Keep the certificate and the invoice, and charge with the original charger.' },
      { q: 'Does the Electric G Line qualify for rebates?', a: `At ${usd0(M().priceUsd)} it just fits under Colorado’s ${usd0(aide('co-ceo-rebate').priceCap)} price cap for the income-qualified rebate. Rhode Island pays a share of the price up to a ceiling of ${usd0(aide('ri-oer').amountStandard)} without an income test. You normally have to buy from a participating shop in the state.` },
    ],
    body: (h) => `
<h2>Why the fold costs so much</h2>
<p>A folding e-bike at a quarter of this price also has 20-inch wheels and a similar battery. What Brompton sells is the package: three parts that lock together, clamps that line themselves up, a 16-inch depth that fits beside a train seat. If your bike must come inside with you every day, office, apartment, restaurant, that is worth paying for. If it only has to fit in a car once a month, it is not.</p>
<h2>Three sizes, one frame</h2>
<p>The frame comes in one size, with small, medium and large stems and seat posts. Medium and large change the folded height slightly. Try the fold in the shop, ten times, with the battery bag on and off: the first folds are slow, and the habit is what you are buying.</p>
<h2>City use and the law</h2>
<p>At ${M().topAssistMph} mph the bike is treated like a bicycle in most states. The points that vary are sidewalks, where a city can forbid riding even when the state does not, and trains, where the operator decides if a folded e-bike counts as luggage. Walk it, folded or not, when in doubt. The ${h.a('e-bike-law-checker', 'law checker')} gives your state’s line on sidewalks and helmets, and the ${h.a('folding-electric-bike', 'folding bike page')} covers trains and elevators.</p>
<h2>Four gears on hills</h2>
<p>The four-speed version is the simple one. Compare the number of gears on the exact page you order from: the weight and the price change with it. On steep streets, test the start from a standstill with the assist at its lowest setting: that is the moment a small battery and a wide gear gap are felt.</p>`,
  },
});
