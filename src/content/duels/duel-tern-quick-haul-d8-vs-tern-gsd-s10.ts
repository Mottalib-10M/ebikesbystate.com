import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, usd0, whm } from '../../lib/blocs';

const A = () => modele('tern-quick-haul-d8')!, B = () => modele('tern-gsd-s10')!;
const reste = (m: { grossLb?: number | null; weightLb: number | null }) => (m.grossLb! - m.weightLb!).toFixed(0);

export default defineGuide({
  id: 'duel-tern-quick-haul-d8-vs-tern-gsd-s10', group: 'duel', order: 69, duel: ['tern-quick-haul-d8', 'tern-gsd-s10'],
  pourQui: ['A family with one young child that keeps its car for the longer trips.', 'A family that sells the second car and needs one bike for two passengers, bags and rain or shine.'],
  related: ['modele-tern-quick-haul-d8', 'modele-tern-gsd-s10', 'electric-cargo-bike', 'colorado-e-bike-rebate'],
  en: {
    slug: 'tern-quick-haul-d8-vs-tern-gsd-s10', nav: 'Tern Quick Haul vs GSD', card: 'The cheapest and the dearest Tern on this site: what separates them',
    title: 'Tern Quick Haul D8 vs Tern GSD S10: 2026 Cargo Compared',
    description: 'Tern Quick Haul D8 vs Tern GSD S10: what the dearer cargo bike gives in load, battery bays and motor, what it costs in weight, and when the small one will do.',
    h1: 'Tern Quick Haul D8 vs Tern GSD S10',
    intro: () => `Tern Quick Haul D8 vs Tern GSD S10 is a ${usd0(A().priceUsd)} bike against a ${usd0(B().priceUsd)} one, both at regular prices. The GSD carries about ${Number(reste(B())) - Number(reste(A()))} lb more and takes two batteries. The Quick Haul weighs ${(B().weightLb! - A().weightLb!).toFixed(0)} lb less.`,
    resume: (h) => `At ${usd0(B().priceUsd! - A().priceUsd!)} apart, these two sit at opposite ends of Tern’s cargo range. The GSD S10 is the bike to replace a second car with: a longtail listed for two passengers, a rack rated for 220 lb, a Bosch Cargo Line motor with 85 Nm of torque, a ${B().batteryWh} Wh battery and a second bay for another pack. The Quick Haul D8 is a short cargo bike for one passenger, with a rack rated for 110 lb, a 50 Nm Bosch motor and ${A().batteryWh} Wh. After you subtract the weight of each bike from Tern’s gross limit, about ${reste(A())} lb remain on the Quick Haul and about ${reste(B())} lb on the GSD for rider, passengers and bags. The GSD’s cost is also on the scale, ${B().weightLb} lb against ${A().weightLb} lb. Neither helps past ${A().topAssistMph} mph and neither page prints a class, so the same state rules apply to both. Figures come from Tern’s US pages, read on ${h.date(A().readOn)}; we have not ridden the bikes.`,
    faqs: () => [
      { q: 'Is the Tern GSD worth more than twice the price of the Quick Haul?', a: `For a household that drops a car, it can be. It carries two passengers instead of one, takes a second battery, and its rack is rated for twice the load. For one child and groceries, the Quick Haul D8 does the same trip at the same ${A().topAssistMph} mph. The sum that matters is what the bike replaces, not what it has.` },
      { q: 'Can I add a second battery to the Quick Haul D8?', a: 'Tern’s page for the D8 gives one 400 Wh battery and mentions no second bay, so ask a dealer before counting on one. The GSD S10 is sold with 545 Wh and has two bays that take packs of up to 800 Wh each. For long days with a full load, that is the clearest technical difference between the two.' },
      { q: 'Which one holds its place better in a small space?', a: `Both are compact for what they carry. Tern gives the GSD a parking size of 185 x 46 x 88 cm with the handlebar stem folded down. At ${B().weightLb} lb it has to be rolled in, not lifted. The Quick Haul D8 is ${A().weightLb} lb, a weight many adults can lift over a doorstep, though not up a staircase every day.` },
      { q: 'Does the choice change my rebate?', a: 'It can. Where a program pays a share of the price, the ceiling is usually reached by both bikes, so they receive the same amount. Programs with a cargo amount use their own definition, and a longtail like the GSD fits it more plainly than a short bike. Colorado’s voucher caps standard bikes at $5,000 but sets no price limit for cargo bikes.' },
    ],
    body: (h) => `
<h2>Tern Quick Haul D8 vs Tern GSD S10: what the gap buys</h2>
<p>Put a figure on each difference. The GSD’s rack takes 110 lb more. Its margin for rider and load is ${Number(reste(B())) - Number(reste(A()))} lb larger. Its motor has 70% more torque. Its battery holds ${(B().batteryWh! / A().batteryWh! * 100 - 100).toFixed(0)}% more before any second pack. Nothing in that list is about speed, because both stop helping at ${A().topAssistMph} mph. You pay for mass moved, not for pace.</p>
<p>If none of those lines describes a trip you make each week, the difference of ${usd0(B().priceUsd! - A().priceUsd!)} is better left in the bank, or spent on seats, rain covers and a strong lock for the smaller bike.</p>
<h2>Three households, three answers</h2>
<ul><li><strong>One child, short trips, a shared hallway.</strong> Quick Haul D8. The weight you push every day is the deciding figure.</li><li><strong>Two children and a hill.</strong> The D8 is out, since Tern lists it for one passenger. The GSD fits, and so does the ${h.a('duel-tern-gsd-s10-vs-quick-haul-long-d9', 'Quick Haul Long')}, which costs less.</li><li><strong>A rider near the limit.</strong> Tern caps the rider at 264.6 lb on the D8 and 286.6 lb on the GSD. Above either figure, ask Tern about another model instead of hoping for a margin.</li></ul>
<h2>Range, read with care</h2>
<p>The GSD claims ${B().rangeMi} miles and the D8 ${A().rangeMi}. The smaller battery with the longer claim looks odd until you divide: ${whm(A())!.toFixed(1)} Wh a mile for the D8, ${whm(B())!.toFixed(1)} for the GSD, at the top of each claim. A light bike with one rider uses little; a loaded longtail does not. Take the low figure of each range as your plan and the high one as a pleasant surprise.</p>
<h2>Running it as a car replacement</h2>
<p>The GSD’s price is easier to judge against a car than against another bike. The ${h.a('e-bike-vs-car-cost', 'commute calculator')} takes your miles and tells you how long the bike needs to pay for itself. At the same distance, the D8 gets there sooner, as it costs less and uses the same kind of electricity. The GSD only wins that comparison if it takes over trips the D8 cannot do at all.</p>
<h2>Help with the price</h2>
<p>In Alameda County, Ava’s monthly draw pays ${usd0(aide('ca-ava').amountStandard! + aide('ca-ava').amountCargoExtra!)} on an eligible cargo bike at any income. Colorado’s ${h.a('colorado-e-bike-rebate', 'two programs')} can be combined. Both want the model on a list or confirmed by the shop, so ask for the exact name: “GSD S10” and “Quick Haul D8”, not just “a Tern”. Elsewhere, start with the ${h.a('e-bike-rebates', 'rebate checker')}.</p>
<h2>Our reading</h2>
<p>The figures point to the Quick Haul for one passenger and to the GSD for two with heavy bags or long days. Between them sits the Quick Haul Long. See all three at a shop on the same day if you can: the difference in length and in weight on the stand is obvious in a minute.</p>`,
  },
});
