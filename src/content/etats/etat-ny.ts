import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('NY')!;

export default defineGuide({
  id: 'etat-ny', group: 'etat', order: 19,
  related: ['class-3-e-bike', 'e-bike-helmet-age-laws', 'class-2-e-bike', 'home'],
  outil: { kind: 'reponse-etat', etat: 'NY' },
  en: {
    slug: 'e-bike-laws-new-york', nav: 'New York', card: 'Age 16 for every class, class 3 only in New York City',
    title: 'E-Bike Laws New York 2026: Age 16, Class 3 in NYC, Helmet',
    description: 'E-bike laws in New York for 2026: riders 16 and older, class 3 capped at 25 mph and only in New York City, helmets, sidewalks, local bans, the NYC 15 mph limit.',
    h1: 'New York e-bike laws: age 16, class 3 in the city, helmets and local rules',
    intro: () => `New York e-bike laws set ${E().minAgeAny} as the minimum age for every class and cap class 3 at ${E().class3Mph} mph, in New York City only. The table applies both limits.`,
    resume: (h) => `New York’s definition sits in Vehicle and Traffic Law § 102-c: a bicycle with electric assist has a motor under ${E().maxWatts} watts, is no wider than 36 inches and complies with the CPSC bicycle rules in 16 CFR 1512. Class 1 and 2 stop helping at ${E().class1Mph} mph; class 3 stops at ${E().class3Mph} mph, and exists only in cities of a million people or more, which means New York City. Class 2 and class 3 may run on a throttle. Every rider must be at least ${E().minAgeAny} (§ 1242(2)). Helmets are required under ${E().helmetUnderAge} on any bicycle and for every class 3 rider. We found no license, registration or insurance requirement in the e-bike sections. Local governments hold wide powers, up to banning e-bikes outright, and sidewalks are closed unless a local law opens them. The e-bike sections were last revised on April 17, 2020. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'How old do you have to be to ride an e-bike in New York?', a: `${E().minAgeAny}, for every class. Vehicle and Traffic Law § 1242(2) sets that minimum for any bicycle with electric assist, so New York does not split ages between class 1, 2 and 3. A 15-year-old may not ride even a class 1 e-bike on New York roads.` },
      { q: 'Can you ride a class 3 e-bike outside New York City?', a: 'Not as a class 3. Under VTL § 102-c(c) and § 1242(10), class 3 bicycles with electric assist exist only in cities with a population of one million or more, which in New York means New York City. Elsewhere in the state only class 1 and class 2 bikes, capped at 20 mph, fit the definition.' },
      { q: 'Do you need a helmet on an e-bike in New York?', a: `Under ${E().helmetUnderAge}, on any bicycle (VTL § 1238(5)(b)). On a class 3, every rider at any age (§ 1238(5-c)). Localities may require more under § 1242(3). In New York City, the city transport department asks for a helmet from anyone under 18 and from anyone riding for work.` },
      { q: 'What is the e-bike speed limit in New York City?', a: `State law caps class 1 and 2 at ${E().class1Mph} mph and class 3 at ${E().class3Mph} mph (VTL § 1242(9)). New York City sets a lower limit of 15 mph for e-bikes and e-scooters. Selling or riding an e-bike above ${E().maxWatts} watts or faster than ${E().class3Mph} mph is illegal in the city.` },
      { q: 'Can a town ban e-bikes in New York?', a: 'Yes. VTL § 1242(3) lets cities, towns and villages regulate e-bike speed, helmets and the places they may be ridden, or ban them entirely. In Nassau, Suffolk and Westchester counties, a town or village can act only after the county adopts a law. Check the local code before buying.' },
    ],
    body: (h) => `
<h2>The New York rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Motor under ${E().maxWatts} W, width up to 36 in; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph`, 'VTL § 102-c'],
  ['Where class 3 exists', 'Cities of one million or more: New York City', 'VTL § 102-c(c), § 1242(10)'],
  ['Minimum age', `${E().minAgeAny} for every class`, 'VTL § 1242(2)'],
  ['Helmet', `Under ${E().helmetUnderAge} on any bicycle; every class 3 rider`, 'VTL § 1238(5)(b), § 1238(5-c)'],
  ['License, registration, insurance', 'No requirement found in the e-bike sections', 'VTL § 102-c, § 1242'],
  ['Public lands and paths', 'Highways, connected greenways and posted places only; roads posted at 30 mph or less and bike lanes', 'VTL § 1242(4), § 1242(8)'],
  ['Sidewalks', 'Prohibited unless a local law allows; parking allowed if pedestrians can pass', 'VTL § 1242(5)'],
  ['Label', 'Class, top assisted speed and wattage, to sell and to ride', 'VTL § 1242(11)'],
])}
<h2>New York e-bike laws: one age, two maps</h2>
<p>New York runs one age line and two maps. The age line is simple: ${E().minAgeAny} for anyone on any class. The maps differ by city size. Outside New York City, the law knows only class 1 and class 2, both capped at ${E().class1Mph} mph. Inside the city, class 3 exists too, with a ${E().class3Mph} mph ceiling, and every class 3 rider wears a helmet. Class 2 and class 3 bikes may use a throttle, which the ${h.a('class-2-e-bike', 'class 2 page')} explains in detail.</p>
<h2>Roads, greenways and public lands</h2>
<p>Section 1242(8) allows e-bikes on roads posted at 30 mph or less and in bike lanes. Section 1242(4) keeps them off public lands other than highways, with greenways next to or connected with a highway as the exception, unless a state agency or the locality designates a place and posts it. In New York City, park drives and greenways are open to e-bikes under a pilot run by the city’s parks department. Sidewalk riding is prohibited unless a local law authorizes it, but an e-bike may be parked on a sidewalk for personal or commercial use as long as it does not block pedestrians.</p>
<h2>Local power and the city rules</h2>
<p>Section 1242(3) gives local governments wide room. A city, town or village may set e-bike speed limits, require helmets more widely, decide where e-bikes go, or ban them altogether; in Nassau, Suffolk and Westchester counties that power depends on a county law first. New York City uses its share: a 15 mph limit for e-bikes and e-scooters, a ban on selling or riding e-bikes above ${E().maxWatts} watts or ${E().class3Mph} mph, and a helmet for riders under 18 and for anyone riding for work. Labels showing class, top assisted speed and wattage have been needed to sell an e-bike since June 1, 2022, and are needed to ride one on the road. The ${h.a('e-bike-helmet-age-laws', 'helmet and age page')} compares these rules with other states.</p>`,
  },
});
