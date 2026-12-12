import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('PA')!;

export default defineGuide({
  id: 'etat-pa', group: 'etat', order: 21,
  related: ['e-bike-classes', 'e-bike-helmet-age-laws', 'do-you-need-a-license-for-an-e-bike', 'home'],
  outil: { kind: 'regles', etat: 'PA' },
  en: {
    slug: 'e-bike-laws-pennsylvania', nav: 'Pennsylvania', card: 'One category, riders 16 and up, helmets under 12',
    title: 'E-Bike Laws Pennsylvania 2026: Age 16, Helmet, No Classes',
    description: 'E-bike laws in Pennsylvania for 2026: one category, no classes, riders 16 and older, helmets under 12, no license or registration, and the sidewalk rules.',
    h1: 'Pennsylvania e-bike laws: one category, age 16, helmets and sidewalks',
    intro: () => `Pennsylvania e-bike laws use a single category, the pedalcycle with electric assist, for riders ${E().minAgeAny} and older. Enter the rider’s age to see whether the rules allow the ride.`,
    resume: (h) => `Pennsylvania never adopted the three classes. Since Act 154 of 2014, 75 Pa.C.S. § 102 has defined one category, the pedalcycle with electric assist: no more than 100 pounds, two or three wheels over 11 inches, working pedals, a motor of ${E().maxWatts} watts or less, and no more than 20 mph on motor power alone. Legally it is a pedalcycle, the state’s word for a bicycle. A rider must be at least ${E().minAgeAny} under § 3514, and PennDOT’s bulletin 14-21 confirms that no title, registration, insurance or driver’s license is needed. Riders under ${E().helmetUnderAge} wear a helmet, as on any pedalcycle. Sidewalks in business districts are off limits unless signs allow riding. Because the definition only limits speed on the motor alone, it does not say whether a 28 mph pedal-assist bike fits, and no class bill had been enacted by December 2026. Where e-bikes may go on paths is not settled by the official text we read. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'How old do you have to be to ride an e-bike in Pennsylvania?', a: `${E().minAgeAny}. Section 3514 of the Vehicle Code sets that minimum for anyone operating a pedalcycle with electric assist, and PennDOT bulletin 14-21 repeats it. Because Pennsylvania has a single category, the age is the same for every e-bike that fits the definition, whatever its top speed or motor type.` },
      { q: 'Do you need a license or registration for an e-bike in Pennsylvania?', a: 'No. PennDOT’s Driver and Vehicle Services bulletin 14-21, issued for Act 154, states that a pedalcycle with electric assist needs no title, no registration, no insurance and no driver’s license. This holds only for bikes inside the definition: 100 pounds or less, 750 watts or less, and no more than 20 mph on the motor alone.' },
      { q: 'Is there a helmet law for e-bikes in Pennsylvania?', a: `Yes, for riders under ${E().helmetUnderAge}. Section 3510 requires a helmet on any pedalcycle for that age group, and pedalcycles with electric assist are included. Since riders must be ${E().minAgeAny} to operate an e-bike, an e-bike rider below the helmet age should not be operating one at all. Adults have no state helmet duty.` },
      { q: 'Are class 3 e-bikes legal in Pennsylvania?', a: 'The law does not answer that directly. Pennsylvania has no classes, and its definition only caps speed on motor power alone at 20 mph. Whether a pedal-assist bike that helps up to 28 mph fits is not settled by the text. A bill to adopt the three classes advanced from committee but had not been enacted by December 2026.' },
    ],
    body: (h) => `
<h2>The Pennsylvania rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition', `One category: 100 lb or less, 2 or 3 wheels over 11 in, pedals, motor of ${E().maxWatts} W or less, 20 mph or less on the motor alone`, '75 Pa.C.S. § 102'],
  ['Classes', 'None', '75 Pa.C.S. § 102'],
  ['License, title, registration, insurance', 'Not required', 'PennDOT bulletin 14-21'],
  ['Minimum age', `${E().minAgeAny}`, '75 Pa.C.S. § 3514'],
  ['Helmet', `Under ${E().helmetUnderAge}, on any pedalcycle`, '75 Pa.C.S. § 3510'],
  ['Paths and trails', 'The official text we read does not settle it', 'Not found'],
  ['Sidewalks', 'Not in business districts unless signs allow; yield to pedestrians elsewhere', '75 Pa.C.S. § 3508'],
  ['Label', 'No requirement found', 'Sections read'],
])}
<h2>Pennsylvania e-bike laws without classes</h2>
<p>Where most labels on a showroom floor say class 1, 2 or 3, Pennsylvania’s statute looks at weight, wheels, pedals, wattage and motor-only speed. A bike that weighs 100 pounds or less, rolls on two or three wheels larger than 11 inches, has pedals that work, carries a motor of ${E().maxWatts} watts or less and cannot pass 20 mph on the motor alone is a pedalcycle with electric assist. Since the state has no classes, it also has no class label rule in the sections we read. The ${h.a('e-bike-classes', 'classes page')} explains the system Pennsylvania has not adopted.</p>
<h2>The 28 mph question</h2>
<p>The definition says nothing about how fast a bike may go with the rider pedaling. That leaves a fast pedal-assist bike, the kind sold as class 3 elsewhere, in an unclear place: the text neither includes nor excludes it. A bill to bring the three classes to Pennsylvania advanced out of committee, according to press reports, but had not been enacted as of December 2026, so the 2014 definition still governs.</p>
<h2>Age, helmets and sidewalks</h2>
<p>The age floor of ${E().minAgeAny} in § 3514 applies to every e-bike that fits the definition, so a 15-year-old may not ride one. The helmet rule in § 3510 covers riders under ${E().helmetUnderAge} on any pedalcycle. On sidewalks, § 3508 keeps pedalcycles, e-assist ones included, off sidewalks in business districts unless traffic-control devices allow riding, and requires riders elsewhere to yield to pedestrians. For rules on paths and trails, the official text we read does not settle the question, so look for posted signs. The ${h.a('e-bike-helmet-age-laws', 'helmet and age page')} compares these ages with other states.</p>`,
  },
});
