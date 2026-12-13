import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, usd0, whm } from '../../lib/blocs';

const A = () => modele('tern-gsd-s10')!, B = () => modele('tern-quick-haul-long-d9')!;

export default defineGuide({
  id: 'duel-tern-gsd-s10-vs-quick-haul-long-d9', group: 'duel', order: 61, duel: ['tern-gsd-s10', 'tern-quick-haul-long-d9'],
  pourQui: ['Two growing children plus the week’s groceries, or long days that call for a second battery.', 'Two small children on the school run, a bike 18 lb lighter to wheel into the garage, and the rest of the budget kept for seats and rain covers.'],
  related: ['modele-tern-gsd-s10', 'electric-cargo-bike', 'e-bike-rebates', 'marque-tern'],
  en: {
    slug: 'tern-gsd-s10-vs-quick-haul-long-d9', nav: 'Tern GSD S10 vs Quick Haul Long', card: 'Two Tern longtails for two children: what the dearer one adds',
    title: 'Tern GSD S10 vs Quick Haul Long D9: 2026 Specs and Price',
    description: 'Tern GSD S10 vs Quick Haul Long D9 on Tern’s own US figures: price, weight, battery, range and weight limits, and what each one adds to a cargo rebate claim.',
    h1: 'Tern GSD S10 vs Tern Quick Haul Long D9',
    intro: () => `Tern GSD S10 vs Quick Haul Long D9 is a choice inside one brand: both are longtails with a Bosch Cargo Line motor and help to ${A().topAssistMph} mph. One costs ${usd0(A().priceUsd)}, the other is on sale at ${usd0(B().priceUsd)}: here is what the dearer one adds.`,
    resume: (h) => `Tern sells two longtail cargo bikes that do the same job, two children or a week of groceries on the back, at different prices. On Tern’s US pages, read on ${h.date(A().readOn)} and ${h.date(B().readOn)}, the GSD S10 is listed at ${usd0(A().priceUsd)} and the Quick Haul Long D9 at a sale price of ${usd0(B().priceUsd)}, with no regular price shown. The motor torque is the same, 85 Nm from a Bosch Cargo Line, and help stops at ${A().topAssistMph} mph on both. The battery is close: ${A().batteryWh} Wh against ${B().batteryWh} Wh. What the GSD adds is capacity, a 463 lb gross limit against 419 lb and a rack rated for 220 lb against 198 lb, and room for a second battery. It pays for that in weight: ${A().weightLb} lb against ${B().weightLb} lb. Neither page prints a class or mentions a throttle, so the label on the frame decides the class. For one or two small children on ordinary hills, the figures do not justify the GSD’s price on their own.`,
    faqs: (h) => [
      { q: 'Is the Tern GSD S10 worth its higher price?', a: `Only if you use what it adds: 44 lb more gross capacity, 22 lb more on the rack and a second battery bay. Motor torque, top assisted speed and battery size are the same or close. If your loads stay under 419 lb with the bike included, Tern’s own figures put the two within reach of each other.` },
      { q: 'How much can each bike really carry?', a: `Take the bike’s weight off Tern’s gross limit. The GSD S10 leaves about ${(463 - A().weightLb!).toFixed(0)} lb for the rider, the children and the bags; the Quick Haul Long D9 about ${(419 - B().weightLb!).toFixed(0)} lb. Tern also limits the rider to 286.6 lb on the GSD and 264.6 lb on the Quick Haul Long.` },
      { q: 'Which one qualifies for Colorado’s e-bike rebate?', a: `Price does not separate them. The state’s income-qualified rebate caps standard bikes at ${usd0(aide('co-ceo-rebate').priceCap)} but sets no limit for a cargo bike with an extended frame rated for 100 lb or more. The shop confirms whether a model is accepted. The program adds ${usd0(aide('co-ceo-rebate').amountCargoExtra)} for a cargo bike, and you must be selected before you buy.` },
      { q: 'Do they fold for storage?', a: `Neither is a folding bike. The GSD’s page gives a size with the handlebar stem folded down, 185 x 46 x 88 cm, meant for parking in a tight space. At ${A().weightLb} lb and ${B().weightLb} lb, both are bikes for a garage or a ground-floor room.` },
    ],
    body: (h) => `
<h2>What the GSD adds for its price</h2>
<p>The GSD is the sturdier platform. It is rated for 463 lb in all, and it has two battery bays that take packs of up to 800 Wh each. Tern claims 28 to 61 miles for the pack it is sold with. The Quick Haul Long claims ${B().rangeMi} miles on ${B().batteryWh} Wh. Divided by the top claim, that is ${whm(A())!.toFixed(1)} Wh a mile for the GSD and ${whm(B())!.toFixed(1)} for the Quick Haul Long: the cheaper bike’s claim is the more cautious of the two.</p>
<h2>What stays the same</h2>
<p>Both stop helping at ${A().topAssistMph} mph, so neither can be a class 3 and no class 3 age limit or path ban reaches them. Both are class 1 without a throttle, class 2 with one. Both use 20-inch wheels, which keep the load low, and both are sold through dealers. For the ages at which a child may ride as a passenger, and for helmets, the ${h.a('e-bike-helmet-age-laws', 'helmet and age table')} gives each state’s rule.</p>
<h2>Our reading of the two pages</h2>
<p>Start from your heaviest normal trip: rider, children, seats and bags. If the total stays below ${(419 - B().weightLb!).toFixed(0)} lb, the Quick Haul Long carries it and weighs ${(A().weightLb! - B().weightLb!).toFixed(0)} lb less to push into a garage. Above that, or if you need two batteries for long days, the GSD is the one of the two built for it. The ${h.a('electric-cargo-bike', 'cargo bike page')} shows the others.</p>`,
  },
});
