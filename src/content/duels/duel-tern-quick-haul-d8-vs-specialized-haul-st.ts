import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, nb, usd0, whm } from '../../lib/blocs';

const A = () => modele('tern-quick-haul-d8')!, B = () => modele('specialized-haul-st')!;

export default defineGuide({
  id: 'duel-tern-quick-haul-d8-vs-specialized-haul-st', group: 'duel', order: 62, duel: ['tern-quick-haul-d8', 'specialized-haul-st'],
  pourQui: ['Flat neighborhoods and shared paths, with a bike one person can lift over a curb and a Bosch system that independent shops know.', 'Heavy shopping on roads with traffic: 772 Wh, 419 lb with the rider, and no need to carry it anywhere.'],
  related: ['modele-tern-quick-haul-d8', 'modele-specialized-haul-st', 'electric-cargo-bike', 'class-3-e-bike'],
  en: {
    slug: 'tern-quick-haul-d8-vs-specialized-haul-st', nav: 'Tern Quick Haul vs Globe Haul ST', card: 'Short cargo bikes: the light one with a mid-drive, or the fast one with the big battery',
    title: 'Tern Quick Haul D8 vs Specialized Haul ST: 2026 Figures',
    description: 'Tern Quick Haul D8 vs Specialized Globe Haul ST: price, weight, battery, load and top assisted speed from the makers, and why one may follow class 3 rules.',
    h1: 'Tern Quick Haul D8 vs Specialized Globe Haul ST',
    intro: () => `Two short cargo bikes on 20-inch wheels, at ${usd0(A().priceUsd)} and ${usd0(B().priceUsd)}. The Tern is ${(B().weightLb! - A().weightLb!).toFixed(0)} lb lighter; the Haul ST has nearly twice the battery and helps to ${B().topAssistMph} mph.`,
    resume: (h) => `These two bikes answer the same need, a cargo bike no longer than a normal one, in opposite ways. The Tern Quick Haul D8 is light for its type, ${A().weightLb} lb, with a Bosch mid-drive and a ${A().batteryWh} Wh battery, and it stops helping at ${A().topAssistMph} mph. The Specialized Globe Haul ST weighs ${B().weightLb} lb, has a ${B().motorW} W rear hub motor and a ${B().batteryWh} Wh battery, and helps a pedaling rider up to ${B().topAssistMph} mph. Specialized rates it for ${B().payloadLb} lb, rider included; Tern gives a gross limit of 330.7 lb that also counts the bike, which leaves about 280 lb once its weight is taken off. The two prices are close, ${usd0(B().priceUsd)} for the Haul ST and ${usd0(A().priceUsd)} for the Tern. The legal gap matters as much as the spec sheet: help to ${B().topAssistMph} mph points to class 3, with a minimum age in ${nb((e) => e.class3MinAge !== null)} jurisdictions, while the Tern stays at class 1 or 2. Figures read on the makers’ US pages in December 2026.`,
    faqs: (h) => [
      { q: 'Which carries more, the Quick Haul D8 or the Haul ST?', a: `The Haul ST, by a wide margin. Specialized allows ${B().payloadLb} lb with the rider. Tern’s 330.7 lb gross limit includes the bike, which leaves about ${(330.7 - A().weightLb!).toFixed(0)} lb for rider and load. The rear racks differ too: 132 lb on the Haul ST, about 110 lb on the Quick Haul D8.` },
      { q: 'Can a teenager ride the Globe Haul ST?', a: `It depends on the state. With help to ${B().topAssistMph} mph it follows class 3 rules where its label says class 3, and ${nb((e) => e.class3MinAge !== null)} jurisdictions set a minimum age for that class, most often 16. The Quick Haul D8 stops at ${A().topAssistMph} mph, so the class 3 ages do not apply to it.` },
      { q: 'Does either bike have a throttle?', a: 'Tern’s page does not mention one. The Haul ST is sold with pedal assist only; Specialized sells a plug-in throttle for it that works up to 20 mph. Its page adds that in California a dealer must then load a class 2 setting, because state law limits throttle bikes to 20 mph.' },
    ],
    body: (h) => `
<h2>Light frame or big battery</h2>
<p>The Tern is the easier one to get over a few steps at the door: ${A().weightLb} lb is close to a commuter bike, though still a two-handed lift. The Haul ST is past 77 lb, so plan to roll it, not carry it. In exchange its ${B().batteryWh} Wh pack holds ${(B().batteryWh! / A().batteryWh! * 100 - 100).toFixed(0)}% more energy. Specialized claims up to ${B().rangeMaxMi} miles at low assist, ${whm(B())!.toFixed(1)} Wh a mile. Tern claims up to ${A().rangeMaxMi} on the smaller pack, ${whm(A())!.toFixed(1)} Wh a mile, which assumes a very light touch on the motor.</p>
<h2>The rule that separates them</h2>
<p>On a shared path, the Tern is welcome wherever class 1 or class 2 is. A class 3 is kept off such paths, unless the owner opens them, in ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions. If your route to school is a greenway, check the label on the Haul ST and your state in the ${h.a('e-bike-law-checker', 'law checker')} before you choose it.</p>
<h2>Rebates on these two prices</h2>
<p>Both prices sit under the ${usd0(aide('co-ceo-rebate').priceCap)} cap of Colorado’s income-qualified program. New Orleans accepts class 1 and class 2 only, which favors the Tern. The ${h.a('e-bike-rebates', 'rebate checker')} gives the amount for each price where you live.</p>
<h2>Service and spare parts</h2>
<p>Both brands sell through dealers, which matters more on a cargo bike than on any other: brakes wear fast under load and a wheel out of true is a safety matter. The Tern uses a Bosch system that many independent shops can read. The Haul ST uses Specialized’s own Globe battery and display, so plan on a Specialized dealer for anything electrical. Ask each shop how long a replacement battery takes to arrive.</p>`,
  },
});
