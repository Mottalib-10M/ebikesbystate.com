import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('MD')!;

export default defineGuide({
  id: 'etat-md', group: 'etat', order: 28,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'e-bike-law-checker'],
  outil: { kind: 'reponse-etat', etat: 'MD' },
  en: {
    slug: 'e-bike-laws-maryland', nav: 'Maryland', card: 'Bicycles in law, class 3 from 16 on public roads, helmets to 16 enforced by a warning',
    title: 'E-Bike Laws Maryland 2026: Class 3 at 16, Helmets, Paths',
    description: 'E-bike laws in Maryland for 2026: an e-bike is a bicycle, class 3 from age 16 on public roads, helmets under 16, sidewalks allowed unless your town bans them.',
    h1: 'Maryland e-bike laws: bicycle status, class 3 age and helmets',
    intro: () => `Maryland e-bike laws start from one sentence: an electric bicycle is a bicycle. From there come no license, sidewalk riding by default, and a few limits for class 3.`,
    resume: (h) => `In Maryland the answer to most questions is in Transportation § 11-104, which puts electric bicycles inside the word bicycle, and § 11-135, which takes them out of the words motor vehicle. No license, registration or insurance follows from that. The classes are defined in § 11-117.1, with a motor rated at ${E().maxWatts} watts or less. Class 3 has two limits, both in § 21-1205.2. Nobody under ${E().class3MinAge} may operate one on a public highway, though they may ride as a passenger on a class 3 designed for it. And a class 3 stays off bicycle paths unless the path lies within or beside a highway right of way, or its authority allows it. Class 1 and 2 may use those paths unless a local authority or state agency prohibits them. Helmets are required under ${E().helmetUnderAge} on any bicycle, and the statute provides only for a warning. Sidewalks are open unless a local ordinance closes them. We read the 2026 Regular Session text of each section on ${h.date(E().sources[0].readOn)} and found no e-bike change from 2025 or 2026.`,
    faqs: () => [
      { q: 'Can you ride an e-bike on the sidewalk in Maryland?', a: `Yes, unless a local ordinance prohibits it. Transportation § 21-1103 covers bicycles, and e-bikes are bicycles in Maryland. Towns with busy main streets often have such an ordinance, so look for signs. Where riding is allowed, give way to people on foot; the state rule lets you be there, it does not give you priority.` },
      { q: 'What age can ride a class 3 e-bike in Maryland?', a: `Sixteen on a public highway, under § 21-1205.2. Someone younger may sit on the back of a class 3 designed to carry a passenger. For class 1 and class 2 we found no minimum age in the state’s Transportation Article. A parent choosing a bike for a 15-year-old should therefore look at those two classes.` },
      { q: 'Are helmets mandatory on e-bikes in Maryland?', a: `For riders and passengers under ${E().helmetUnderAge}, on any bicycle, electric ones included, under § 21-1207.1. The section is enforced by a warning, which makes it a duty without a fine. Adults have no state helmet rule, not even on a class 3. A county may be stricter, so check the rules where you ride.` },
      { q: 'Do I have to register my e-bike in Maryland?', a: `No. Section 11-135 leaves electric bicycles out of the definition of a motor vehicle, and registration, licensing and insurance are built on that definition. The exclusion protects bikes that meet § 11-117.1: pedals, a motor of ${E().maxWatts} watts or less and help that stops at the limit of the class. A modified bike that goes past those limits loses it.` },
    ],
    body: (h) => `
<h2>The Maryland rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  [`Status`, `A bicycle, not a motor vehicle`, `Transp. §§ 11-104, 11-135`],
  [`Motor`, `${E().maxWatts} watts or less`, `Transp. § 11-117.1`],
  [`License, registration, insurance`, `Not required`, `Transp. § 11-135`],
  [`Class 3 minimum age`, `${E().class3MinAge} to operate on a public highway`, `Transp. § 21-1205.2(b)`],
  [`Helmet`, `Under ${E().helmetUnderAge}, enforced by a warning`, `Transp. § 21-1207.1`],
  [`Bicycle paths`, `Class 1 and 2 unless prohibited; class 3 only beside a highway or if allowed`, `Transp. § 21-1205.2`],
  [`Sidewalks`, `Allowed unless a local ordinance prohibits`, `Transp. § 21-1103`],
])}
<h2>What “a bicycle” brings with it</h2>
<p>Being a bicycle in the eyes of the law is more than a label. You have the rights and the duties of any cyclist: stop at red lights, ride with traffic, use lights at night, leave sidewalks when a local ordinance says so. It also means that rules written for bicycles, such as the helmet age, reach your e-bike without naming it. When you look up a Maryland town’s code, search for “bicycle” and not only for “electric”.</p>
<h2>Maryland e-bike laws on class 3: road first</h2>
<p>Both class 3 limits come from the same idea, that 28 mph belongs among vehicles. The age of ${E().class3MinAge} applies on public highways, and paths set apart from the road are closed until their authority opens them. A path that runs inside a highway’s right of way is treated as part of the road and stays open. If your commute mixes a rail trail and streets, a class 1 or 2 avoids the question; if it is all road, class 3 saves time. The ${h.a('class-3-e-bike', 'class 3 page')} shows which other states think alike.</p>
<h2>Crossing into Washington, DC</h2>
<p>Many Maryland riders cross the District line. DC has its own definition, without the three classes: the motor may not push the bike past 20 mph, and riders must be 16. A 28 mph bike that is a class 3 in Maryland does not fit it. Slow the bike to its 20 mph setting before the line, and look at the DC answer in the ${h.a('e-bike-law-checker', 'law checker')}.</p>
<h2>Labels</h2>
<p>We could not settle from the sections we read whether Maryland itself requires a class label on the frame. Makers fix one for other states anyway. Read it before you buy: the class it shows decides whether the path on your route is open to you. The ${h.a('e-bike-classes', 'classes page')} tells you how to check it against the bike’s real settings.</p>`,
  },
});
