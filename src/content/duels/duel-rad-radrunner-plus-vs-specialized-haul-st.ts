import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { nb, usd0, whm } from '../../lib/blocs';

const A = () => modele('rad-radrunner-plus')!, B = () => modele('specialized-haul-st')!;

export default defineGuide({
  id: 'duel-rad-radrunner-plus-vs-specialized-haul-st', group: 'duel', order: 64, duel: ['rad-radrunner-plus', 'specialized-haul-st'],
  pourQui: ['Stop-and-go streets and greenways: press the throttle at the light, stay at 20 mph, and the passenger seat is already in the price.', 'A delivery rider or a parent on faster roads who pedals, wants help to 28 mph and 69 lb more load, and has a Specialized dealer nearby.'],
  related: ['modele-rad-radrunner-plus', 'modele-specialized-haul-st', 'e-bike-classes', 'cheap-electric-bike'],
  en: {
    slug: 'rad-radrunner-plus-vs-specialized-haul-st', nav: 'Rad RadRunner Plus vs Globe Haul ST', card: 'Utility bikes of the same weight: throttle and seat, or speed and load',
    title: 'Rad RadRunner Plus vs Specialized Haul ST: 2026 Compared',
    description: 'Rad RadRunner Plus vs Specialized Globe Haul ST: price, battery, load, throttle and speed from the makers’ pages, and the class rules that differ, for 2026.',
    h1: 'Rad RadRunner Plus vs Specialized Globe Haul ST',
    intro: () => `Same wheel size, nearly the same weight, ${usd0(B().priceUsd! - A().priceUsd!)} apart. The RadRunner Plus has a throttle and a passenger seat; the Haul ST carries more and helps to ${B().topAssistMph} mph.`,
    resume: (h) => `Both are utility bikes on 20-inch fat tires with a rear hub motor, and on a scale they are twins: ${A().weightLb} lb for the Rad RadRunner Plus, ${B().weightLb} lb for the Specialized Globe Haul ST. The rest of the sheet separates them. Rad’s bike costs ${usd0(A().priceUsd)}, comes with a throttle, a front suspension fork and a passenger seat, and is labeled class 2. Specialized asks ${usd0(B().priceUsd)} for a bike that carries ${B().payloadLb} lb instead of ${A().payloadLb} lb, holds ${B().batteryWh} Wh instead of ${A().batteryWh} Wh, and helps you to ${B().topAssistMph} mph, as long as you pedal. That last line is a legal choice as well as a riding one. A class 2 can be ridden on most shared paths at any age in most states; a bike that helps to ${B().topAssistMph} mph meets a minimum age in ${nb((e) => e.class3MinAge !== null)} jurisdictions. Figures come from the two makers’ US pages, read in December 2026, and no test ride is involved.`,
    faqs: () => [
      { q: 'Is the Haul ST faster than the RadRunner Plus?', a: `Yes, if you pedal. The Haul ST keeps helping to ${B().topAssistMph} mph; the RadRunner Plus stops at ${A().topAssistMph} mph on both the throttle and the pedals. Without pedaling, only the Rad moves as sold: the Haul ST’s throttle is an accessory, and it stops at 20 mph.` },
      { q: 'Which is better for carrying a child?', a: `Rad includes a passenger seat and rates its rack at 120 lb. Specialized rates the rack at 132 lb and the whole bike at ${B().payloadLb} lb, but the seat is bought separately. Add the price of a seat and footrests to the Haul ST before you compare the two totals.` },
      { q: 'Which range claim is more believable?', a: `They are close. At the top of each claim, Rad counts on ${whm(A())!.toFixed(1)} Wh a mile and Specialized on ${whm(B())!.toFixed(1)}. With cargo and hills both bikes will use more. The Haul ST’s battery is ${(B().batteryWh! / A().batteryWh! * 100 - 100).toFixed(0)}% larger, and that is the part of the claim you can count on.` },
    ],
    body: (h) => `
<h2>Throttle first, or pedals first</h2>
<p>The RadRunner Plus is made for stop-and-go errands: press the throttle and it leaves the light, loaded or not. The Haul ST reads your pedaling and adds to it. Riders who share the road with traffic at 25 mph will feel the extra speed of the Haul ST; riders on greenways and campus paths will be at the limit of their class with the Rad and inside the rules with it.</p>
<h2>If you add a throttle to the Haul ST</h2>
<p>Specialized sells one that plugs into the bike and pushes to 20 mph, while pedal help still runs to ${B().topAssistMph} mph. Many state definitions of class 3 describe a bike that helps only while you pedal, so that mix may not fit the class. California is explicit: the maker tells riders there to have a class 2 setting loaded by a dealer. The ${h.a('e-bike-classes', 'guide to the three classes')} explains the mismatch.</p>
<h2>Money</h2>
<p>The Rad is cheaper by ${usd0(B().priceUsd! - A().priceUsd!)}, and its seat is in the price. The Haul ST returns part of the gap in battery and load. For a delivery rider or a family of three that adds up; for one person with groceries, it rarely does. Both prices were regular ones on the day we read them, so the comparison is a fair one.</p>`,
  },
});
