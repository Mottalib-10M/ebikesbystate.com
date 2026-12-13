import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { usd0 } from '../../lib/blocs';
import { coutCharge } from '../../lib/engine/couts';

const A = () => modele('trek-verve-plus-2-lowstep')!, B = () => modele('tenways-cgo600-pro')!;

export default defineGuide({
  id: 'duel-trek-verve-plus-2-vs-tenways-cgo600-pro', group: 'duel', order: 66, duel: ['trek-verve-plus-2-lowstep', 'tenways-cgo600-pro'],
  pourQui: ['An upright ride with a child seat or panniers, a stiff hip, and a shop that assembles the bike and looks after it.', 'A third-floor apartment and a flat commute: 37 lb on the shoulder, and a local mechanic who agrees to service it.'],
  related: ['modele-trek-verve-plus-2-lowstep', 'modele-tenways-cgo600-pro', 'electric-bike-for-adults', 'e-bike-vs-car-cost'],
  en: {
    slug: 'trek-verve-plus-2-vs-tenways-cgo600-pro', nav: 'Trek Verve+ 2 vs Tenways CGO600', card: 'Comfort from a shop, or a light bike by mail: two quiet 20 mph commuters',
    title: 'Trek Verve+ 2 vs Tenways CGO600 Pro: 2026 City Commuters',
    description: 'Trek Verve+ 2 vs Tenways CGO600 Pro: a dealer-sold comfort bike against a 37 lb city bike sold online, on price, weight, battery and class, for 2026 buyers.',
    h1: 'Trek Verve+ 2 Lowstep vs Tenways CGO600 Pro',
    intro: () => `Trek Verve+ 2 vs Tenways CGO600 Pro compares two calm city bikes: both stop helping at ${A().topAssistMph} mph and carry about the same battery. The Tenways is ${(A().weightLb! - B().weightLb!).toFixed(0)} lb lighter, and ${usd0(A().listPriceUsd! - B().listPriceUsd!)} cheaper at regular prices; the Trek has a suspension fork, a rack and a class on its page.`,
    resume: (h) => `For a city commute at ${A().topAssistMph} mph, these two sit at either end of the same shelf. The Tenways CGO600 Pro is built light: ${B().weightLb} lb bare, 41 lb with fenders and lights, a ${B().motorW} W rear hub motor with 45 Nm, ${B().batteryWh} Wh, and a chain or a Gates belt. Its regular price is ${usd0(B().listPriceUsd)}, marked down to ${usd0(B().priceUsd)} when we read the page, and it is sold online. The Trek Verve+ 2 Lowstep is built for comfort: ${A().weightLb} lb, a Bosch mid-drive, ${A().batteryWh} Wh, a low frame, a suspension fork and a rack, sold through Trek dealers at ${usd0(A().listPriceUsd)}, marked down to ${usd0(A().priceUsd)}. Trek labels its bike class 1, the class with the widest access. Tenways prints no class and says nothing of a throttle, so you need to see the label before relying on path rules. If you carry the bike upstairs every day, the figures point to the Tenways. If you want upright riding, a place to bring it for service and a class in writing, they point to the Trek. Read in December 2026 on both US sites.`,
    faqs: (h) => [
      { q: 'Which is better for an apartment on the third floor?', a: `The Tenways, at ${B().weightLb} lb before accessories. The Verve+ 2 weighs ${A().weightLb} lb in size medium, a difference you feel at every landing. On either bike, check that the battery comes out with a key, so you can charge it indoors and leave the bike below.` },
      { q: 'Which costs less to run?', a: `There is nothing in it. A full charge is about ${(coutCharge(A().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢ for the Trek and ${(coutCharge(B().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢ for the Tenways at the U.S. average home price. Tires, brake pads and a chain or belt cost far more over a year than electricity does.` },
      { q: 'Are both bikes class 1?', a: 'Trek prints class 1 for the Verve+ 2. Tenways does not print a class. Its figures, pedal help to 20 mph and no throttle mentioned, look like class 1, but the frame label is what an officer or a park ranger reads. Ask Tenways for a photo of the label if a trail near you takes class 1 only.' },
    ],
    body: (h) => `
<h2>Mid-drive or hub motor in a city</h2>
<p>The Trek’s Bosch motor works through the gears, which helps on a climb with bags. The Tenways pushes from the rear wheel through a torque sensor, so it responds to how hard you press; on flat streets the two feel alike, and the hub version has fewer wearing parts in the drivetrain. Neither page gives a hill grade it can climb, and we do not guess one.</p>
<h2>Sold in a shop, sold online</h2>
<p>A shop assembles the Trek, adjusts it and handles the warranty in person. The Tenways arrives in a box, to be finished at home. Before ordering, call a local shop and ask whether it services hub-motor bikes bought elsewhere; some do not. That answer is worth part of the price difference.</p>
<h2>What to add to the price</h2>
<p>The Trek comes with a rack rated at 60 lb, fenders and a kickstand in its photos. On the Tenways, list what is in the box for the version you pick, then add a lock and, if you carry bags, a rack. The ${h.a('e-bike-vs-car-cost', 'commute calculator')} shows how many weeks of driving either total represents.</p>
<h2>Fit and riding position</h2>
<p>The Trek’s low step-through frame and high bars suit riders who stop often, carry a child seat or have a stiff hip. The CGO600 Pro shown here has a straight top tube and a longer reach, closer to a fitness bike. Frame height is the first filter: if you cannot stand over the tube with both feet flat, the lighter weight will not help you. Both brands publish size charts by rider height; measure your inseam before you read them.</p>`,
  },
});
