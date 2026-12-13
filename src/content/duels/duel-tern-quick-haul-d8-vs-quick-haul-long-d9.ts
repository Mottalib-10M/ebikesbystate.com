import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, usd0, whm } from '../../lib/blocs';

const A = () => modele('tern-quick-haul-d8')!, B = () => modele('tern-quick-haul-long-d9')!;
const reste = (m: { grossLb?: number | null; weightLb: number | null }) => (m.grossLb! - m.weightLb!).toFixed(0);

export default defineGuide({
  id: 'duel-tern-quick-haul-d8-vs-quick-haul-long-d9', group: 'duel', order: 68, duel: ['tern-quick-haul-d8', 'tern-quick-haul-long-d9'],
  pourQui: ['One child, a shared hallway and a doorstep to clear every morning.', 'Two children, or one heavy rider with one child: the load stays inside Tern’s limit.'],
  related: ['modele-tern-quick-haul-d8', 'electric-cargo-bike', 'marque-tern', 'e-bike-rebates'],
  en: {
    slug: 'tern-quick-haul-d8-vs-quick-haul-long-d9', nav: 'Tern Quick Haul vs Quick Haul Long', card: 'One child or two: what the longer frame changes besides its length',
    title: 'Tern Quick Haul D8 vs Quick Haul Long D9: 2026 Figures',
    description: 'Tern Quick Haul D8 vs Quick Haul Long D9: weight, motor torque, rack limit, battery and load left for you and the children, from Tern’s US pages read in 2026.',
    h1: 'Tern Quick Haul D8 vs Tern Quick Haul Long D9',
    intro: () => `Tern Quick Haul D8 vs Quick Haul Long D9 comes down to passengers. For two children, choose the Long: Tern designed it to carry two, while the short D8 takes one. The D8 weighs ${A().weightLb} lb and lists at ${usd0(A().priceUsd)}; the Long was on sale at ${usd0(B().priceUsd)}.`,
    resume: (h) => `The two Quick Hauls share a name, 20-inch wheels and a Bosch mid-drive, yet they are built for different families. The Quick Haul D8 is a short cargo bike: ${A().weightLb} lb, a Bosch Active Line Plus motor with 50 Nm of torque, a ${A().batteryWh} Wh battery and a rear rack rated for 110 lb, which Tern lists for one passenger. The Quick Haul Long D9 stretches the rear to carry two children: a rack rated for 198 lb, seats included, a Cargo Line motor with 85 Nm, ${B().batteryWh} Wh, and ${B().weightLb} lb on the scale. Tern’s gross limits count the bike, so subtract its weight: about ${reste(A())} lb remain for rider and load on the D8, about ${reste(B())} lb on the Long. Both stop helping at ${A().topAssistMph} mph. The D8 has a regular price of ${usd0(A().priceUsd)}; Tern marks the Long’s ${usd0(B().priceUsd)} as a sale price without giving the regular one, so we do not call either the better deal. Figures read on ${h.date(A().readOn)} and ${h.date(B().readOn)}.`,
    faqs: () => [
      { q: 'Can the Tern Quick Haul D8 carry two children?', a: 'Tern lists it for one passenger, and its rear rack is rated for 110 lb. The Long has a rack rated for 198 lb and the length for two seats in a row. If a second child is likely within a few years, the short bike is the one you would have to replace. Ask the dealer which seats fit, since seats have limits of their own.' },
      { q: 'Is the stronger motor of the Long worth it?', a: 'On flat streets with one light passenger, 50 Nm is enough for a bike that stops helping at 20 mph. On a hill with two children and bags, the 85 Nm of the Cargo Line matters, because the load pushes back on every turn of the cranks. Both are Bosch mid-drives and use the bike’s gears, so shifting down before the climb helps either one.' },
      { q: 'Which one is easier to live with in an apartment?', a: `The D8, by ${(B().weightLb! - A().weightLb!).toFixed(0)} lb and by length. At ${A().weightLb} lb it is still heavy to carry up a flight of stairs, but one person can lift it over a step. The Long is a bike for a garage, a ground-floor room or an elevator with some depth. Measure the elevator before you visit the shop.` },
      { q: 'Do they follow the same state rules?', a: 'Yes. Both stop helping at 20 mph, so class 3 ages and path limits do not reach them. Tern prints no class and says nothing of a throttle, so the frame label has the last word between class 1 and class 2. Helmet rules for children on the back differ by state and apply to both bikes in the same way.' },
    ],
    body: (h) => `
<h2>Tern Quick Haul D8 vs Quick Haul Long D9: start from the load</h2>
<p>Add up a normal trip. A rider of 170 lb, a child of 45 lb, a seat of 10 lb and a school bag come to about 230 lb. That fits the D8’s margin of ${reste(A())} lb, with some room. Add a second child of the same weight with a second seat and the total is close to 285 lb: past the D8, and inside the ${reste(B())} lb of the Long. The rider has a limit too, 264.6 lb on both.</p>
${h.table(['Sample trip', 'Total', 'Quick Haul D8', 'Quick Haul Long D9'], [['Rider 170 lb, bags 30 lb', '200 lb', 'fits', 'fits'], ['Rider 170 lb, one child and seat 55 lb, bag 5 lb', '230 lb', 'fits', 'fits'], ['Rider 170 lb, two children and seats 110 lb, bag 5 lb', '285 lb', 'over the limit', 'fits'], ['Rider 220 lb, two children and seats 130 lb', '350 lb', 'over the limit', 'fits, 4 lb to spare']], `Limits: ${reste(A())} lb and ${reste(B())} lb, Tern’s gross limit minus the weight of the bike.`, ['l', 'r', 'l', 'l'])}
<h2>Range claims under load</h2>
<p>Tern claims ${A().rangeMi} miles for the D8 and ${B().rangeMi} for the Long. The short bike gets further on paper with the smaller battery: ${whm(A())!.toFixed(1)} Wh a mile at the top claim, against ${whm(B())!.toFixed(1)}. That gap says more about how each figure was obtained than about your commute. With passengers, plan on the low end of each claim. For a daily school run of 6 miles, either battery covers several days.</p>
<h2>What to check at the shop</h2>
<ul><li>Ride each with weight on the rack. A bag of dog food tells you more than an empty test ride.</li><li>Put the bike on its stand and pull it off again: that is where a loaded cargo bike tips.</li><li>Ask for the price of the bike with seats, rails and footrests. On a bike for two children the accessories add up.</li><li>Ask whether the Long’s sale price still runs, and what the price is without it.</li></ul>
<h2>Rebates</h2>
<p>Several programs pay more for a cargo bike, and each has its own definition of one. Colorado’s voucher asks for an extended frame rated for at least 100 lb of load; it adds ${usd0(aide('co-ceo-rebate').amountCargoExtra)} to the standard amount. The Long’s stretched rear fits that wording more plainly than the short D8, whose status the program should confirm. Portland, Bentonville and Alameda County also have a cargo amount. The ${h.a('e-bike-rebates', 'rebate checker')} shows what applies where you live, and the ${h.a('electric-cargo-bike', 'cargo bike page')} lists the other models.</p>
<h2>Our reading</h2>
<p>With one child and no plan for a second, the D8 is the simpler bike: lighter, shorter, cheaper to store. With two children, or a rider who uses up most of the margin alone, the Long is the one that stays inside Tern’s limits. The decision rests on weight, not on price.</p>`,
  },
});
