import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';
import { aide, usd0 } from '../../lib/blocs';

const E = () => etat('MI')!;
const a2 = () => aide('mi-ann-arbor');

export default defineGuide({
  id: 'etat-mi', group: 'etat', order: 17,
  related: ['class-3-e-bike', 'e-bike-helmet-age-laws', 'e-bike-rebates', 'home'],
  outil: { kind: 'reponse-etat', etat: 'MI' },
  en: {
    slug: 'e-bike-laws-michigan', nav: 'Michigan', card: 'Class 3 at 14, helmets under 18 on class 3, trail rules by class',
    title: 'E-Bike Laws Michigan 2026: Class 3 at 14, Helmet, Trails',
    description: 'E-bike laws in Michigan for 2026: class 3 from 14 with a helmet under 18, no license or registration, which class may use rail trails, and Mackinac Island.',
    h1: 'Michigan e-bike laws: class 3 at 14, helmets and trail access by class',
    intro: () => `Michigan e-bike laws open class 3 to riders from ${E().class3MinAge} and sort trail access by class. The table answers for a child, a teenager and an adult.`,
    resume: (h) => `Michigan defines the electric bicycle in MCL 257.13e: three classes, a motor of not more than ${E().maxWatts} watts, assistance to ${E().class1Mph} mph for class 1 and 2 and ${E().class3Mph} mph for class 3. MCL 257.662a(1) puts e-bike riders under the same requirements as cyclists, which is why there is no license, registration or insurance. The class 3 minimum age is ${E().class3MinAge}, and class 3 operators and passengers under 18 wear a helmet; for class 1 and 2 we found no helmet rule in the three sections we read. Trail access is the most detailed part of the law. Class 1 may use paved, crushed-limestone and similar linear trails and rail trails unless an authority restricts it, class 2 and 3 only where an authority allows them, and natural-surface trails stay closed unless opened, always after a public hearing. Cities that ban nonemergency motor vehicles also ban e-bikes unless they decide otherwise. Our reading rests on official texts complete through 2024. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'Can a 14-year-old ride a class 3 e-bike in Michigan?', a: `Yes. MCL 257.662a sets ${E().class3MinAge} as the minimum age for a class 3, and a rider of that age must wear a helmet, as must any class 3 operator or passenger under 18. Class 1 and class 2 bikes have no statewide minimum age in the text we read. Bills on licenses and helmets for minors were pending in 2026.` },
      { q: 'Can you ride an e-bike on a rail trail in Michigan?', a: 'A class 1, yes, on paved, crushed-limestone or similar linear trails and rail trails, unless the local authority or state agency in charge restricts or bans it. Class 2 and class 3 bikes may use those trails only if the authority allows them, and any such decision requires a public hearing first.' },
      { q: 'Are e-bikes allowed on Mackinac Island?', a: 'Not by default. Michigan law lets a city that bans nonemergency motor vehicles, Mackinac Island for one, ban e-bikes too unless it chooses to allow them. Mackinac Island State Park requires a permit. Check with the city and the park before you ride there.' },
      { q: 'Do you need a helmet on an e-bike in Michigan?', a: 'Only on a class 3 and only under 18: operators and passengers in that age group must wear one. For class 1 and class 2 we found no helmet duty in MCL 257.13e, 257.657 or 257.662a. Two 2026 bills, HB 6166 and HB 6340, addressed licenses and helmets for minors, but we have not confirmed that either became law.' },
    ],
    body: (h) => `
<h2>The Michigan rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Motor of ${E().maxWatts} W or less; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph`, 'MCL 257.13e'],
  ['License, registration, insurance', 'None: riders follow the bicycle requirements', 'MCL 257.662a(1)'],
  ['Class 3 minimum age', `${E().class3MinAge}`, 'MCL 257.662a'],
  ['Helmet', 'Class 3 operators and passengers under 18', 'MCL 257.662a'],
  ['Trails', 'Class 1 on linear and rail trails unless restricted; class 2 and 3 only if allowed', 'MCL 257.662a'],
  ['Sidewalks', 'The official text we read does not settle it', 'Not found'],
  ['Label', 'Required', 'MCL 257.662a'],
])}
<h2>Michigan e-bike laws on trails, class by class</h2>
<p>Few parts of MCL 257.662a matter more to riders than the trail rules. A class 1 bike starts with access to linear trails that are paved, surfaced with crushed limestone or something similar, and to rail trails; the local authority or state agency running the trail may regulate or ban it. Class 2 and class 3 bikes start from the opposite position and need the authority’s permission. Nonmotorized trails with a natural surface are closed to every class unless the authority opens them. Whichever way the decision goes, the law requires a public hearing before it is made, so trail rules come with a public record.</p>
<h2>A young age for class 3</h2>
<p>Michigan lets riders take a class 3 from ${E().class3MinAge}, and pairs that with a helmet for class 3 operators and passengers under 18. Teenagers of 14 to 17 can therefore ride the fastest class, helmet on. The ${h.a('class-3-e-bike', 'class 3 page')} shows where other states draw the line. Sidewalk riding is not addressed in the sections we read, so a city ordinance is the place to look.</p>
<h2>Islands, pending bills and the Ann Arbor rebate</h2>
<p>Where a city bans nonemergency motor vehicles, as Mackinac Island does, e-bikes are banned too unless the city allows them, and Mackinac Island State Park asks for a permit. The statutes we read are the official versions complete through Public Act 275 of 2024; two 2026 bills on licenses and helmets for minors, HB 6166 and HB 6340, were pending and not confirmed as enacted. There is no statewide rebate, but Ann Arbor’s A²ZERO program pays up to ${usd0(a2().amountStandard)}, or ${usd0(a2().amountIncomeQualified)} for households at or under 120% of the city median, capped at half the price, for UL 2849 certified bikes. The ${h.a('e-bike-rebates', 'rebates page')} follows it.</p>`,
  },
});
