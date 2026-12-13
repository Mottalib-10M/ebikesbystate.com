import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { usd0, whm } from '../../lib/blocs';

const A = () => modele('heybike-helio-f')!, B = () => modele('brompton-electric-g-line')!;

export default defineGuide({
  id: 'duel-heybike-helio-f-vs-brompton-electric-g-line', group: 'duel', order: 65, duel: ['heybike-helio-f', 'brompton-electric-g-line'],
  pourQui: ['A second bike that lives in a car trunk or an RV and gets unfolded for a few rides a month, with a throttle for the lazy ones.', 'A commuter who folds twice a day on a platform, slides the bike under a desk and wants a dealer and a seven-year frame warranty behind it.'],
  related: ['modele-heybike-helio-f', 'modele-brompton-electric-g-line', 'folding-electric-bike', 'e-bike-battery'],
  en: {
    slug: 'heybike-helio-f-vs-brompton-electric-g-line', nav: 'Heybike Helio F vs Brompton G Line', card: 'Folding bikes on 20-inch wheels: nearly the same weight, more than three times the price',
    title: 'Heybike Helio F vs Brompton Electric G Line: 2026 Duel',
    description: 'Heybike Helio F vs Brompton Electric G Line: two folding e-bikes on 20-inch wheels compared on price, weight, battery, range claim, folded size and class, 2026.',
    h1: 'Heybike Helio F vs Brompton Electric G Line',
    intro: () => `Heybike Helio F vs Brompton Electric G Line is a match between two folding e-bikes on 20-inch wheels, ${A().weightLb} lb and ${B().weightLb} lb. One is ${usd0(A().listPriceUsd)} at its regular price, the other ${usd0(B().priceUsd)}. The spec sheet explains part of the gap, the fold explains most of it.`,
    resume: (h) => `On paper these two are closer than their prices suggest. The Heybike Helio F weighs ${A().weightLb} lb with a ${A().batteryWh} Wh battery; the Brompton Electric G Line weighs ${B().weightLb} lb in its lightest version with ${B().batteryWh} Wh. Both stop helping at ${A().topAssistMph} mph and both roll on 20-inch wheels. The Heybike has a regular price of ${usd0(A().listPriceUsd)} on its US page and was on sale at ${usd0(A().priceUsd)}; the Brompton costs ${usd0(B().priceUsd)}. The range lines show two ways of writing a claim: Heybike says up to ${A().rangeMaxMi} miles, Brompton ${B().rangeMi}, on batteries of almost the same size. The fold is where the money goes. Brompton gives 28.3 by 26.2 by 16 inches, and its parts stay together as a package you can roll or lift without the battery, at 34.6 lb. Heybike gives 35.4 by 20.5 by 26 inches. Neither maker prints a class, though Heybike says its bike has a throttle, which points to class 2. Read on ${h.date(A().readOn)} and ${h.date(B().readOn)}.`,
    faqs: () => [
      { q: 'Which one folds smaller?', a: 'The Brompton, by volume: 28.3 x 26.2 x 16 in is about 11,900 cubic inches, against about 18,900 for the Heybike at 35.4 x 20.5 x 26 in. The difference that matters on a train is the 16-inch depth, which lets it stand beside your legs or under a desk.' },
      { q: `Can the Helio F really go ${A().rangeMaxMi} miles?`, a: `That claim assumes ${whm(A())!.toFixed(1)} Wh for each mile, well below what most riders use. It is the maker’s best case. Brompton’s top figure assumes ${whm(B())!.toFixed(1)}. Since the two batteries are within ${Math.abs(A().batteryWh! - B().batteryWh!)} Wh of each other, expect similar distances at similar speed and effort.` },
      { q: 'Can I take a folding e-bike on a train or a plane?', a: 'Trains and buses set their own rules, and many take a folded bike as luggage. Planes are different: e-bike batteries of this size are far above the limits airlines apply to lithium batteries in the cabin. Ask the carrier before you buy a bike for that purpose.' },
    ],
    body: (h) => `
<h2>What the dearer bike gives you</h2>
<p>With the Brompton, a hand-brazed steel frame, hinge clamps that align themselves, hydraulic disc brakes, a battery in a bag that comes off the front, a dealer network and a seven-year frame warranty. With the Heybike, a throttle, a torque sensor and a price most buyers of a second bike can accept. If the bike spends its life in a car trunk or an RV, the Brompton’s fold is wasted money. If you fold it twice a day on a platform, it is the reason to buy it.</p>
<h2>Weight without the battery</h2>
<p>Both are near 40 lb ready to ride, too much for a long flight of stairs. Brompton publishes 34.6 lb without the battery, so you can carry the two parts in two hands. Heybike does not give that figure.</p>
<h2>Class and paths</h2>
<p>At ${A().topAssistMph} mph, neither can be a class 3. A throttle makes a bike class 2, and a few trail systems accept class 1 only. Check the label on the frame, then your state in the ${h.a('e-bike-law-checker', 'law checker')}. The ${h.a('folding-electric-bike', 'folding bike page')} has the storage questions to ask before you order.</p>
<h2>Small print on the Heybike page</h2>
<p>Heybike’s page gives two top speeds, 20 mph in its questions and answers and 25 km/h, about 15.5 mph, in its specification table. The first matches the US version. It is the kind of mismatch to settle with the seller before paying, along with the class label and the maximum load, which the page leaves out.</p>`,
  },
});
