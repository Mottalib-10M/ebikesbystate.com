import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';
import { aide, usd0 } from '../../lib/blocs';

const E = () => etat('CA')!;

export default defineGuide({
  id: 'etat-ca', group: 'etat', order: 10,
  related: ['california-e-bike-incentive', 'class-3-e-bike', 'e-bike-helmet-age-laws', 'home'],
  outil: { kind: 'reponse-etat', etat: 'CA' },
  en: {
    slug: 'e-bike-laws-california', nav: 'California', card: 'Class 3 at 16, helmets, trails, and the 2026 laws',
    title: 'E-Bike Laws California 2026: Class 3 Age, Helmet, New Rules',
    description: 'E-bike laws in California for 2026: class 3 from 16 with a helmet, helmets under 18, local trail rules, the 2026 laws on e-motos and labels, and the rebate.',
    h1: 'E-bike laws in California: classes, age, helmets and the 2026 changes',
    intro: () => `Under California e-bike laws, class 1 and 2 bikes are open to any age with a helmet under ${E().helmetUnderAge}, and class 3 from ${E().class3MinAge} with a helmet for every rider. The table sorts it by class and age.`,
    resume: (h) => `California defines an electric bicycle in Vehicle Code § 312.5 with the three classes and a motor of no more than ${E().maxWatts} W, and says in § 24016 that an e-bike is not a motor vehicle: no driver’s license, no registration, no plate, no insurance. Age and helmets come from two sections. Under § 21213 a class 3 may not be ridden by anyone under ${E().class3MinAge}, and every class 3 rider and passenger wears a helmet; under § 21212 riders of class 1 and 2 bikes wear one until ${E().helmetUnderAge}. Paths are a local matter: since 2022 the state no longer keeps class 3 off bike paths by itself, but cities, counties and State Parks may close trails and paths (§ 21207.5, § 21206). The legislature kept moving in 2025 and 2026: rear reflector or red light at all hours, impound of out-of-class “e-motos” ridden without a license, and a stricter definition that comes into force in 2027. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'Can a 14-year-old ride an e-bike in California?', a: `A class 1 or class 2, yes, with a helmet: § 21212 requires one under ${E().helmetUnderAge}. A class 3, no: § 21213 sets ${E().class3MinAge} as the minimum age. Since January 1, 2026, police can impound a class 3 ridden by someone under 16 (AB 875).` },
      { q: 'Do adults need a helmet on an e-bike in California?', a: `On a class 3, yes, every rider and passenger, at any age (§ 21213). On a class 1 or class 2, state law requires a helmet only under ${E().helmetUnderAge}, though a city ordinance can go further. A minor cited for no helmet can clear the citation with the CHP’s online e-bike course under AB 544.` },
      { q: 'Can I ride a class 3 e-bike on a bike path in California?', a: 'The state removed its own ban in 2022 (AB 1909), so the answer depends on who runs the path. Cities and counties may restrict any class on bicycle facilities (§ 21206) and close equestrian, hiking or recreational trails, and State Parks may do the same on its paths (§ 21207.5). Look for the posted rule.' },
      { q: 'What is an e-moto, and why does it matter in 2026?', a: 'An “e-moto” is a fast electric two-wheeler sold or labeled like an e-bike but outside the classes: more than 750 W, a throttle beyond 20 mph or help beyond 28 mph. From January 1, 2026 police can impound one ridden without a license (AB 875), and AB 545 bans selling devices or apps that push an e-bike past the definition.' },
      { q: 'Is California’s e-bike rebate still open?', a: `No. The state’s E-Bike Incentive Project, which paid up to ${usd0(aide('ca-carb-ebip').amountIncomeQualified)} to income-qualified buyers, ended in December 2025. San Francisco’s public utility runs its own program for its power customers, and the Santa Monica voucher has closed too. The rebates page shows the status of each program, with the date it was read.` },
    ],
    body: (h) => `
<h2>The California rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Three classes; motor of ${E().maxWatts} W or less; class 1 and 2 cut at 20 mph, class 3 at 28 mph`, 'Veh. Code § 312.5'],
  ['License, registration, insurance', 'None: an e-bike is not a motor vehicle', 'Veh. Code § 24016'],
  ['Class 3 minimum age', `${E().class3MinAge}`, 'Veh. Code § 21213'],
  ['Helmet', `Class 3: all riders and passengers. Class 1 and 2: under ${E().helmetUnderAge}`, 'Veh. Code § 21213, § 21212'],
  ['Paths and trails', 'Local authorities and State Parks decide', 'Veh. Code § 21206, § 21207.5'],
  ['Sidewalks', 'Local authorities decide', 'Veh. Code § 21206'],
  ['Label', 'Class, top assisted speed and motor wattage on the frame', 'Veh. Code § 312.5'],
])}
<h2>E-bike laws in California: what changed in 2025 and 2026</h2>
<p>Since January 1, 2026, every e-bike needs a red rear reflector or a red light at all hours, not only at night (AB 544), and a minor’s helmet ticket can be cleared with an online course. AB 875 lets police impound an out-of-class electric motorcycle ridden without a license, and a class 3 ridden by a child under 16. AB 545 bans selling the products and apps that unlock an e-bike past its class. Under SB 1271, batteries and chargers sold from 2026 must be certified by an accredited lab.</p>
<p>Two laws signed on September 30, 2026 shape what comes next. SB 1167 rewrites the definition from January 1, 2027: anything over 750 W, over 20 mph on the motor alone, assisting above 28 mph, or easy to modify to do so may not be sold or labeled as an e-bike, and class labels may only be installed by physical shops. AB 2346 lets cities set 10, 15 or 20 mph limits on bike paths and trails, sets a 10 mph speed presumption on sidewalks, and requires a speedometer on class 2 bikes and lights on all e-bikes sold from 2029.</p>
<h2>The age line that matters most for families</h2>
<p>California’s split is simple: under 16, class 1 or 2 only, with a helmet; 16 and 17, any class, with a helmet; 18 and over, a helmet only on a class 3. Many bikes sold for teenagers can switch to 28 mph from a menu; in that setting they are class 3 bikes, and the age rule applies to what the bike does, not to the sticker. The law checker applies these lines to the age you type.</p>
<h2>Local rules to look for</h2>
<p>Because the state hands paths, trails and sidewalks to local governments, two neighboring cities can differ. State Parks posts its own rules for its paths, and AB 2346 adds city speed limits on paths from 2027. The ${h.a('e-bike-helmet-age-laws', 'helmet and age page')} compares California with other states, and the ${h.a('e-bike-rebates', 'rebates page')} lists the programs still running.</p>`,
  },
});
