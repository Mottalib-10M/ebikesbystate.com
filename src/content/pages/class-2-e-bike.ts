import { defineGuide } from '../../lib/guide-types';
import { ETATS } from '../../lib/engine/regles';
import { nb } from '../../lib/blocs';
import { MODELES, classeModele, nomModele } from '../../lib/engine/modeles';

const c2 = () => MODELES.filter((m) => { const c = classeModele(m); return c.classe === 2 || c.mixte; });

export default defineGuide({
  id: 'class-2-e-bike', group: 'lois', order: 3,
  related: ['e-bike-classes', 'class-3-e-bike', 'cheap-electric-bike', 'home'],
  outil: { kind: 'vers-loi', classe: 2 },
  en: {
    slug: 'class-2-e-bike', nav: 'Class 2 e-bike', card: 'Throttle bikes: paths, helmets and age in your state',
    title: 'Class 2 E-Bike Rules 2026: Throttle, Paths, Age by State',
    description: 'Class 2 e-bike rules for 2026: a throttle with help to 20 mph, where throttle bikes may ride, helmet ages, trail limits and popular class 2 bikes by state.',
    h1: 'Class 2 e-bike: the throttle class and where it may ride',
    intro: () => `A class 2 e-bike has a throttle that can move it without pedaling, with motor help cut at 20 mph. Pick your state to see where it may ride and who needs a helmet.`,
    resume: (h) => `Class 2 is the throttle class: twist or press and the bike moves without pedaling, but the motor stops helping at 20 mph, like a class 1. Most of the cheaper bikes sold online are class 2, or class 2 with an optional 28 mph pedal mode. In the vehicle code of the ${nb((e) => e.threeClass === true)} jurisdictions that use the classes, a class 2 is treated much like a class 1 on roads and in bike lanes, with two exceptions on age: Maine sets 16 for class 2, and Hawaii lets riders under 16 use one only with an adult supervising. The difference shows on trails: some land managers open natural-surface trails to class 1 only, because a throttle lets the bike move with no pedaling at all. Helmet rules follow age, under ${[...new Set(ETATS.map((e) => e.helmetUnderAge).filter((x): x is number => x !== null))].sort((a, b) => a - b).join(', ')} depending on the state. The federal definition that governs how the bike is sold is the same for all classes (${h.src('usc_2085', '15 U.S.C. § 2085')}).`,
    faqs: () => [
      { q: 'Is a throttle e-bike legal on the street?', a: `Yes, as a class 2, in every jurisdiction that uses the classes, if the throttle stops helping at 20 mph and the motor stays under the state’s ceiling. ${nb((e) => e.threeClass === false) ? `${nb((e) => e.threeClass === false)} jurisdictions do not use the classes and apply their own category; check them in the checker.` : ''}` },
      { q: 'Can I ride a class 2 e-bike on a mountain bike trail?', a: 'Only where the trail manager allows it. Some trail systems that open to e-bikes open to class 1 only, because the throttle moves the bike without pedaling. State parks, national forests, counties and cities each set their own rule; the sign at the trailhead decides.' },
      { q: 'Is there an age limit for a class 2 e-bike?', a: `In Maine, yes: 16. In Hawaii, a rider under 16 needs a parent, guardian or other adult supervising. ${nb((e) => e.minAgeAny !== null)} jurisdictions set an age for every e-bike, and Utah wants a parent beside riders under 14. Elsewhere we found no class 2 age in the texts listed for each state. Helmet laws, though, usually apply below a set age, and some rebates and rental programs have their own age rules.` },
      { q: 'What happens if my class 2 bike goes over 20 mph on the throttle?', a: 'Then it is not a class 2. A throttle that keeps pushing past 20 mph takes the bike out of the e-bike classes, and most states would treat it as a moped or motor vehicle. Some bikes are sold with an unlocked mode: leaving it on changes the legal status, whatever the sticker says.' },
    ],
    body: (h) => `
<h2>Class 2 bikes on this site</h2>
${c2().length ? h.table(['Bike', 'Price', 'Pedal help to', 'Class from maker figures'], c2().map((m) => { const c = classeModele(m); return [h.a(`modele-${m.slug}`, nomModele(m)), m.priceUsd ? h.usd(m.priceUsd) : '–', m.topAssistMph ? `${m.topAssistMph} mph` : '–', c.mixte ? 'Class 2 throttle, class 3 pedal mode' : 'Class 2']; }), 'Maker figures, read on each product page.') : ''}
<h2>Why throttles are treated differently on trails</h2>
<p>On a road, a throttle changes little: the bike tops out at the same 20 mph as a class 1. On a narrow dirt trail, it means a bike can move without the rider pedaling, which land managers see as closer to a motor vehicle. That is the reason some trail systems draw the line at class 1, and why a class 2 rider should check the sign before leaving the pavement.</p>
<h2>Class 2 with a 28 mph pedal mode</h2>
<p>Many bikes combine a 20 mph throttle with pedal help that runs to 28 mph. Read strictly, they fit no single class: the throttle points to class 2, the 28 mph help to class 3, and most state definitions of class 3 exclude throttles. Makers handle this with a setting. Ride in the class 2 setting where your state’s class 3 rule bans throttles, and in states with a class 3 age, remember that the 28 mph mode also brings the age rule.</p>
<h2>A note on cheap throttle bikes</h2>
<p>Low-priced throttle bikes sold online sometimes list a peak power well above 750 W or an “off-road” speed. The law reads the continuous power and the speed the bike can reach; before buying, check that the label and spec sheet put the bike inside class 2. The ${h.a('e-bike-classes', 'class finder')} turns the figures into a class.</p>`,
  },
});
