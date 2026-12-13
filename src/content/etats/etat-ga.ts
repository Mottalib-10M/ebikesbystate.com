import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('GA')!;

export default defineGuide({
  id: 'etat-ga', group: 'etat', order: 26,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'e-bike-law-checker'],
  outil: { kind: 'reponse-etat', etat: 'GA' },
  en: {
    slug: 'e-bike-laws-georgia', nav: 'Georgia', card: 'Class III from 15 with a helmet on every head, and paths closed to it unless opened',
    title: 'E-Bike Laws Georgia 2026: Class III at 15, Helmets, Paths',
    description: 'E-bike laws in Georgia for 2026: class III from age 15 with a helmet for rider and passenger, shared paths for class I and II, no license, no tag, no insurance.',
    h1: 'Georgia e-bike laws: class III age, helmets and shared paths',
    intro: () => `Georgia e-bike laws use Roman numerals for the three classes and keep the strict rules for the third: riders of 15 and up, a helmet on everyone, and roads before paths.`,
    resume: (h) => `Georgia calls the bike an electric assisted bicycle and numbers its classes I, II and III. House Bill 454 of 2019 wrote the rules; the Department of Public Safety sums them up in a chart dated July 2024. The motor is capped at no more than ${E().maxWatts} watts. No class needs a registration, insurance or a driver’s license. Classes I and II have no minimum age in that chart. Class III is for riders of ${E().class3MinAge} and older, who still need no license, and O.C.G.A. § 40-6-303 puts a helmet on every class III operator and passenger. On paths the split is the same. Class I and II may use bicycle and shared-use paths where bicycles are allowed, unless the local authority or a state agency forbids it. Class III stays off them unless the path runs within or along a highway, or the authority lets it in. Every bike made since January 1, 2020 carries a label with its class. We read the bill and the chart on ${h.date(E().sources[0].readOn)}. We did not find the state’s sidewalk rule in them, nor its general helmet law for children.`,
    faqs: () => [
      { q: 'Do you need a license to ride an e-bike in Georgia?', a: `No, for any of the three classes. The Department of Public Safety chart of July 2024 says classes I and II have no age or license requirement, and class III riders must be ${E().class3MinAge} or older but need no license. Registration and insurance do not apply either. A machine over ${E().maxWatts} watts or faster than 28 mph is something else, and the chart sends it to the moped or motorcycle rules.` },
      { q: 'Is a helmet required on a class III e-bike in Georgia?', a: `Yes, for the operator and the passenger, at any age, under O.C.G.A. § 40-6-303. Classes I and II have no helmet rule in the e-bike part of the code. Georgia’s general bicycle law, O.C.G.A. § 40-6-296, is reported to require one under 16; we could not open its official text, so treat a child on any e-bike as needing one until you have checked.` },
      { q: 'Can I ride an e-bike on the shared path in my Georgia town?', a: `With a class I or II, yes, where ordinary bicycles may ride, unless the city, county or state agency has closed the path to them. With a class III, no, unless the path is part of a highway corridor or its authority has allowed it. Natural-surface trails closed to motor vehicles are ruled by whoever manages them.` },
      { q: 'What must the label on a Georgia e-bike show?', a: `Bikes made from January 1, 2020 carry a permanent label with the class, the top assisted speed and the motor’s wattage. A class III also has to have a speedometer. If you buy used and the label is missing, ask for the maker’s page of the exact model: without a class you cannot tell whether the age, helmet and path rules of class III reach you.` },
    ],
    body: (h) => `
<h2>The Georgia rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  [`Motor`, `No more than ${E().maxWatts} watts`, `O.C.G.A. § 40-1-1; DPS chart`],
  [`Classes`, `I, II and III`, `O.C.G.A. § 40-6-300`],
  [`License, registration, insurance`, `Not required for any class`, `DPS chart, July 2024`],
  [`Minimum age`, `Class III: ${E().class3MinAge}; none listed for I and II`, `DPS chart; HB 454`],
  [`Helmet`, `Class III: operator and passenger`, `O.C.G.A. § 40-6-303(c)`],
  [`Shared paths`, `I and II yes; III along a highway or with permission`, `HB 454`],
])}
<h2>Why class III has its own set of Georgia e-bike laws</h2>
<p>Read side by side, the three duties that Georgia adds for class III point the same way. A minimum age keeps the fastest bike from the youngest riders. A helmet at every age recognizes that a fall at 28 mph is not a fall at 12. Keeping it off shared paths separates it from people on foot. If none of those suits you, the simple answer is a class I or II, which escapes all three. Households with a 13-year-old and a commuter parent often end up with one bike of each kind.</p>
<h2>Riding between cities and counties</h2>
<p>The power to close a path to class I and II belongs to the body that controls it, so the answer can change at a county line. Look for the operator’s name at the trailhead and check its rules page. The same goes for opening a path to class III: it takes a decision, and a decision leaves a trace you can ask for.</p>
<h2>Sidewalks: what we could not settle</h2>
<p>Neither the bill nor the DPS chart answers the sidewalk question for e-bikes, and we will not guess. Many cities have an ordinance on bicycles and sidewalks; ask yours whether it covers electric ones. The ${h.a('e-bike-law-checker', 'law checker')} shows the same blank for Georgia, with the sources we read.</p>
<h2>Buying in Georgia</h2>
<p>Check the label, then the mode settings. Some bikes leave the shop as class II and switch to 28 mph in an app. In that mode the bike behaves like a class III, and a 14-year-old may not ride it. Atlanta has run an e-bike rebate whose status we could not confirm; the ${h.a('e-bike-rebates', 'rebate page')} says where to look. The ${h.a('e-bike-classes', 'classes page')} explains what each numeral means on the road.</p>`,
  },
});
