import { defineGuide } from '../../lib/guide-types';
import { enVigueur, etat } from '../../lib/engine/regles';

const E = () => etat('IL')!;
/** P.A. 104-0854, § 11-1517(h) and § 99, read on 2026-12-24. */
const LOI = enVigueur('2027-01-01');

export default defineGuide({
  id: 'etat-il', group: 'etat', order: 15,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'home'],
  outil: { kind: 'reponse-etat', etat: 'IL' },
  en: {
    slug: 'e-bike-laws-illinois', nav: 'Illinois', card: 'Class 3 at 16, no sidewalks, a new age of 15 from 2027',
    title: 'E-Bike Laws Illinois 2026: Age 15 From 2027, Sidewalks',
    description: 'E-bike laws in Illinois for 2026: class 3 from 16, age 15 for class 1 and 2 from January 1, 2027, no sidewalk riding, no license and the new passenger rule.',
    h1: 'Illinois e-bike laws: class 3 at 16, the 2027 age rule and sidewalks',
    intro: () => `Illinois e-bike laws keep class 3 for riders ${E().class3MinAge} and over and ban sidewalk riding; ${LOI ? 'since January 1, 2027, class 1 and 2 riders must be at least 15' : 'a minimum age for class 1 and 2 arrives on January 1, 2027'}. The table shows today’s rule at three ages.`,
    resume: (h) => `Illinois calls the e-bike a low-speed electric bicycle and defines it in 625 ILCS 5/1-140.10: three classes, a motor of less than ${E().maxWatts} watts, help cut at ${E().class1Mph} mph for class 1 and 2 and ${E().class3Mph} mph for class 3, which needs a speedometer in miles per hour. Because these bikes fall outside the definition of motor vehicle (1-146) and are neither mopeds nor motor driven cycles, no license, registration or insurance applies. A rider must be ${E().class3MinAge} to operate a class 3. ${LOI ? 'For class 1 and 2, Public Act 104-0854 sets a minimum age of 15 since January 1, 2027; there was none before. The same act limits passengers carried by riders under 18 and recasts faster bikes as motor driven cycles.' : 'For class 1 and 2 the e-bike section sets no minimum age today, but Public Act 104-0854 will set one at 15 from January 1, 2027. The same act will limit passengers carried by riders under 18 and recast faster bikes as motor driven cycles.'} Sidewalk riding is banned statewide; bike paths stay open unless the body in charge closes them. We found no statewide helmet rule. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'What is the minimum age to ride an e-bike in Illinois?', a: `On a class 3, ${E().class3MinAge}, and that does not change. ${LOI ? 'On a class 1 or class 2, 15 since January 1, 2027, under Public Act 104-0854. There was no state minimum through December 31, 2026, so a 14-year-old who rode legally last year has to wait for a 15th birthday.' : 'On a class 1 or class 2 there is no state minimum through December 31, 2026. From January 1, 2027, Public Act 104-0854 will require riders of those classes to be at least 15, so a 14-year-old riding legally in December 2026 will have to stop in January.'}` },
      { q: 'Can you ride an e-bike on the sidewalk in Illinois?', a: 'No. 625 ILCS 5/11-1517(g) prohibits operating a low-speed electric bicycle on a sidewalk anywhere in the state, whatever its class and whatever the rider’s age. Bike paths are a different matter: e-bikes may use them unless the agency or local government that runs the path bans e-bikes or a particular class.' },
      { q: 'Do you need a helmet on an e-bike in Illinois?', a: 'Not under state law as we read it. Section 11-1517, including the amendments made by Public Act 104-0854, contains no statewide e-bike helmet requirement for any class or age. Local ordinances may differ, so a city can still impose one where you ride.' },
      { q: 'Can a teenager carry a passenger on an e-bike in Illinois?', a: LOI ? 'Only a close relative. Since January 1, 2027, Public Act 104-0854 bars an operator under 18 from carrying a passenger unless the passenger is the rider’s sibling, stepsibling, child or stepchild. Friends riding along on a teen’s e-bike are no longer allowed. Until the end of 2026 the e-bike statute we read set no such limit.' : 'Until the end of 2026 the e-bike statute we read sets no such limit. From January 1, 2027, Public Act 104-0854 will bar an operator under 18 from carrying a passenger unless the passenger is the rider’s sibling, stepsibling, child or stepchild. Friends riding along on a teen’s e-bike will no longer be allowed.' },
      { q: 'Do you need a license for an e-bike in Illinois?', a: 'No. A low-speed electric bicycle is excluded from the definition of motor vehicle in 625 ILCS 5/1-146 and is neither a moped nor a motor driven cycle under 1-140.10. No license, registration or insurance applies, as long as the bike stays inside the three classes and under the wattage limit.' },
    ],
    body: (h) => `
<h2>The Illinois rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Motor under ${E().maxWatts} W; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph with a speedometer`, '625 ILCS 5/1-140.10'],
  ['License, registration, insurance', 'Not required: not a motor vehicle', '625 ILCS 5/1-146, 5/1-140.10'],
  ['Class 3 minimum age', `${E().class3MinAge}`, '625 ILCS 5/11-1517'],
  ['Class 1 and 2 minimum age', 'None until December 31, 2026; 15 from January 1, 2027', 'P.A. 104-0854'],
  ['Helmet', 'No statewide rule found', '625 ILCS 5/11-1517'],
  ['Bike paths', 'Allowed unless the body in charge bans e-bikes or a class', '625 ILCS 5/11-1517(f)'],
  ['Sidewalks', 'Prohibited statewide', '625 ILCS 5/11-1517(g)'],
  ['Label', 'Required', '625 ILCS 5/11-1517'],
])}
<h2>What Illinois e-bike laws will change on January 1, 2027</h2>
<p>Public Act 104-0854, passed as SB 3484, takes effect on January 1, 2027. From that day it sets a minimum age of 15 for class 1 and class 2 riders, while class 3 stays at 16. It stops riders under 18 from carrying passengers other than a sibling, stepsibling, child or stepchild. It also treats any electric bicycle that is not a low-speed electric bicycle as a motor driven cycle, which pulls out-of-class machines into the motor vehicle rules.</p>
<p>The act reshapes local power at the same time. Local governments, home rule units included, can then regulate low-speed e-bikes only as section 11-1517 allows, and park districts, forest preserve districts, conservation districts and transit districts gain the power to regulate them by ordinance on their land.</p>
<h2>Getting a family ready for the new age line</h2>
<p>${LOI ? 'The checker on this page applies the rule in force since January 1, 2027: 15 for class 1 and 2. A child under 15 who rode one in 2026 has to wait. Because class 3 requires 16, only class 1 and 2 bikes fit a teenager of 15.' : 'The checker on this page applies today’s rule, with no minimum for class 1 and 2. A child under 15 who rides one now has until December 31, 2026; after that the bike has to wait. Because class 3 already requires 16, a household with teenagers of 15 will find that only class 1 and 2 bikes fit them in 2027.'} The ${h.a('e-bike-helmet-age-laws', 'helmet and age page')} compares this with other states, and the ${h.a('class-3-e-bike', 'class 3 page')} lists the states that keep class 3 for older riders.</p>
<h2>Where you can ride in Illinois</h2>
<p>The sidewalk ban in 11-1517(g) is one of the plainest rules in the section: no low-speed e-bike rides on a sidewalk, in any town. Bike paths are open by default, and the state agency, municipality, county or local authority with jurisdiction may close them to e-bikes or to one class. From 2027 the list of bodies that can act grows to include park, forest preserve, conservation and transit districts, so the posted rule at a forest preserve trail is the one to follow.</p>`,
  },
});
