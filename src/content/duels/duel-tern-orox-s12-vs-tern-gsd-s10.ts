import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { usd0, whm } from '../../lib/blocs';

const A = () => modele('tern-orox-s12')!, B = () => modele('tern-gsd-s10')!;

export default defineGuide({
  id: 'duel-tern-orox-s12-vs-tern-gsd-s10', group: 'duel', order: 67, duel: ['tern-orox-s12', 'tern-gsd-s10'],
  pourQui: ['A dirt driveway, a snowy winter or a weekend with camping gear: four-inch tires where the pavement ends.', 'Paved school runs, where 20-inch wheels keep the children low and the bike still fits an ordinary rack.'],
  related: ['modele-tern-gsd-s10', 'marque-tern', 'fat-tire-electric-bike', 'electric-cargo-bike'],
  en: {
    slug: 'tern-orox-s12-vs-tern-gsd-s10', nav: 'Tern Orox S12 vs GSD S10', card: 'Same gross limit, different ground: four-inch tires for trails or 20-inch wheels for town',
    title: 'Tern Orox S12 vs Tern GSD S10: 2026 Trail or Town Cargo',
    description: 'Tern Orox S12 vs GSD S10: same 463 lb limit and 20 mph help, but big fat tires against small wheels. Price, battery, weight and where each may ride in 2026.',
    h1: 'Tern Orox S12 vs Tern GSD S10',
    intro: () => `Tern rates both for 463 lb in all. The Orox rolls on 27.5 by 4 inch tires and costs ${usd0(A().priceUsd)} at its sale price; the GSD keeps to 20-inch wheels and costs ${usd0(B().priceUsd)}.`,
    resume: (h) => `The Orox S12 and the GSD S10 are the two heavy haulers of the Tern range, and they share more than their looks suggest: a 463 lb gross limit on pavement, a 286.6 lb limit for the rider, a 220 lb rear rack, 85 Nm of Bosch torque, help that stops at ${A().topAssistMph} mph, a frame that takes two batteries and about ${A().weightLb!.toFixed(0)} lb on the scale. The ground they are made for sets them apart. The Orox has four-inch tires and is rated for 397 lb off pavement; it is a bike for gravel, snow, hunting land and long rides with camping gear. The GSD has small wheels and a short body, which keep children and bags low and let it park in a normal rack. The Orox comes with ${A().batteryWh} Wh, the GSD with ${B().batteryWh} Wh. On ${h.date(A().readOn)} Tern’s US page showed the Orox at a sale price, ${usd0(A().priceUsd)}, without its regular price, and the GSD at a regular ${usd0(B().priceUsd)}: ask your dealer for both regular prices before you compare them.`,
    faqs: () => [
      { q: 'Can the Tern Orox carry children like the GSD?', a: 'The rear racks share a 220 lb rating; check on Tern’s accessory list which seats and rails fit each one. The Orox sits higher on its large wheels, so loading a child takes more effort and the weight rides higher. For daily school runs the GSD’s 20-inch wheels are the easier choice.' },
      { q: 'Is the Orox allowed on mountain bike trails?', a: `That depends on the class on its label and on who owns the trail. Tern’s page gives ${A().topAssistMph} mph and no class. Land agencies that open trails to e-bikes usually open them to class 1, and some close soft trails to all e-bikes in wet seasons. Ask before you haul it there.` },
      { q: 'Which goes farther on one battery?', a: `Tern claims ${A().rangeMi} miles for the Orox and 28 to 61 for the GSD. The Orox pack is ${(A().batteryWh! / B().batteryWh! * 100 - 100).toFixed(0)}% larger, yet the claim is about half as long again: ${whm(A())!.toFixed(1)} Wh a mile against ${whm(B())!.toFixed(1)}. Wide soft tires use more energy, not less, so treat the Orox’s top figure with care.` },
    ],
    body: (h) => `
<h2>Choose by surface, then by price</h2>
<p>If most of your miles are paved, four-inch tires are a cost: more drag, more noise, tubes and tires that few shops stock. If your road is dirt, sand or snow for part of the year, small wheels are the problem, and no accessory fixes it. Be strict about how many of your rides leave the pavement: if few do, the GSD’s format serves you better, whatever the sale price says.</p>
<h2>Loads off pavement</h2>
<p>Tern lowers the Orox’s gross limit from 463 to 397 lb on rough ground. Take off its ${A().weightLb} lb and about ${(397 - A().weightLb!).toFixed(0)} lb remain for the rider and the gear. With a 200 lb rider, ${(397 - A().weightLb! - 200).toFixed(0)} lb are left for bags, water and a second battery.</p>
<h2>Same speed, same rules</h2>
<p>Neither bike is a class 3, so age limits for that class do not reach them. Path access follows the class on the label, and public land follows its manager: the ${h.a('electric-mountain-bike', 'page on mountain trails')} explains who decides. For winter and sand, the ${h.a('fat-tire-electric-bike', 'fat tire page')} adds what beach towns and parks restrict.</p>
<h2>Storage</h2>
<p>Measure your space first. The Orox has a wheelbase of about 53 inches in size M and full-size fat wheels; the GSD keeps the footprint of an ordinary bike and its stem folds down for parking.</p>`,
  },
});
