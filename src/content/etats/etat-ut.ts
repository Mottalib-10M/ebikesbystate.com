import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('UT')!;

export default defineGuide({
  id: 'etat-ut', group: 'etat', order: 16,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'home'],
  outil: { kind: 'reponse-etat', etat: 'UT' },
  en: {
    slug: 'e-bike-laws-utah', nav: 'Utah', card: 'Helmets under 21 since May 2026, age 8, and the 2027 rules',
    title: 'E-Bike Laws Utah 2026: Helmet Under 21, Age 8, 2027 Rules',
    description: 'E-bike laws in Utah for 2026: helmet under 21 since May 6, 2026, no motor under 8, class 3 from 16, supervision for children and the rules due on May 5, 2027.',
    h1: 'Utah e-bike laws: helmets under 21, age limits and the 2027 changes',
    intro: () => `Utah e-bike laws changed in 2026: riders under ${E().helmetUnderAge} wear a helmet on the road, no one under ${E().minAgeAny} uses the motor, and class 3 starts at ${E().class3MinAge}. The table puts the three age lines together.`,
    resume: (h) => `Utah defines the electric assisted bicycle in Utah Code § 41-6a-102: three classes, assistance cut at ${E().class1Mph} or ${E().class3Mph} mph, a motor of no more than ${E().maxWatts} watts, original cranks fixed in place and a bike that works as a bicycle with the motor off. Because state law treats an e-bike as a bicycle (§ 41-6a-1115.5(1)), it needs no license, registration or insurance, though we read no sentence that grants the exemption in so many words. Ages are layered. Until May 4, 2027, nobody under ${E().minAgeAny} may ride with the motor engaged, riders under 14 need a parent or guardian with them on public property, and class 3 waits until ${E().class3MinAge}. Since May 6, 2026, H.B. 381 requires a helmet for riders under ${E().helmetUnderAge} on a highway, except on a rented class 1. Paths, trails and sidewalks are open unless a local authority or state agency restricts them. A new set of age rules starts on May 5, 2027. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'Do adults need a helmet on an e-bike in Utah?', a: `Only up to age 20. Since May 6, 2026, § 41-6a-1505 requires anyone under ${E().helmetUnderAge} who operates or rides an e-bike on a highway to wear a helmet meeting 16 C.F.R. Part 1203. Riders 21 and older have no state helmet duty, and the rule does not apply to someone on a rented class 1 e-bike.` },
      { q: 'How old do you have to be to ride an e-bike in Utah?', a: `Until May 4, 2027, a child under ${E().minAgeAny} may not ride with the motor engaged, riders under 14 need a parent or guardian supervising them on public property, highways, paths and sidewalks, and class 3 is closed to riders under ${E().class3MinAge}. From May 5, 2027 the rules for children change, as explained on this page.` },
      { q: 'What changes for young e-bike riders in Utah on May 5, 2027?', a: 'From that date, riders aged 8 to 15 may use the motor on a highway only under direct supervision of a parent or responsible adult, or with a personal electric vehicle safety certificate from the Department of Public Safety (§ 41-6a-1512). Riders 16 and older ride without supervision, and children under 8 may not ride an e-bike on a highway.' },
      { q: 'Can you ride an e-bike on the sidewalk in Utah?', a: 'Yes, unless a local authority or state agency restricts it. Under § 41-6a-1115.5(3)(a) the default is permission, and cities or agencies may limit e-bikes, or one class, on sidewalks, paths and trails. A posted rule or a city ordinance is what can take that permission away in a given place.' },
    ],
    body: (h) => `
<h2>The Utah rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Motor of ${E().maxWatts} W or less; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph; no foot pegs`, 'Utah Code § 41-6a-102'],
  ['License, registration, insurance', 'None: an e-bike follows the bicycle provisions', 'Utah Code § 41-6a-1115.5(1)'],
  ['Minimum age with the motor on', `${E().minAgeAny}; under 14 with a parent or guardian`, 'Utah Code § 41-6a-1115.5 (until May 4, 2027)'],
  ['Class 3 minimum age', `${E().class3MinAge}`, 'Utah Code § 41-6a-1115.5 (until May 4, 2027)'],
  ['Helmet', `Under ${E().helmetUnderAge} on a highway, except a rented class 1`, 'Utah Code § 41-6a-1505'],
  ['Paths, trails and sidewalks', 'Allowed unless a local authority or state agency restricts them', 'Utah Code § 41-6a-1115.5(2)-(3)'],
  ['Label', 'Class, top assisted speed and wattage, from Utah-based makers and distributors', 'Utah Code § 41-6a-1115.5'],
])}
<h2>The helmet rule that reaches age 20</h2>
<p>H.B. 381 of the 2026 General Session, chapter 334, pushed Utah’s helmet age well past childhood. Since May 6, 2026, everyone under ${E().helmetUnderAge} who operates or rides as a passenger on an e-bike on a highway wears a helmet that meets 16 C.F.R. Part 1203. The exception is narrow: a rented class 1 e-bike. A 19-year-old on a class 2 commuter must wear a helmet; the same rider on a rented class 1 need not. The ${h.a('e-bike-helmet-age-laws', 'helmet and age page')} sets this against other states.</p>
<h2>Utah e-bike laws for children, now and from May 5, 2027</h2>
<p>The current version of § 41-6a-1115.5 runs until May 4, 2027. It forbids the motor under age ${E().minAgeAny}, asks for a parent or guardian alongside riders under 14 on public property, highways, paths and sidewalks, and keeps class 3 for riders ${E().class3MinAge} and up. The version that takes over on May 5, 2027 is written around highways. Children aged 8 to 15 may use the motor there only with direct supervision by a parent or responsible adult, or with a safety certificate issued by the Department of Public Safety under § 41-6a-1512. From 16, riders go alone; under 8, not on a highway at all. A peace officer may hold an e-bike ridden by a minor in breach of the rule and release it to a parent. The class 3 clause for under-16 riders does not appear in the 2027 text we read, and we have not found whether it moved to another section.</p>
<h2>What counts as an e-bike in Utah</h2>
<p>Utah’s definition is stricter than the class numbers alone. The bike must keep its original cranks permanently fixed and work as a bicycle with the motor off. A vehicle that reaches 20 mph or more on motor power alone, has a continuous rated power above ${E().maxWatts} watts, or carries foot pegs is not an e-bike. Utah also recognizes a “programmable electric assisted bicycle.” Utah-based manufacturers and distributors label the class, top assisted speed and wattage, and a seller of an electric vehicle with fewer than four wheels that is not an e-bike must say so. The ${h.a('e-bike-classes', 'classes page')} explains the three tiers.</p>`,
  },
});
