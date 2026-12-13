import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';
import { aide, usd0 } from '../../lib/blocs';

const E = () => etat('TX')!;
const austin = () => aide('tx-austin-energy');

export default defineGuide({
  id: 'etat-tx', group: 'etat', order: 13,
  related: ['austin-energy-e-bike-rebate', 'class-3-e-bike', 'do-you-need-a-license-for-an-e-bike', 'e-bike-classes', 'home'],
  outil: { kind: 'reponse-etat', etat: 'TX' },
  en: {
    slug: 'e-bike-laws-texas', nav: 'Texas', card: 'Class 3 at 15, no license or plate, local sidewalk rules',
    title: 'E-Bike Laws Texas 2026: Class 3 at 15, License, Sidewalks',
    description: 'E-bike laws in Texas for 2026: class 3 from age 15, no license, plate or insurance, no state helmet rule, local sidewalk bans and where e-bikes may ride.',
    h1: 'Texas e-bike laws: class 3 at 15, no license, and where you can ride',
    intro: () => `Texas e-bike laws come from one 2019 bill: three classes, no license, class 3 from age ${E().class3MinAge}. See who may ride which class at 14, 16 and as an adult.`,
    resume: (h) => `Texas has run on the same e-bike framework since HB 2188 of the 86th Legislature took effect on September 1, 2019. The bill wrote an electric bicycle into Transportation Code § 541.201 and the three classes into § 664.001: a motor under ${E().maxWatts} watts, assistance to ${E().class1Mph} mph for class 1 and 2 and up to ${E().class3Mph} mph for class 3. An owner may not register an e-bike for the road (§ 502.143), and § 551.107(a) switches off the license and financial responsibility chapters, so there is no license, plate or insurance. The one age line sits at class 3, which riders under ${E().class3MinAge} may not operate, though they may ride as passengers. We found no helmet rule in the bill, nor in chapters 521, 551 and 664 of the Transportation Code as they stand. Texas leans toward access: neither the department nor a city may ban e-bikes where ordinary bicycles may go, except on natural-surface paths closed to motor vehicles, while cities may ban them on sidewalks. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'How old do you have to be to ride a class 3 e-bike in Texas?', a: `${E().class3MinAge}. Section 551.107(c) of the Transportation Code bars younger riders from operating a class 3, but lets them ride on one as passengers. Class 1 and class 2 bikes carry no state minimum age in HB 2188, so the age question in Texas only arises for the fastest class.` },
      { q: 'Do you need a license or insurance for an e-bike in Texas?', a: 'No. Section 551.107(a) says the subtitles covering driver’s licenses and financial responsibility do not apply to operating an e-bike, and § 502.143 says an owner may not register one for use on a public highway. A bike that meets the class definitions needs no license, no plate and no insurance policy.' },
      { q: 'Is there a helmet law for e-bikes in Texas?', a: 'We found none at state level. HB 2188, the 2019 law that sets the Texas e-bike rules, has no helmet requirement, and neither do chapters 521, 551 and 664 of the Transportation Code, which we searched. A helmet remains a sensible choice, and a city may have its own rule, so check the ordinances where you ride.' },
      { q: 'Can a Texas city ban e-bikes on sidewalks or trails?', a: 'On sidewalks, yes: a local authority may prohibit e-bikes there. On trails and roads, much less so. A city or the department may not ban e-bikes on a highway used mainly by motor vehicles, or where non-electric bicycles are allowed, unless the path is closed to motor vehicles and has a natural surface. Cities may set speed limits on bike paths.' },
    ],
    body: (h) => `
<h2>The Texas rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Motor under ${E().maxWatts} W; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph`, 'Transp. Code § 541.201, § 664.001'],
  ['License and insurance', 'Not required', 'Transp. Code § 551.107(a)'],
  ['Registration', 'An e-bike may not be registered for the highway', 'Transp. Code § 502.143'],
  ['Class 3 minimum age', `${E().class3MinAge}; younger riders only as passengers`, 'Transp. Code § 551.107(c)'],
  ['Helmet', 'No state requirement', 'HB 2188 (2019)'],
  ['Paths and roads', 'Allowed wherever bicycles are; natural-surface paths closed to motor vehicles may exclude them', 'HB 2188 (2019)'],
  ['Sidewalks', 'A local authority may prohibit e-bikes', 'HB 2188 (2019)'],
  ['Label', 'Required on bikes made or sold from January 1, 2020', 'Transp. Code ch. 664'],
])}
<h2>Why Texas e-bike laws favor access</h2>
<p>HB 2188 limits what governments may close. Neither the state transportation department nor a local authority may keep e-bikes off a road used mainly by motor vehicles, or out of a place where an ordinary bicycle may go. The one carve-out is a path closed to motor vehicles that has a natural surface tread. What cities keep is the power to set speed limits on bicycle paths and to prohibit e-bikes on sidewalks, which makes the sidewalk the place where Texas rules differ most from town to town.</p>
<h2>Labels, and the bikes outside the classes</h2>
<p>Chapter 664 asks for a label on every e-bike manufactured or sold on or after January 1, 2020. The label is what ties a bike to its class, and the class decides who may ride it. A machine with a motor of ${E().maxWatts} watts or more, or one that assists past ${E().class3Mph} mph, falls outside the § 664.001 classes. The ${h.a('e-bike-classes', 'classes page')} explains the three tiers and the ${h.a('do-you-need-a-license-for-an-e-bike', 'license page')} what happens outside them.</p>
<h2>What has not changed, and Austin’s rebate</h2>
<p>Bills on e-bikes came up in the 89th Legislature in 2025, SB 1865 and HB 4089 among them, and were reported as not enacted; we could not confirm their fate on the official statute site, which did not display, so this page relies on the enrolled text of HB 2188. There is no statewide rebate. Austin Energy runs its own for its electricity customers, paying by price band up to ${usd0(austin().amountStandard)}, or ${usd0(austin().amountIncomeQualified)} for customers enrolled in Austin’s Customer Assistance Program, as a check after purchase. The ${h.a('e-bike-rebates', 'rebates page')} has the bands.</p>`,
  },
});
