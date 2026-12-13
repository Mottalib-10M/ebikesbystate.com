import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('MN')!;

export default defineGuide({
  id: 'etat-mn', group: 'etat', order: 27,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'e-bike-law-checker'],
  outil: { kind: 'reponse-etat', etat: 'MN' },
  en: {
    slug: 'e-bike-laws-minnesota', nav: 'Minnesota', card: 'Nobody under 15 on any e-bike, third-party battery tests, and class 3 allowed on paths',
    title: 'E-Bike Laws Minnesota 2026: Age 15, Paths, Battery Tests',
    description: 'E-bike laws in Minnesota for 2026: no rider under 15 on any class, no license or plate, bike paths open to class 3 unless banned, and tested batteries required.',
    h1: 'Minnesota e-bike laws: age 15 for every class, and open paths',
    intro: () => `Minnesota e-bike laws set one age for every class: 15. Below it, a child may not operate an electric-assisted bicycle at all, even the slowest one.`,
    resume: (h) => `Most states keep their age limit for class 3. Minnesota applies it across the board: under Minn. Stat. § 169.222, subdivision 6a, nobody under ${E().minAgeAny} may operate an electric-assisted bicycle, whatever its class. From ${E().minAgeAny} on, the state asks for little. The bike counts as a bicycle and not as a motor vehicle, so there is no license, no registration and no insurance, and the e-bike section requires no helmet. The definition in § 169.011 does more than sort speeds. The motor may give no more than ${E().maxWatts} watts, and the battery or drive system must have been tested to a safety standard by a third-party laboratory. The law also names a fourth kind, the multiple-mode bike, which can switch between classes. On paths, class 1 and 2 may ride with the motor on unless a trail statute bans it, and class 3 may too unless the local authority or agency says no. Sidewalks follow the bicycle rule. Both sections were read on ${h.date(E().sources[0].readOn)} on the Revisor of Statutes’ site.`,
    faqs: () => [
      { q: 'How old do you have to be to ride an e-bike in Minnesota?', a: `Fifteen, for every class. Minn. Stat. § 169.222, subd. 6a forbids anyone under ${E().minAgeAny} to operate an electric-assisted bicycle. It makes no exception for class 1 and none, in the text we read, for a parent riding alongside. A younger child may ride an ordinary bicycle, or travel as a passenger on a bike built to carry one.` },
      { q: 'Do you need a helmet on an e-bike in Minnesota?', a: `State law does not require one: we found none in chapter 169, the traffic code, for an electric-assisted bicycle. A bill to require helmets under 18, SF 3236, passed the Senate in 2026 but was not enacted. A city, a school or an event can still ask for one. At 20 mph or more, wearing one is common sense whatever the statute says.` },
      { q: 'Can I ride a class 3 e-bike on a Minnesota bike trail?', a: `Yes, unless the local authority or state agency in charge has prohibited it. Minnesota is more open than most states here. Class 1 and 2 have the same access, subject to the statutes on state and regional trails. Natural-surface trails for walkers and bike parks may have their own rules, so check with the manager before you ride dirt.` },
      { q: 'What is a multiple-mode e-bike in Minnesota?', a: `It is a bike that can work in more than one class, for example a throttle mode to 20 mph and a pedal mode to 28 mph. Minnesota writes it into the law, where many states leave it in a gray area. It must have a speedometer showing miles per hour, as a class 3 does, and on paths it is treated with class 3.` },
    ],
    body: (h) => `
<h2>The Minnesota rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  [`Minimum age`, `${E().minAgeAny}, every class`, `Minn. Stat. § 169.222, subd. 6a`],
  [`Motor`, `No more than ${E().maxWatts} watts`, `Minn. Stat. § 169.011, subd. 27`],
  [`Battery or drive system`, `Tested to a safety standard by a third-party lab`, `Minn. Stat. § 169.011, subd. 27`],
  [`License, registration, insurance`, `Not required: not a motor vehicle`, `Minn. Stat. § 169.011, subd. 42`],
  [`Helmet`, `No state rule`, `Minn. Stat. § 169.222`],
  [`Paths`, `Class 1 and 2 yes; class 3 yes unless prohibited`, `Minn. Stat. § 169.222`],
  [`Sidewalks`, `Not in a business district unless permitted`, `Minn. Stat. § 169.222, subd. 4`],
])}
<h2>What age 15 means for a family</h2>
<p>A class 1 bought for a 13-year-old to ride to school is not a legal plan in Minnesota, however gentle the motor. Parents coming from a state with no minimum age are often surprised. The choice until the fifteenth birthday is a regular bicycle or a seat behind an adult. A cargo bike sold to carry passengers answers the second case; the ${h.a('electric-cargo-bike', 'cargo bike page')} lists some, with the load each maker allows.</p>
<h2>The battery clause in Minnesota e-bike laws</h2>
<p>Fires from poorly made packs led many cities to write rules on batteries. Minnesota put the requirement in the definition itself: without a third-party test to a safety standard, the bike does not fit. UL 2849, for the whole electrical system, and UL 2271, for the battery, are the marks to look for. Ask the seller for the certificate of your exact model, not for a general statement about the brand, and keep it with the invoice. The ${h.a('e-bike-battery', 'battery page')} explains the difference between the two.</p>
<h2>Paths, parks and downtown sidewalks</h2>
<p>The state opens paths to all classes and lets authorities close them, through the general bicycle section or through the statutes on state trails and local bikeways. So the sign decides. On sidewalks the bicycle rule applies to e-bikes: keep off them in a business district unless the city permits riding there, and give way to people on foot everywhere. A city may ban sidewalk riding entirely.</p>
<h2>Buying with the rules in mind</h2>
<p>For an adult who wants one bike for road and trail, Minnesota is a good place for a class 3, since paths are open to it by default. Look for the speedometer, the class label and the lab test. The state’s income tax credit for e-bikes is closed for now; the ${h.a('e-bike-rebates', 'rebate page')} keeps its status.</p>`,
  },
});
