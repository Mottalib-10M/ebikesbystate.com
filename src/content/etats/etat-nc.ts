import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('NC')!;

export default defineGuide({
  id: 'etat-nc', group: 'etat', order: 25,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'e-bike-law-checker'],
  outil: { kind: 'reponse-etat', etat: 'NC' },
  en: {
    slug: 'e-bike-laws-north-carolina', nav: 'North Carolina', card: 'A new law since December 1, 2026: three classes, every path open, helmets under 18 on class 3',
    title: 'E-Bike Laws North Carolina 2026: New Classes, Helmets',
    description: 'E-bike laws in North Carolina changed on December 1, 2026: three classes, roads and shared paths open to all, helmets under 18 on class 3, and no license.',
    h1: 'North Carolina e-bike laws: what changed on December 1, 2026',
    intro: () => `North Carolina e-bike laws were rewritten by Session Law 2026-46. Since December 1, 2026 the state has three classes, and all of them may use roads, bike lanes and multiuse paths.`,
    resume: (h) => `Until the end of November 2026, North Carolina knew a single kind of electric assisted bicycle, limited to 20 mph on the motor, and a faster pedal-assist bike was often a moped in law. Section 19 of Session Law 2026-46, in force since December 1, 2026, replaced that with class 1, class 2 and class 3 and a motor of ${E().maxWatts} watts at most. An e-bike is not a motor vehicle: NCDOT confirms that classes 1 to 3 need no license, registration, title or insurance. The state sets no minimum age. Helmets follow two ages. Anyone under ${E().helmetUnderAge} wears one on any bicycle, e-bikes included, and riders and passengers under 18 wear one on a class 3. G.S. 20-171.3 opens every roadway, bike lane and multiuse path to all classes, subject to local rules and to the rules of state parks. Cities and counties may restrict classes, set speed limits on paths and require helmets under 18 on class 1 and 2. Read on ${h.date(E().sources[0].readOn)}; NCDOT material printed before December may still describe the old rules.`,
    faqs: () => [
      { q: 'What changed for e-bikes in North Carolina in December 2026?', a: `Session Law 2026-46 brought in the three classes used by most states. A bike with pedal help to 28 mph, which could be treated as a moped before, is now a class 3 electric bicycle. The law also opened roadways, bike lanes and multiuse paths to all three classes by default, added a helmet rule for those under 18 on class 3, and gave cities and counties clear powers to set limits.` },
      { q: 'Do I need a license for an e-bike in North Carolina?', a: `No. NCDOT states that class 1, 2 and 3 e-bikes need no driver’s license, registration, title or insurance, because the law keeps them out of the definition of a motor vehicle. A machine above ${E().maxWatts} watts, faster than 28 mph or without working pedals is a moped or a motorcycle, with registration, insurance, a helmet and a minimum age of 16.` },
      { q: 'Who must wear a helmet on an e-bike in North Carolina?', a: `Everyone under ${E().helmetUnderAge} on any bicycle, electric or not. On a class 3, riders and passengers under 18. A city or county may extend the under-18 rule to class 1 and class 2, so a 17-year-old can owe a helmet in one town and not in the next. Adults have no state helmet duty on an e-bike.` },
      { q: 'Can I ride a class 3 e-bike on a greenway in North Carolina?', a: `State law now says yes by default, since multiuse paths are open to every class. Your city or county can say no, or set a speed limit, and state parks have their own rules. Many greenways were posted before the new law, so read the sign and, if it only says “no motor vehicles”, ask the parks department how it applies to e-bikes.` },
    ],
    body: (h) => `
<h2>The North Carolina rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  [`Classes`, `1, 2 and 3, motor of ${E().maxWatts} watts or less`, `G.S. 20-4.01(7a), S.L. 2026-46`],
  [`License, registration, title, insurance`, `Not required`, `G.S. 20-4.01(23); NCDOT`],
  [`Minimum age`, `No statewide age`, `NCDOT`],
  [`Helmet, any bicycle`, `Under ${E().helmetUnderAge}`, `G.S. 20-171.9`],
  [`Helmet, class 3`, `Riders and passengers under 18`, `G.S. 20-171.3(b)`],
  [`Roads, bike lanes, multiuse paths`, `Open to every class, local limits possible`, `G.S. 20-171.3(a)`],
  [`Sidewalks`, `Set by the city or county`, `G.S. 160A-300.2`],
])}
<h2>Before and after: a class 3 stops being a moped</h2>
<p>The old definition stopped at 20 mph on the motor. Owners of 28 mph commuters lived in a gray zone: sold as bicycles, they could be read as mopeds, with a plate and insurance to match. The new text ends that for bikes that fit class 3, which means pedal help only, cut at 28 mph, and no more than ${E().maxWatts} watts. It does not rescue bikes that go beyond. If yours has an unlocked mode past 28 mph or a bigger motor, the moped and motorcycle rules still apply, and they start at age 16.</p>
<h2>North Carolina e-bike laws now leave much to your city</h2>
<p>The statute gives a broad yes, then hands local governments a set of tools. Under G.S. 160A-300.2 for cities and its counterpart for counties, they may bar one class from a path, set a speed limit on multiuse paths and sidewalks, and ask for helmets under 18 on class 1 and 2. Because the law is so recent, expect ordinances to appear during 2027. Keep an eye on the council agenda if you commute by greenway, and on the signs if you travel between towns.</p>
<h2>Sidewalks and state parks</h2>
<p>There is no statewide sidewalk rule: the town decides. In state parks, the Department of Natural and Cultural Resources sets where e-bikes may go. A trail open to mountain bikes is not automatically open to a class 2, so check the page of the park itself.</p>
<h2>For families</h2>
<p>With no state minimum age, the decision on a young rider is yours, within the helmet rules. A class 1 is the simplest choice for a teenager: help only while pedaling, cut at 20 mph, and one helmet rule instead of two until 16. The ${h.a('e-bike-helmet-age-laws', 'helmet and age table')} sets North Carolina against other states, and the ${h.a('e-bike-classes', 'classes page')} explains the labels.</p>`,
  },
});
