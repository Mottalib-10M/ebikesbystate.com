import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';
import { aide, usd0 } from '../../lib/blocs';

const E = () => etat('WA')!;
const wsdot = () => aide('wa-wsdot');

export default defineGuide({
  id: 'etat-wa', group: 'etat', order: 12,
  related: ['washington-e-bike-rebate', 'class-3-e-bike', 'do-you-need-a-license-for-an-e-bike', 'home'],
  outil: { kind: 'reponse-etat', etat: 'WA' },
  en: {
    slug: 'e-bike-laws-washington', nav: 'Washington', card: 'Class 3 at 16, shared-use paths, the 2026 definition and the WSDOT rebate',
    title: 'E-Bike Laws Washington 2026: Class 3 Age, Paths, Rebate',
    description: 'E-bike laws in Washington for 2026: class 3 from 16, kept off shared-use paths and sidewalks, the 2026 definition change and the WSDOT rebate up to $1,200.',
    h1: 'Washington e-bike laws: class 3 age, shared-use paths and the 2026 definition',
    intro: () => `Washington e-bike laws let anyone ride a class 1 or 2 without a license and hold class 3 for riders ${E().class3MinAge} and up. The table gives the answer at three ages.`,
    resume: (h) => `Washington defines the electric-assisted bicycle in RCW 46.04.169: three classes, a motor of no more than ${E().maxWatts} watts, help cut at ${E().class1Mph} mph for class 1 and 2 and at ${E().class3Mph} mph for class 3, which must carry a speedometer. No driver’s license is needed, but RCW 46.20.500 bars anyone under ${E().class3MinAge} from operating a class 3. Title 46 treats an e-bike like a bicycle (RCW 46.37.690), which is why there is no registration or insurance; we found no separate sentence spelling out that exemption. We found no helmet age in chapters 46.20, 46.37 and 46.61 of the state code, which only send e-bike riders to the helmet laws that apply to bicycles; some cities have their own. Where you may ride depends on the class: shared-use paths are open to class 1 and 2, closed to class 3 unless a local jurisdiction allows it, and class 3 stays off sidewalks in most cases. In 2026 the legislature tightened the definition against bikes that can be unlocked. Washington also runs a statewide rebate. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'How old do you need to be for a class 3 e-bike in Washington?', a: `${E().class3MinAge}. RCW 46.20.500(3) says a person under that age may not operate a class 3 electric-assisted bicycle. Class 1 and class 2 bikes carry no state minimum age in the sections we read, and no driver’s license is required for any of the three classes.` },
      { q: 'Can I ride a class 3 e-bike on the sidewalk in Washington?', a: 'Not as a rule. RCW 46.61.710 keeps class 3 bikes off sidewalks unless there is no alternative route on a bicycle or pedestrian path, or a local ordinance allows it. Class 1 and class 2 bikes follow the ordinary bicycle rules, which leave room for city ordinances.' },
      { q: 'Is there a helmet law for e-bikes in Washington?', a: 'Not at state level in the sections we read: RCW 46.04.169, 46.20.500, 46.37.690 and 46.61.710 contain no e-bike helmet requirement. Some Washington cities have local helmet ordinances, which we have not checked one by one, so look up the rule where you ride.' },
      { q: 'How does the WSDOT e-bike rebate work in Washington?', a: `WSDOT’s WE-Bike program takes ${usd0(wsdot().amountStandard)} off the price at a participating shop, or ${usd0(wsdot().amountIncomeQualified)} for households at or under 80% of the county median. Applicants must live in Washington and be 16 or older. Applications stay open until March 29, 2027, with a monthly lottery on the second Monday.` },
      { q: 'What did Washington change in its e-bike definition in 2026?', a: 'Chapter 159, Laws of 2026 (ESSB 6110) amended RCW 46.04.169. A vehicle that can exceed 20 mph on motor power alone is no longer an e-bike, and neither is one designed or sold to be easily reconfigured by a switch, software or an app. The effective date was reported as June 11, 2026.' },
    ],
    body: (h) => `
<h2>The Washington rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Motor of ${E().maxWatts} W or less; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph with a speedometer`, 'RCW 46.04.169'],
  ['Driver’s license', 'Not required', 'RCW 46.20.500'],
  ['Registration and insurance', 'None: an e-bike follows the bicycle provisions of Title 46', 'RCW 46.37.690(3)'],
  ['Class 3 minimum age', `${E().class3MinAge}`, 'RCW 46.20.500(3)'],
  ['Helmet', 'No statewide e-bike rule found', 'RCW 46.04.169, 46.20.500, 46.37.690, 46.61.710'],
  ['Paths and trails', 'Class 1 and 2 on shared-use paths; class 3 only if allowed locally; natural-surface trails closed unless opened', 'RCW 46.61.710'],
  ['Sidewalks', 'Class 3 only without an alternative route or with a local ordinance', 'RCW 46.61.710'],
  ['Label', 'Class, top assisted speed and wattage, Arial 9 point, since July 1, 2018', 'RCW 46.37.690'],
])}
<h2>Washington e-bike laws on paths, trails and sidewalks</h2>
<p>RCW 46.61.710 does most of the sorting. Class 1 and class 2 riders may use shared-use paths and any part of a highway set aside for bicycles, subject to limits a local jurisdiction or state agency adopts. Class 3 riders may use facilities inside or alongside a highway, but not a shared-use path unless a local jurisdiction opens it to them. Nonmotorized trails with a natural surface are closed to all e-bikes unless the managing authority allows them, so a dirt trail in a park needs a posted permission.</p>
<p>The sidewalk rule follows the same logic. A class 3 belongs on a sidewalk only when no bicycle or pedestrian path offers another route, or when a city ordinance says yes. The ${h.a('class-3-e-bike', 'class 3 page')} sets this next to other states that also separate the fastest class.</p>
<h2>The 2026 definition and the label</h2>
<p>Chapter 159, Laws of 2026, also known as ESSB 6110, aimed at bikes that leave the factory legal but can be pushed past their class. Anything able to go beyond 20 mph on the motor alone, or built or marketed to be reconfigured with a switch, a program or a phone app, sits outside RCW 46.04.169. The effective date was reported as June 11, 2026; we read the change in the history of the RCW page, not in the session law itself. Since July 1, 2018, every e-bike carries a label giving its class, its top assisted speed and its motor wattage in 9-point Arial, which is the quickest way to check what you are buying.</p>
<h2>The WE-Bike rebate, second round</h2>
<p>WSDOT opened the second round of its rebate on March 30, 2026. A resident aged 16 or older applies, and a monthly lottery runs on the second Monday. Every applicant for the ${usd0(wsdot().amountStandard)} tier is selected; a limited number of ${usd0(wsdot().amountIncomeQualified)} rebates remain for households at or under 80% of their county median income. The discount comes off the price at a participating shop. The ${h.a('e-bike-rebates', 'rebates page')} lists this program with the others still open.</p>`,
  },
});
