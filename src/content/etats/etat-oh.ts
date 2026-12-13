import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('OH')!;

export default defineGuide({
  id: 'etat-oh', group: 'etat', order: 24,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'e-bike-law-checker'],
  outil: { kind: 'reponse-etat', etat: 'OH' },
  en: {
    slug: 'e-bike-laws-ohio', nav: 'Ohio', card: 'Class 3 from 16 with a helmet, and a sidewalk rule that turns the motor off',
    title: 'E-Bike Laws Ohio 2026: Class 3 at 16, Helmets, Sidewalks',
    description: 'E-bike laws in Ohio for 2026: class 3 from age 16 with a helmet at any age, sidewalks only with the motor off, dirt trails closed unless opened, and no license.',
    h1: 'Ohio e-bike laws: class 3 age and helmet, sidewalks and trails',
    intro: () => `Ohio e-bike laws ask for no license and no plate. A helmet is required on a class 3 (help to 28 mph) for the rider and any passenger; on slower e-bikes we found no state helmet rule. On a sidewalk the motor stays off.`,
    resume: (h) => `Ohio adopted the three classes in Ohio Rev. Code § 4511.01, with one strict word: the motor must be under ${E().maxWatts} watts, not at that figure. An electric bicycle is kept out of the definition of a motor vehicle, so it carries no registration, no driver’s license requirement and no motor vehicle insurance. Section 4511.522 holds the rest. Nobody under ${E().class3MinAge} may operate a class 3, though a younger person may ride on one as a passenger. Everyone on a class 3, operator or passenger, wears a helmet that meets the CPSC or ASTM standard. Class 1 and 2 may use bike paths and shared-use paths unless the authority in charge forbids it; class 3 may not, except along a highway or with permission. Mountain bike trails, hiking trails and natural surfaces are closed to every class until the authority opens them. On a sidewalk the motor must not be engaged. These texts were read on ${h.date(E().sources[0].readOn)} on archived copies of the state’s code site.`,
    faqs: () => [
      { q: 'Can a 15-year-old ride an e-bike in Ohio?', a: `A class 1 or a class 2, yes: we found no minimum age for them in chapter 4511, the state’s traffic code. A class 3, no. Section 4511.522 reserves its operation for riders of ${E().class3MinAge} and over. A 15-year-old may still be a passenger on a class 3 built for one, wearing a helmet. Bills on a minimum age were filed in 2026 and had not been enacted when we read the code.` },
      { q: 'Can you ride an e-bike on the sidewalk in Ohio?', a: `Only with the motor not engaged, under § 4511.711. You may pedal it like an ordinary bicycle, or walk it. Local authorities can add rules of their own, and some downtown districts ban bicycles from sidewalks altogether. With a throttle bike, keep your thumb off it until you are back on the street or the path.` },
      { q: 'Do you need a license or insurance for an e-bike in Ohio?', a: `No. The code excludes electric bicycles from its definition of a motor vehicle, and with it go registration, a driver’s license and compulsory motor insurance. The exclusion covers bikes that fit one of the three classes, with a motor under ${E().maxWatts} watts. A faster or stronger machine is a moped or a motorcycle and needs papers.` },
      { q: 'Are e-bikes allowed on mountain bike trails in Ohio?', a: `Not by default. State law keeps all three classes off trails designated for mountain bikes or hiking and off natural-surface paths, unless the authority that manages them allows it. Ask the park district or the state park before you load the bike. A paved rail trail is another matter: class 1 and 2 are welcome there unless a sign says otherwise.` },
    ],
    body: (h) => `
<h2>The Ohio rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  [`Motor`, `Under ${E().maxWatts} watts`, `Ohio Rev. Code § 4511.01`],
  [`License, registration, insurance`, `Not required: not a motor vehicle`, `Ohio Rev. Code §§ 4501.01, 4511.01`],
  [`Class 3 minimum age`, `${E().class3MinAge} to operate; younger passengers allowed`, `Ohio Rev. Code § 4511.522`],
  [`Helmet`, `Every class 3 operator and passenger`, `Ohio Rev. Code § 4511.522(D)(2)`],
  [`Bike and shared-use paths`, `Class 1 and 2 yes; class 3 along a highway or with permission`, `Ohio Rev. Code § 4511.522(C)`],
  [`Sidewalk`, `Motor not engaged`, `Ohio Rev. Code § 4511.711(A)`],
])}
<h2>Three places, three answers in Ohio e-bike laws</h2>
<p>The same bike changes status within a single ride. On the street and in the bike lane, all classes may ride. On a paved shared-use path, class 1 and 2 carry on and class 3 stops, unless the path runs along a highway or its manager has let class 3 in. On a dirt trail, everyone stops. A rider who links a suburb to a city by rail trail should therefore think twice about a class 3, however useful the extra speed is on the road part. The ${h.a('class-3-e-bike', 'class 3 page')} compares this with other states.</p>
<h2>Helmets: the class decides, not the age</h2>
<p>In many states the helmet rule ends on a birthday. Ohio ties it to the machine. On a class 3 a 50-year-old owes a helmet exactly like a 16-year-old, and so does the person on the back. On a class 1 or 2 we found no helmet rule in chapter 4511, though cities can have one. If you own a bike that switches between class 2 and class 3 settings, the helmet belongs with the faster one.</p>
<h2>Labels and a speedometer</h2>
<p>Since January 1, 2020, the maker or distributor must label the bike with its class, top assisted speed and wattage. A class 3 also needs a speedometer. The bike has to meet the federal equipment rules for bicycles. The wattage on that label matters more in Ohio than in states that write “750 watts or less”: the Ohio text says less than ${E().maxWatts}. If your label reads exactly 750, the safest course is to ask the seller how the maker classifies the bike, in writing.</p>
<h2>What could change</h2>
<p>Several 2026 bills touch e-bikes: one on rider education, others on a minimum age and helmets. None had become law on the day we read the code. If you have a young rider at home, check again before the spring. Cleveland, for its part, has run an e-bike rebate pilot; the ${h.a('e-bike-rebates', 'rebate page')} gives its status.</p>`,
  },
});
