import { defineGuide } from '../../lib/guide-types';
import { parCategorie, nomModele } from '../../lib/engine/modeles';
import { tableModeles, usd0, aide } from '../../lib/blocs';

const L = () => parCategorie('cargo');

export default defineGuide({
  id: 'electric-cargo-bike', group: 'velos', order: 6,
  related: ['e-bike-rebates', 'e-bike-vs-car-cost', 'electric-bike-for-adults', 'e-bike-helmet-age-laws'],
  outil: { kind: 'grille', categorie: 'cargo' },
  en: {
    slug: 'electric-cargo-bike', nav: 'Cargo e-bikes', card: 'Longtails and compact haulers, passengers, and the cargo rebates',
    title: 'Electric Cargo Bike 2026: Models, Passengers, US Rebates',
    description: 'Electric cargo bikes in 2026: longtail and compact models on maker figures, passenger and helmet rules for children, and the extra rebate some programs pay.',
    h1: 'Electric cargo bikes: carrying kids and groceries, and what the law says',
    intro: () => `Electric cargo bikes carry children or a week of groceries; prices on this site run from ${usd0(Math.min(...L().map((m) => m.priceUsd!)))} to ${usd0(Math.max(...L().map((m) => m.priceUsd!)))}. Sort them by price, weight or battery.`,
    resume: (h) => `A cargo e-bike is built around a load: a long rear rack that takes child seats (a longtail), a short frame with big racks front and back (a compact), or a box in front. The ${L().length} cargo bikes on this site are ${L().map((m) => `the ${nomModele(m)} (${usd0(m.priceUsd)})`).join(', ')}. Legally they are e-bikes like any other, with a class set by the motor and the speed where help stops. What changes for families are passengers and helmets: helmet laws usually cover passengers as well as riders, California and Florida write it out for young passengers, and Illinois will bar riders under 18 from carrying passengers outside close family from January 2027. Several rebate programs pay more for a cargo bike: Colorado’s income-qualified voucher adds ${usd0(aide('co-ceo-rebate').amountCargoExtra)}, Portland’s ${usd0(aide('or-portland').amountCargoExtra)}. Figures read on ${h.date(h.P.retrieved_at)}.`,
    faqs: () => [
      { q: 'Can I carry my child on an electric cargo bike?', a: 'Yes, on a bike built for passengers, with the seats or rails its maker approves. State helmet laws generally apply to passengers too: California requires a helmet for class 3 passengers of every age, Florida for riders and passengers under 16. Colorado and Texas let riders under their class 3 age travel on a class 3 only as passengers; check your state in the checker.' },
      { q: 'Do cargo e-bikes get a bigger rebate?', a: `In some programs. Colorado’s income-qualified voucher adds ${usd0(aide('co-ceo-rebate').amountCargoExtra)} for an e-cargo bike and drops its price cap for them; Portland pays ${usd0(aide('or-portland').amountCargoExtra)} more. Washington’s program covers cargo bikes at its standard amounts. The rebate checker adds the cargo amount when you tick cargo.` },
      { q: 'How much weight can a cargo e-bike carry?', a: 'Each maker gives a limit, often as a total weight that may include the rider and the bike. Our sheets leave the figure blank when the page does not say what it includes. Read it before loading two children and shopping, and ask the maker in writing if you are near the limit.' },
      { q: 'Is a cargo e-bike worth it instead of a second car?', a: 'For trips under a few miles with children or shopping, it often is: the commute calculator prices the miles at the IRS car rate against electricity and the bike’s price spread over the years you keep it. Insurance, storage and the cost of a lock are extra on both sides.' },
    ],
    body: (h) => `
<h2>Electric cargo bikes on this site</h2>
${tableModeles(h, 'cargo', 'Maker figures and prices, read on each US product page.')}
<h2>Longtail, compact or front box</h2>
<p>A longtail stretches the rear of the frame so one or two child seats, or bench pads, fit behind the rider. A compact cargo bike keeps a normal length with small wheels and strong racks, easier to store and to lift. A front-box bike carries children or loads ahead of the rider, in sight, and is wider to park. The bikes on this site cover the first two and a passenger-ready utility bike.</p>
<h2>Passengers, helmets and age</h2>
<p>State e-bike laws rarely mention cargo bikes by name, but their helmet and passenger rules apply. California’s class 3 helmet rule covers passengers; Florida’s under-16 helmet rule covers riders and passengers; Colorado and Texas let younger riders on a class 3 only as passengers. Illinois’s new law, in force January 1, 2027, will stop riders under 18 from carrying passengers other than close family. The ${h.a('e-bike-helmet-age-laws', 'helmet and age page')} compares the states.</p>
<h2>Rebates that favor cargo bikes</h2>
<p>Cargo bikes are the most expensive e-bikes and the ones most likely to replace car trips, which is why some programs pay a cargo supplement. The ${h.a('e-bike-rebates', 'rebate checker')} has a cargo switch that applies each program’s supplement to your price.</p>
<p>Write the total down before you shop: rider, children, seats and bags. That single number rules out half of the models.</p>
<p>Then take the bike’s own weight off any gross limit you read.</p>`,
  },
});
