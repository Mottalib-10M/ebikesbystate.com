import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';
import { aide, usd0 } from '../../lib/blocs';

const E = () => etat('MA')!;
const masscec = () => aide('ma-masscec');

export default defineGuide({
  id: 'etat-ma', group: 'etat', order: 18,
  related: ['e-bike-classes', 'e-bike-helmet-age-laws', 'class-3-e-bike', 'home'],
  outil: { kind: 'regles', etat: 'MA' },
  en: {
    slug: 'e-bike-laws-massachusetts', nav: 'Massachusetts', card: 'Two classes only, no sidewalks, helmets to 16',
    title: 'E-Bike Laws Massachusetts 2026: Two Classes, Helmet, Paths',
    description: 'E-bike laws in Massachusetts for 2026: only class 1 and 2 count, helmets for riders 16 and under, no sidewalk riding, local path rules and pending 2026 bills.',
    h1: 'Massachusetts e-bike laws: two classes, helmets, sidewalks and paths',
    intro: () => `Massachusetts e-bike laws recognize only class 1 and class 2, ban sidewalk riding and require a helmet under ${E().helmetUnderAge}. Enter the rider’s age and the bike’s class to check.`,
    resume: (h) => `Massachusetts is a two-class state. Mass. Gen. Laws ch. 90, § 1 defines an electric bicycle as a class 1 or class 2 bike with a motor of ${E().maxWatts} watts or less, assistance ending at ${E().class1Mph} mph, and excludes it from the meaning of motorized bicycle. There is no class 3: a pedal-assist bike that helps up to 28 mph is not an electric bicycle under state law, and the text we read does not say what it is instead. Whether e-bikes are also excluded from motor vehicles, which would settle license, registration and insurance, is a question the official text we read does not settle. Other rules are clear. Riders and passengers under ${E().helmetUnderAge} wear a helmet under ch. 85, § 11B. Sidewalk riding is prohibited statewide. E-bikes have the rights of bicycles on paths, but a city or state agency may prohibit or regulate them after notice and a hearing. Bills drafted in 2026 to replace this system had not been enacted by December 12, 2026. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'Is a class 3 e-bike legal in Massachusetts?', a: 'Massachusetts law does not have a class 3. Its definition covers class 1 and class 2 only, so a pedal-assist bike that helps up to 28 mph is not an “electric bicycle” under state law. The text we read does not settle what such a bike counts as instead, so treat its legal status as an open question.' },
      { q: 'Who has to wear a helmet on an e-bike in Massachusetts?', a: `Riders and passengers under ${E().helmetUnderAge}, that is 16 and younger. The general bicycle helmet law in ch. 85, § 11B applies to e-bikes through ch. 85, § 11B3/4(b). Adults 17 and older have no state helmet duty on a class 1 or class 2 e-bike.` },
      { q: 'Can you ride an e-bike on the sidewalk in Massachusetts?', a: 'No. Chapter 85, § 11B3/4(b) prohibits riding an electric bicycle on a sidewalk anywhere in the Commonwealth. The ban covers both classes the state recognizes and all ages, so the street, a bike lane or a path open to e-bikes is where a rider belongs.' },
      { q: 'Do you need a license or registration for an e-bike in Massachusetts?', a: 'The official text we read does not settle it. Chapter 90, § 1 removes electric bicycles from the definition of motorized bicycle, but we could not read in full whether they are also outside the definition of motor vehicle, which is what decides license, registration and insurance. We do not guess on this point.' },
      { q: 'Is the Massachusetts e-bike rebate still open?', a: `No. The statewide MassCEC voucher, worth ${usd0(masscec().amountStandard)} or ${usd0(masscec().amountIncomeQualified)} for income-qualified buyers after a lottery, ran in 2025 and is closed; MassCEC states it does not plan to reopen it in 2026. Boston’s pilot incentive was funded until December 2026 with no further round planned.` },
    ],
    body: (h) => `
<h2>The Massachusetts rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Class 1 and class 2 only; motor of ${E().maxWatts} W or less; assistance to ${E().class1Mph} mph`, 'Mass. Gen. Laws ch. 90, § 1'],
  ['Class 3', 'Not defined; status of a 28 mph bike not settled by the text read', 'Mass. Gen. Laws ch. 90, § 1'],
  ['License, registration, insurance', 'The official text we read does not settle it', 'Mass. Gen. Laws ch. 90, § 1'],
  ['Helmet', `Riders and passengers under ${E().helmetUnderAge}`, 'Mass. Gen. Laws ch. 85, § 11B, § 11B3/4(b)'],
  ['Paths', 'Bicycle rights; local or state bodies may prohibit or regulate after a hearing', 'Mass. Gen. Laws ch. 85, § 11B3/4'],
  ['Sidewalks', 'Prohibited statewide', 'Mass. Gen. Laws ch. 85, § 11B3/4(b)'],
  ['Label', 'Required', 'Mass. Gen. Laws ch. 85, § 11B3/4'],
])}
<h2>Why Massachusetts e-bike laws stop at class 2</h2>
<p>Most of this site’s state pages work with three classes. Massachusetts writes only two. Its definition keeps the electric bicycle to class 1 and class 2, both with assistance ending at ${E().class1Mph} mph and a motor of ${E().maxWatts} watts or less. A faster pedal-assist bike falls outside that word, and the statute we read gives it no other home. A buyer looking at a 28 mph model should know that the state rules on this page do not cover it. The ${h.a('e-bike-classes', 'classes page')} explains what class 3 means elsewhere.</p>
<h2>Paths, bikeways and natural-surface trails</h2>
<p>An e-bike rider has the rights of a cyclist on bike paths and bikeways. A municipality, local authority or state agency may prohibit or regulate e-bikes on them, speed limits included, but only after public notice and a hearing. Nonmotorized trails with a natural surface are closed to e-bikes unless the authority allows them. Whether each class is treated alike on a given path depends on that local decision; the official text we read does not settle a class-by-class rule.</p>
<h2>The 2026 bills that did not become law</h2>
<p>Three proposals in 2026 carried a speed-based framework for micromobility: the Governor’s Ride Safe Act, filed as S.3077 on May 4, 2026, and the economic development bills H.5562 in the House and S.3178 in the Senate. As of December 12, 2026 we found no enacted chapter, so the two-class definition above remains the law. For helmet ages across states, see the ${h.a('e-bike-helmet-age-laws', 'helmet and age page')}.</p>`,
  },
});
