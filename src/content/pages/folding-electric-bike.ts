import { defineGuide } from '../../lib/guide-types';
import { MODELES, parCategorie, nomModele } from '../../lib/engine/modeles';
import { tableModeles } from '../../lib/blocs';

const H = () => parCategorie('folding')[0];
const legers = () => MODELES.filter((m) => m.weightLb).sort((a, b) => a.weightLb! - b.weightLb!);

export default defineGuide({
  id: 'folding-electric-bike', group: 'velos', order: 4,
  related: ['electric-bike-for-adults', 'e-bike-battery', 'e-bike-models-compared', 'class-2-e-bike'],
  outil: { kind: 'grille', categorie: 'folding' },
  en: {
    slug: 'folding-electric-bike', nav: 'Folding e-bikes', card: 'Weight, wheel size and what a folding bike may ride where',
    title: 'Folding Electric Bike 2026: Weight, Range and US Rules',
    description: 'Folding electric bike figures for 2026: weight, battery and wheel size from the maker’s page, the lightest bikes compared, and the class rules that apply.',
    h1: 'Folding electric bike: the figures that matter when you carry it',
    intro: () => `A folding electric bike is chosen on its weight first: you will lift it. Here are the bikes that fold, with the maker’s weight.`,
    resume: (h) => `Folding e-bikes trade wheel size and battery for a package you can lift into a car trunk, a train or a closet. ${H() ? `The folding bike on this site, the ${nomModele(H())}, weighs ${H().weightLb} lb on its maker’s page, with ${H().batteryWh} Wh of battery, ${H().wheel ?? '20-inch'} wheels and ${H().throttle ? 'a throttle' : 'no throttle'}.` : ''} That is the honest tension of the category: every watt-hour adds weight, and weight is what you feel on the stairs. Legally, a folding e-bike is no different from any other: its class comes from the motor and the speed where help stops, so most are class 1 or class 2 at 20 mph and ride where those classes ride. What changes is transit: rail and bus operators set their own rules for folded e-bikes and their batteries, separate from state e-bike law. Figures read on ${h.date(h.P.retrieved_at)}.`,
    faqs: () => [
      { q: 'How heavy is a folding electric bike?', a: `Heavier than people expect, because the battery and motor weigh the same on a small frame. ${H() ? `The ${nomModele(H())} is ${H().weightLb} lb on its maker’s page.` : ''} Compare the maker’s weight with and without the battery when both are given, and lift one in a shop before buying if you will carry it up stairs.` },
      { q: 'Can I take a folding e-bike on a train or bus?', a: 'It depends on the operator, not on state e-bike law. Many transit agencies accept a folded bike as luggage but set rules for lithium batteries or e-bikes in general. Read your transit agency’s bike policy; this site does not cover transit rules.' },
      { q: 'Are folding e-bikes class 2?', a: 'Many are, with a throttle that stops at 20 mph; some are class 1. The class comes from the throttle and the speed where help stops, not from the frame. Check the label and the maker’s figures, or use the class finder.' },
      { q: 'Do small wheels change the range?', a: 'Range depends mostly on the battery, the rider and the assist level. Small wheels with wide tires roll differently, but the maker’s range claim already reflects its own test. Compare batteries in watt-hours, which the battery page turns into watt-hours per mile.' },
    ],
    body: (h) => `
<h2>The folding electric bike on this site</h2>
${tableModeles(h, 'folding', 'Maker figures, read on the product page.')}
<p>${H()?.photo.note ?? ''}</p>
<h2>Weight against everything else</h2>
<p>On this site the lightest bike is the ${legers()[0] ? `${nomModele(legers()[0])} at ${legers()[0].weightLb} lb` : 'one listed first in the tool'}, and the heaviest weighs ${legers().length ? `${legers()[legers().length - 1].weightLb} lb` : 'much more'}. A folding frame only helps if you can lift the result. Look at three things together: the weight, the folded size, and whether the battery comes out, which some riders do to lighten the bike before carrying it.</p>
<h2>Where a folding e-bike may ride</h2>
<p>Exactly where any bike of its class may ride. A class 1 or class 2 folding bike follows the state rules for those classes: bike lanes and, in most states, shared paths unless a local rule closes them. If a folding bike has a 28 mph mode, the class 3 rules follow it. The ${h.a('class-2-e-bike', 'class 2 page')} and the ${h.a('e-bike-law-checker', 'law checker')} give the detail.</p>
<h2>Charging in a small home</h2>
<p>Folding bikes often live indoors, so the battery is charged where you sleep. Use the maker’s charger, do not charge a damaged pack, and prefer a bike whose electrical system is certified to UL 2849, which some rebate programs require. The ${h.a('e-bike-battery', 'battery page')} explains capacity and the cost of a charge.</p>
<h2>Folded size: the three numbers to ask for</h2>
<p>Makers print a folded size as length, width and height, and the smallest of the three decides where the bike fits. Brompton gives 28.3 by 26.2 by 16 inches for the Electric G Line, Heybike 35.4 by 20.5 by 26 inches for the Helio F. Sixteen inches slide beside a seat or under a counter; twenty do not always. Measure the trunk, the closet or the gap beside your desk before you read any review, and add an inch for the handlebar grips and pedals that stick out.</p>
<p>Ask also how the folded bike stays closed. A magnet or a strap holds it on a flat floor and lets go on a staircase. A frame that locks onto itself can be picked up by the saddle or rolled on its own wheels. If you can, fold the bike ten times in the shop: the difference between ten seconds and a minute decides whether you will still fold it in three months.</p>
<h2>Trains, buses, elevators and planes</h2>
<p>Transit agencies write their own rules. Many accept a folded bike at any hour where a full-size one is banned at peak times; some exclude batteries above a given size or ask for a UL mark. Building managers may have their own policy on charging. Airlines refuse batteries of this size in the cabin and usually in the hold, so a folding e-bike travels by car, bus or train. State law has no say in any of this: look up the operator’s page and keep a copy on your phone.</p>
<p>If your trip mixes a train and a ride at each end, test the whole sequence once on a day off, with your bag, before you count on it for work, and time the fold with gloves on.</p>`,
  },
});
