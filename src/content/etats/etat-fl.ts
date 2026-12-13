import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('FL')!;

export default defineGuide({
  id: 'etat-fl', group: 'etat', order: 14,
  related: ['e-bike-helmet-age-laws', 'e-bike-classes', 'do-you-need-a-license-for-an-e-bike', 'home'],
  outil: { kind: 'reponse-etat', etat: 'FL' },
  en: {
    slug: 'e-bike-laws-florida', nav: 'Florida', card: 'Helmets under 16, local age rules since 2025, the 2026 veto',
    title: 'E-Bike Laws Florida 2026: Helmet, Local Age Rules, Paths',
    description: 'E-bike laws in Florida for 2026: helmet under 16, no license or registration, local age and ID rules since 2025, paths, sidewalks and the 2026 vetoed bill.',
    h1: 'Florida e-bike laws: helmets under 16, local age rules and paths',
    intro: () => `Florida e-bike laws treat an e-bike like a bicycle, with a helmet under ${E().helmetUnderAge}, while letting cities and counties add age rules. The table gives the answer by class and age.`,
    resume: (h) => `Florida defines the electric bicycle in Fla. Stat. § 316.003(23): a bicycle or tricycle with a seat and a motor of less than ${E().maxWatts} watts, sorted into three classes with assistance cut at ${E().class1Mph} mph or ${E().class3Mph} mph. Section 316.20655 gives e-bike riders the rights and duties of cyclists and spares them a driver’s license, registration and insurance. The state helmet rule is the bicycle rule: riders and passengers under ${E().helmetUnderAge} wear one, whatever the class. State law sets no minimum age of its own, but since July 1, 2025 a city or county may set one, require riders to carry a government photo ID, and offer training. E-bikes may use bicycle and multiuse paths, which local and state bodies may restrict, and sidewalk use follows the bicycle rules unless a local ordinance says more. A 2026 bill that would have capped sidewalk speeds was vetoed. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'Is there a minimum age to ride an e-bike in Florida?', a: 'Not in state law. The statutes we read set no statewide minimum age for any class. Since July 1, 2025, however, chapter 2025-149 lets local governments set minimum ages for e-bikes, so a city or county ordinance may require an older rider. Check the ordinance where you live before handing a teenager a class 3.' },
      { q: 'Do you need a helmet on an e-bike in Florida?', a: `Riders and passengers under ${E().helmetUnderAge} must wear a bicycle helmet under § 316.2065(3)(d). The rule reaches e-bikes because § 316.20655(1) gives them the duties of bicycles. Florida adds no helmet rule specific to class 3, so an adult rider is not required by state law to wear one on any class.` },
      { q: 'Can you ride an e-bike on the sidewalk in Florida?', a: 'Under state law, yes, under the bicycle rules: yield to pedestrians and give an audible signal before passing them (§ 316.2065(10)). A city or county may adopt an ordinance on e-bike use on sidewalks, so a local ban or limit can apply. The 2026 bill that would have set a 10 mph sidewalk cap near pedestrians was vetoed.' },
      { q: 'Can a Florida city ask e-bike riders for ID?', a: 'Yes, since July 1, 2025. Chapter 2025-149, from CS/SB 462, lets a local government require riders to carry a government-issued photo ID while operating an e-bike, alongside local minimum ages and e-bike training. These powers are written into § 316.20655(8) and (9), and they apply only where a local ordinance uses them.' },
      { q: 'Did Florida pass a new e-bike law in 2026?', a: 'No. CS/SB 382 would have capped e-bikes at 10 mph on sidewalks near pedestrians, required yielding and an audible signal on shared paths, and created a micromobility task force. It was vetoed on June 25, 2026, so none of it is law. The rules in force are those of 2025.' },
    ],
    body: (h) => `
<h2>The Florida rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Definition and classes', `Bicycle or tricycle with a seat; motor under ${E().maxWatts} W; class 1 and 2 to ${E().class1Mph} mph, class 3 to ${E().class3Mph} mph`, 'Fla. Stat. § 316.003(23)'],
  ['License, registration, insurance', 'Not required', 'Fla. Stat. § 316.20655'],
  ['Minimum age', 'None statewide; local governments may set one', 'Fla. Stat. § 316.20655(8)-(9)'],
  ['Helmet', `Riders and passengers under ${E().helmetUnderAge}`, 'Fla. Stat. § 316.2065(3)(d), § 316.20655(1)'],
  ['Paths', 'Allowed on bicycle and multiuse paths; local and state bodies may restrict', 'Fla. Stat. § 316.20655(7)'],
  ['Sidewalks', 'Bicycle rules unless a local ordinance applies', 'Fla. Stat. § 316.20655(1), § 316.2065(10)'],
  ['Label', 'Required since January 1, 2021', 'Fla. Stat. § 316.20655'],
])}
<h2>Florida e-bike laws after the 2025 local powers</h2>
<p>The main change of recent years did not raise a statewide bar; it moved decisions down to local government. Chapter 2025-149, from CS/SB 462, was approved on June 19, 2025 and took effect on July 1, 2025. It lets municipalities and counties set minimum ages for e-bike riders, require a government photo ID while riding, and run e-bike training. A family can therefore face different rules in two neighboring towns. The state text gives the power; the ordinance decides whether it is used.</p>
<h2>Paths, trail networks, beaches and dunes</h2>
<p>Section 316.20655(7) opens bicycle paths and multiuse paths to e-bikes, class 3 included, wherever bicycles are allowed. The same section lets a municipality, a county or a state agency restrict or prohibit e-bikes on paths and on trail networks it manages, and on beaches and dunes. A posted sign at a trailhead or a beach access point carries the rule. The ${h.a('e-bike-classes', 'classes page')} explains which bikes count as class 1, 2 or 3 when a sign names a class.</p>
<h2>Labels, tampering and the vetoed 2026 bill</h2>
<p>Every e-bike in Florida has needed a label since January 1, 2021, and changing a bike’s speed or power without updating that label is prohibited. In 2026 the legislature went further with CS/SB 382, which would have limited sidewalk speed to 10 mph near pedestrians, required riders on shared paths to yield and signal, and set up a micromobility task force. The governor vetoed it on June 25, 2026. For helmets compared across states, see the ${h.a('e-bike-helmet-age-laws', 'helmet and age page')}.</p>`,
  },
});
