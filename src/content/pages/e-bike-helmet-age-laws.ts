import { defineGuide } from '../../lib/guide-types';
import { ETATS, cellule } from '../../lib/engine/regles';
import { nb } from '../../lib/blocs';

const parAge = () => { const m = new Map<number, string[]>(); ETATS.forEach((e) => { if (e.helmetUnderAge !== null) m.set(e.helmetUnderAge, [...(m.get(e.helmetUnderAge) ?? []), e.name]); }); return [...m.entries()].sort((a, b) => a[0] - b[0]); };

export default defineGuide({
  id: 'e-bike-helmet-age-laws', group: 'lois', order: 5,
  related: ['class-3-e-bike', 'do-you-need-a-license-for-an-e-bike', 'home', 'e-bike-classes'],
  outil: { kind: 'vers-loi' },
  en: {
    slug: 'e-bike-helmet-age-laws', nav: 'Helmet and age rules', card: 'Helmet ages and minimum ages, state by state',
    title: 'E-Bike Helmet and Age Laws 2026: Every State Compared',
    description: 'E-bike helmet and age laws for 2026 in every state: who must wear a helmet, the class 3 minimum age and the states with an age for any e-bike, read on statutes.',
    h1: 'E-bike helmet and age laws: what applies to you or your child',
    intro: () => `E-bike helmet laws follow age in most states and class in ${nb((e) => !!e.helmetClass3All)}, where every class 3 rider needs one. Pick your state, then type the rider’s age in the checker.`,
    resume: () => { const a = parAge(); return `Two rules decide most cases. The first is a helmet age: ${a.length ? a.map(([n, s]) => `under ${n} in ${s.length} ${s.length === 1 ? 'jurisdiction' : 'jurisdictions'}`).join(', ') : 'varies'}, read on the state texts in December 2026. The second is class: ${nb((e) => !!e.helmetClass3All)} jurisdictions require a helmet on a class 3 for every rider, adult or not. ${nb((e) => !!e.helmetClass3Under)} more ask for it on a class 3 under a set age, 18 in most, and Connecticut on every e-bike at any age. Minimum ages are rarer. ${nb((e) => e.class3MinAge !== null)} jurisdictions set one for class 3, most often 16, and ${nb((e) => e.minAgeAny !== null)} set one for any e-bike. Parents should read both lines: a 15-year-old may ride a class 1 legally with a helmet in a state where a class 3 is closed to them. Cities and counties can go further than the state on helmets, and some do; the checker shows the state rule and says so.`; },
    faqs: () => [
      { q: 'Do adults have to wear a helmet on an e-bike?', a: `On a class 1 or 2, not under state law in most states: helmet laws usually stop at an age. On a class 3, yes in the ${nb((e) => !!e.helmetClass3All)} jurisdictions that require one for every rider. A city or county ordinance can require a helmet for all ages; check where you ride.` },
      { q: 'What is the youngest age to ride an e-bike?', a: `In most states we found no minimum age for class 1 and class 2. ${nb((e) => e.minAgeAny !== null)} jurisdictions set an age for any e-bike, and ${nb((e) => e.class3MinAge !== null)} set one for class 3. Maine sets 16 for class 2. Three states count on an adult: under 14, Virginia allows a class 3 only under the immediate supervision of someone 18 or older, Utah allows class 1 and 2 only with a parent or guardian supervising, and Hawaii does the same under 16 for class 2 and 3. Rebate programs set their own ages too: 16 in Washington and Denver, 18 in most others.` },
      { q: 'Can my 12-year-old ride an e-bike?', a: 'On a class 1 or 2, we found no state rule against it in most states, and many require a helmet at that age. Utah wants a parent supervising. On a class 3, no where the state sets an age, except that Virginia and Hawaii allow it with an adult supervising. Check the state in the checker with age 12 for the exact rule.' },
      { q: 'Does a bicycle helmet count for an e-bike?', a: 'In the state texts we read, the helmet required on an e-bike is a bicycle helmet, often one meeting a named safety standard. Helmets built for higher speeds exist and are worth a look for a class 3 rider, but the state texts we read do not require them.' },
    ],
    body: (h) => `
<h2>E-bike helmet and age laws in every state</h2>
${h.table(['State', 'Helmet under age', 'Helmet on a class 3', 'Class 3 minimum age', 'Minimum age, any e-bike'], ETATS.map((e) => [e.name, cellule(e, 'helmetUnderAge'), e.helmetTous || e.helmetClass3All ? 'Every age' : e.helmetClass3Under ? `Under ${e.helmetClass3Under}` : e.helmetClass3All === null ? 'not settled' : 'no rule found', cellule(e, 'class3MinAge'), cellule(e, 'minAgeAny')]), 'From each state’s official text, read in December 2026. “No rule found”: we searched the sections named in the law checker for that state and found none; another law or a city may have one. “Not settled”: a general law may apply and we could not open it.')}
<h2>Why helmet rules follow class 3</h2>
<p>A fall at 28 mph is a different event from a fall at 15. States that adopted the three classes wrote a helmet rule for class 3 riders of every age, while leaving class 1 and 2 under the general bicycle helmet age, often 16 or 18. The result is that the same adult may ride a class 1 bareheaded and need a helmet on a class 3 in the same state.</p>
<h2>Parents: the two questions to ask</h2>
<p>Is the bike a class 3, and how old is the rider? If the bike can be set to class 3 (many can, from a menu), set it to class 1 or 2 for a younger rider: that is the simplest way to stay inside the law in states with a class 3 age. Then check the helmet age, which in some states covers every rider under 18.</p>
<h2>Local rules on top</h2>
<p>States set a floor; several cities and counties require helmets for all ages on bicycles or e-bikes, and park systems can add their own rules. The checker answers for the state and points to the statute; it does not list every local ordinance.</p>`,
  },
});
