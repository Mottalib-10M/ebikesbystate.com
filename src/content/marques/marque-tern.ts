import { defineGuide } from '../../lib/guide-types';
import { MODELES } from '../../lib/engine/modeles';
import { usd0 } from '../../lib/blocs';

const L = () => MODELES.filter((m) => m.brand === 'Tern');
const min = () => L()[0], max = () => L()[L().length - 1];

export default defineGuide({
  id: 'marque-tern', group: 'marque', order: 50,
  related: ['electric-cargo-bike', 'modele-tern-gsd-s10', 'modele-tern-quick-haul-d8', 'e-bike-rebates'],
  outil: { kind: 'grille', marque: 'Tern' },
  en: {
    slug: 'tern-electric-bikes', nav: 'Tern electric bikes', card: 'Four cargo bikes side by side, from the short Quick Haul to the fat-tire Orox',
    title: 'Tern Electric Bikes 2026: GSD, Quick Haul, Orox Compared',
    description: 'Tern electric bikes in the US in 2026: GSD S10, Quick Haul D8, Quick Haul Long D9 and Orox S12 compared on price, weight, battery and how much they may carry.',
    h1: 'Tern electric bikes: which cargo bike for which load',
    intro: () => `Tern’s cargo e-bikes on this site run from ${usd0(min().priceUsd)} to ${usd0(max().priceUsd)}, two of them at a sale price. All four stop helping at 20 mph; what changes is the weight they may carry and the ground they ride on.`,
    resume: () => `Tern makes compact cargo bikes with Bosch mid-drive motors, sold through dealers. The four on this page cover most uses. The Quick Haul D8 is the short and light one, 50.3 lb, for errands and one child. The Quick Haul Long D9 stretches the rack for two children and raises the gross limit to 419 lb. The GSD S10 goes to 463 lb, with space for two batteries. The Orox S12 has the same 463 lb limit on pavement and swaps small wheels for 27.5 by 4 inch tires made for dirt, sand and snow. Tern quotes a gross limit that includes the bike itself, unlike makers who quote a payload, so subtract the bike’s weight before comparing with another brand. None of the four US pages prints a class or mentions a throttle. With help to 20 mph they can only be class 1 or class 2, and the label on the frame says which. That keeps all four clear of the class 3 age limits and path bans.`,
    faqs: () => [
      { q: 'Which Tern is best for two children?', a: 'The Quick Haul Long D9 and the GSD S10 both have a rack long enough. The first leaves about 354 lb for rider and load once its own weight is taken off, the second about 381 lb. The GSD costs more; its second battery bay and higher rack rating are what you pay for.' },
      { q: 'Are Tern e-bikes class 1 or class 2?', a: 'Tern’s US pages do not say. They give a 20 mph limit and no word on a throttle, which fits class 1. Some rebate programs and trail managers ask for the class in writing: use the frame label, or ask the dealer for the compliance sheet.' },
      { q: 'Is the Orox cheaper than the GSD?', a: 'Not necessarily. At the time of reading, Tern’s US page showed the Orox S12 and the Quick Haul Long D9 at a sale price, without the regular one. Prices change during the year. Compare the two at a dealer on the same day, with the same battery size, before deciding on price.' },
    ],
    body: (h) => `
<h2>Tern electric bikes: payload worked out the same way for all four</h2>
<p>Gross limit minus the weight of the bike gives what is left for you, your passengers and the bags.</p>
${h.table(['Bike', 'Gross limit', 'Bike weight', 'Left for rider and load'], [['Quick Haul D8', '330.7 lb', '50.3 lb', '280 lb'], ['Quick Haul Long D9', '419 lb', '64.6 lb', '354 lb'], ['GSD S10', '463 lb', '82.3 lb', '381 lb'], ['Orox S12, pavement', '463 lb', '81.8 lb', '381 lb'], ['Orox S12, off pavement', '397 lb', '81.8 lb', '315 lb']], 'Tern’s figures from its US pages; last column is our subtraction.', ['l', 'r', 'r', 'r'])}
<h2>How to choose among them</h2>
<p>Weigh the trip you make most, not the one you dream of. A rider of 170 lb with one child and groceries stays under 280 lb, and the Quick Haul D8 does that job at the lowest price and weight. A second child moves you to the long version. The GSD and the Orox are for riders who use the bike instead of a car, every day, loaded. Between those two, the question is pavement or not.</p>
<h2>Other Terns sold in the US</h2>
<p>Tern also lists the HSD, the NBD, the Vektron and several trim levels of the GSD and the Quick Haul. They are not here because we found no free-license photo that shows the right model clearly. Their frames follow the same logic: the trim letter tells you the gears and the number of speeds, and the motor changes with it.</p>
<h2>Rebates and cargo bonuses</h2>
<p>Some programs pay more for a cargo bike, and some cap the price. The GSD goes over several caps that the Quick Haul models respect. The ${h.a('e-bike-rebates', 'rebate checker')} applies both rules to the price you enter.</p>
<h2>Motors and batteries</h2>
<p>The Quick Haul D8 uses Bosch’s Active Line Plus, 50 Nm, the quiet motor for moderate loads. The Quick Haul Long D9 and the GSD S10 use the Cargo Line, 85 Nm, made to start a loaded bike on a hill. The Orox uses the Performance Line CX with the same 85 Nm. Batteries go from 400 Wh on the D8 to 725 Wh on the Orox, and the GSD and the Orox can carry a second one. A full charge costs cents in every case; what a second battery buys is range with a load, when the claimed miles melt fastest.</p>
<h2>Seats, rails and other extras</h2>
<p>A cargo bike’s price is rarely the final one. Child seats or a padded bench, side rails, foot rests, panniers and a rain cover are sold separately and can add several hundred dollars. Ask the dealer for a quote with the exact kit for your family, and have it fitted before the first ride: Tern rates each rack and each accessory for a given load, and the lowest figure in the chain is the one that applies.</p>
<p>Two habits help in the shop. Load the bike with sandbags or a willing child, then use the center stand: that is the movement you will repeat every day. And ask for a ride in the lowest assist mode, which is what the top of Tern’s range figures assumes.</p>`,
  },
});
