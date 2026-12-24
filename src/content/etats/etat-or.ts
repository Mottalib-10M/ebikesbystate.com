import { defineGuide } from '../../lib/guide-types';
import { enVigueur, etat } from '../../lib/engine/regles';

const E = () => etat('OR')!;
/** Or. Laws 2026, ch. 101: ORS 807.020(15) as amended, operative January 1, 2027 (read on 2026-12-24). */
const LOI = enVigueur('2027-01-01');

export default defineGuide({
  id: 'etat-or', group: 'etat', order: 29,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'e-bike-law-checker'],
  outil: { kind: 'reponse-etat', etat: 'OR' },
  en: {
    slug: 'e-bike-laws-oregon', nav: 'Oregon', card: 'Age 16 for every class until the end of 2026, then 14 for class 1, and no sidewalks',
    title: 'E-Bike Laws Oregon 2026: Age 16, No Sidewalks, 2027 Rule',
    description: 'E-bike laws in Oregon for 2026: age 16 for every class, 14 for class 1 from January 1, 2027, helmets under 16, no riding on sidewalks and no license from 16 on.',
    h1: 'Oregon e-bike laws: age 16 in 2026, 14 for class 1 from 2027',
    intro: () => `Oregon e-bike laws ${LOI ? 'changed on January 1, 2027. Class 1 is now open from 14; class 2 and class 3 stay at 16, the age that applied to every e-bike until the end of 2026.' : 'change on January 1, 2027. Until then nobody under 16 may ride any e-bike; after that date, class 1 opens at 14 and the other classes stay at 16.'}`,
    resume: (h) => `Oregon is strict on age and on sidewalks, and silent on watts. Through December 31, 2026, ORS 807.020 gave the freedom to ride without a license only from 16, whatever the class, and in practice that was the minimum age. House Bill 4007, chapter 101 of the 2026 laws, changes it from January 1, 2027: class 1 from 14, class 2 and class 3 from 16, with younger riders allowed on class 1 or 2 inside a bicycle safety program. From 16 on there is no license, no registration and no insurance, since ORS 814.405 treats an e-bike as a bicycle and not as a motor vehicle. The classes date from 2024 and, unusually, the current definition in ORS 801.258 gives no wattage limit. Riding an e-bike on a sidewalk is an offense of its own under ORS 814.410. Helmets are required under ${E().helmetUnderAge}. We did not find a clear statewide rule on paths in the chapters we read. The texts were read on ${h.date(E().sources[0].readOn)}, on archived copies of the legislature’s site.`,
    faqs: () => [
      { q: 'Can a 14-year-old ride an e-bike in Oregon?', a: `${LOI ? 'Yes, since January 1, 2027,' : 'Not in 2026. From January 1, 2027, yes,'} on a class 1 only, which helps while you pedal and stops at 20 mph. Class 2, with its throttle, and class 3 stay at 16. A bicycle safety program may let younger riders use class 1 or 2 during its sessions. A helmet is required under 16 in every case.` },
      { q: 'Can you ride an e-bike on the sidewalk in Oregon?', a: `No. ORS 814.410 makes operating an electric assisted bicycle on a sidewalk an offense. An ordinary bicycle has more freedom there than an e-bike, which surprises many riders. Get off and walk the bike, or use the bike lane and the road. The text we read carries no exception for going slowly or for riding with the motor off.` },
      { q: 'Do you need a license for an e-bike in Oregon?', a: `Not from age 16. Oregon considers the bike a bicycle and asks for no driver’s license, registration or insurance. ${LOI ? 'Since January 1, 2027, riders of 14 and 15 may also ride a class 1 without a license; class 2 and class 3 stay closed to them outside a bicycle safety program for class 2.' : 'Below 16 the exemption does not apply in 2026, which is why younger riders are barred. From January 1, 2027, riders of 14 and 15 may ride a class 1 under the new law.'}` },
      { q: 'What is an “impostor e-bike” in Oregon?', a: `It is the name used in House Bill 4007 for a machine sold as an electric bicycle that does not meet the definition. From January 1, 2027 selling one that way is an offense. The target is the seller, but the buyer is left with a vehicle that may need a title, insurance and a license. Check the class label and the top speed before paying.` },
    ],
    body: (h) => `
<h2>The Oregon rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  [`Minimum age until December 31, 2026`, `16, every class`, `ORS 807.020(15)`],
  [`Minimum age from January 1, 2027`, `14 for class 1; 16 for class 2 and 3`, `Or. Laws 2026, ch. 101`],
  [`License, registration, insurance`, LOI ? `Not required from 16, or from 14 on a class 1` : `Not required from 16`, `ORS 814.405, 807.020`],
  [`Helmet`, `Under ${E().helmetUnderAge}`, LOI ? `ORS 814.486` : `ORS 814.485`],
  [`Sidewalks`, `Riding prohibited`, `ORS 814.410(1)(e)`],
  [`Watts`, `No limit in the current definition`, `ORS 801.258`],
  [`Class 3 equipment`, `Speedometer`, `ORS 801.258`],
])}
<h2>What January 1, 2027 changes in Oregon e-bike laws</h2>
<p>House Bill 4007 was approved on April 7, 2026 and takes effect with the new year. Three things move. The age for class 1 drops to 14, so a family can plan a school commute two years earlier, provided the bike has no throttle. The helmet rule is rewritten to cover riders under 16 on bicycles, e-bikes and scooters alike. And sellers who pass off a faster machine as an e-bike commit an offense. ${LOI ? 'If you are buying for a 14-year-old, choose a class 1.' : 'If you are buying a holiday present for a 14-year-old, wait until January to let them ride it, and choose a class 1.'}</p>
<h2>No sidewalks, even slowly</h2>
<p>The sidewalk rule is the one riders break without knowing. Oregon lists it among the specific offenses for electric assisted bicycles, apart from the rules for ordinary bikes. On a stretch without a bike lane, your choices are the travel lane or walking the bike. Plan routes on neighborhood streets where you can.</p>
<h2>Paths: what we could not settle</h2>
<p>The chapters we read do not give one statewide rule for e-bikes on paths and trails. City trails, state parks and federal land each answer to their manager. Look up the trail by name before you go, and carry a class 1 if you want the widest choice: it is the class land managers admit first. The ${h.a('e-bike-law-checker', 'law checker')} says “not settled” for the same reason.</p>
<h2>No watt limit, but a speed limit</h2>
<p>Oregon dropped the wattage cap when it adopted the classes, so a strong motor does not by itself push a bike out of the definition. Speed does. Help must stop at 20 or 28 mph according to the class. If you ride into Washington State, remember that its definition limits the motor to 750 watts. Portland has run income-based e-bike rebates with a waitlist; the ${h.a('e-bike-rebates', 'rebate page')} gives the amount and the conditions.</p>`,
  },
});
