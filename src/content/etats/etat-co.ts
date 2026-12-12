import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';
import { aide, usd0 } from '../../lib/blocs';

const E = () => etat('CO')!;
const credit = () => aide('co-tax-credit');
const voucher = () => aide('co-ceo-rebate');
const denver = () => aide('co-denver');

export default defineGuide({
  id: 'etat-co', group: 'etat', order: 11,
  related: ['e-bike-rebates', 'class-3-e-bike', 'e-bike-helmet-age-laws', 'home'],
  outil: { kind: 'regles', etat: 'CO' },
  en: {
    slug: 'e-bike-laws-colorado', nav: 'Colorado', card: 'Class 3 at 16, the 2025 label reform and the tax credit',
    title: 'E-Bike Laws Colorado 2026: Class 3 Age, Labels, Tax Credit',
    description: 'E-bike laws in Colorado for 2026: class 3 from 16, helmets under 18 on a class 3, the 2025 reform on modified bikes and labels, and the tax credit at checkout.',
    h1: 'Colorado e-bike laws: class 3 age, path access, labels and the tax credit',
    intro: () => `Colorado e-bike laws keep class 3 for riders ${E().class3MinAge} and older and send class 3 off most paths. Pick the rider’s age and the class to read the rule that applies.`,
    resume: (h) => `Colorado writes its e-bike definition into C.R.S. § 42-1-102(28.5): two or three wheels, a motor of no more than ${E().maxWatts} W, and three classes cut at ${E().class1Mph} and ${E().class3Mph} mph. The same title takes e-bikes out of the meaning of motor vehicle and spares them registration; the license and insurance exemptions were not found as explicit sentences in what we read. Riders under ${E().class3MinAge} may not operate a class 3, though they can sit as passengers on one built to carry them, and anyone under 18 on a class 3 wears a bicycle helmet. Class 1 and 2 bikes may use paths that bicycles use unless a local authority says otherwise, while class 3 stays off them unless the path runs inside a street or the authority opens it. HB25-1197, in force since August 6, 2025, shut out modified bikes and tightened labels. Colorado also pays buyers, through a point-of-sale tax credit and an income-qualified voucher. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'How old do you have to be to ride a class 3 e-bike in Colorado?', a: `${E().class3MinAge}. A younger child may ride on a class 3 only as a passenger, and only on a bike designed to carry passengers. Since the 2025 reform, sellers must tell buyers about this under-16 ban along with the bike’s wattage, top speed and class, so the rule should appear at the point of sale.` },
      { q: 'Do I need a helmet on an e-bike in Colorado?', a: 'Only in one case at state level: riders and passengers under 18 on a class 3 must wear a bicycle helmet meeting the CPSC or ASTM standard, under C.R.S. § 42-4-1412(15)(b). The e-bike statute has no helmet rule for class 1 or class 2 riders of any age.' },
      { q: 'Can I ride a class 3 e-bike on a bike path in Colorado?', a: 'Usually not. Under C.R.S. § 42-4-1412(14) a class 3 stays off bike and pedestrian paths unless the path lies within a street or highway, or the local authority permits it. Class 1 and class 2 bikes go where bicycles go, unless a local authority prohibits them on a given path.' },
      { q: 'How much is the Colorado e-bike tax credit?', a: `${usd0(credit().amountStandard)} off the price at the register in 2026, rising to $450 for sales from January 1, 2027. There is no income limit. It covers one new bike per resident per year, with a motor of ${E().maxWatts} W or less, bought from a participating retailer. The program is scheduled to run through 2032.` },
      { q: 'What happens to a modified e-bike in Colorado?', a: 'Since August 6, 2025, a bike that has been modified, or that can easily be reconfigured past the class limits, is no longer an e-bike under HB25-1197. Selling something as an e-bike when it is not one counts as a deceptive trade practice, so the label must match what the bike can actually do.' },
    ],
    body: (h) => `
<h2>The Colorado rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Two or three wheels; motor of ${E().maxWatts} W or less; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph`, 'C.R.S. § 42-1-102(28.5)'],
  ['Registration', 'Exempt; an e-bike is not a motor vehicle', 'C.R.S. § 42-3-103(1)(b)(I), § 42-1-102(58)'],
  ['License and insurance', 'The official text we read does not settle it in an explicit sentence', 'Not found'],
  ['Class 3 minimum age', `${E().class3MinAge}; younger riders only as passengers`, 'HB17-1151'],
  ['Helmet', 'Class 3 riders and passengers under 18', 'C.R.S. § 42-4-1412(15)(b)'],
  ['Paths', 'Class 1 and 2 allowed unless banned locally; class 3 only within a street or with local permission', 'C.R.S. § 42-4-1412(14)'],
  ['Sidewalks', 'The official text we read does not settle it', 'Not found'],
  ['Label and speedometer', 'Label required; class 3 carries a speedometer', 'HB25-1197, C.R.S. § 42-4-221(10)(c)'],
])}
<h2>How HB25-1197 changed Colorado e-bike laws</h2>
<p>HB25-1197 was signed on May 28, 2025, and it took effect on August 6, 2025 as chapter 279. The bill draws a firm line around the word “e-bike”: a vehicle that has been modified, or that a rider can easily reconfigure beyond its class, falls outside the definition. It also creates a “multiple mode” category for bikes that switch between classes. From January 1, 2027, the label on those bikes must show the highest class they can reach, or every class they can run in.</p>
<p>Sellers carry new duties too. A store has to disclose the motor’s wattage, the top assisted speed, the class, and the fact that riders under 16 may not use a class 3. Calling a product an e-bike when it is not one is now a deceptive trade practice. Lithium-ion batteries sold with these bikes must hold a UL 2849 or EN 15194 certification.</p>
<h2>Teenagers, passengers and the class 3 line</h2>
<p>Colorado’s age rule bites only on class 3. A 15-year-old may own and ride a class 1 or class 2 without any state age limit we found, but cannot pilot a class 3, which must also carry a speedometer. The passenger exception matters for families with long-tail cargo bikes: a younger child can ride along on a class 3 built for a passenger. For helmets, the state rule again stops at class 3 and at age 18, so a city ordinance is the only place a broader rule could come from. The ${h.a('class-3-e-bike', 'class 3 page')} compares this split with other states.</p>
<h2>Money for buyers: credit, voucher and Denver</h2>
<p>Colorado runs two statewide programs at once. The tax credit works at the counter: ${usd0(credit().amountStandard)} comes off the price for any resident in 2026, with no income test, and the amount rises on January 1, 2027. The Colorado Energy Office adds an income-qualified voucher worth up to ${usd0(voucher().amountIncomeQualified)}, plus ${usd0(voucher().amountCargoExtra)} more for cargo bikes, through one-week sign-up windows in January and March 2027 followed by a lottery. Households under 80% of the county median, or enrolled in a program such as LEAP or SSI, qualify. Denver’s own voucher of up to ${usd0(denver().amountIncomeQualified)} has given out all of its 2026 funds and keeps a waitlist. The ${h.a('e-bike-rebates', 'rebates page')} tracks each program’s status.</p>`,
  },
});
