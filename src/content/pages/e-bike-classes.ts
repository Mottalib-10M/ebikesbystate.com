import { defineGuide } from '../../lib/guide-types';
import { ETATS } from '../../lib/engine/regles';
import { nb, noms } from '../../lib/blocs';
import { MODELES, classeModele, nomModele } from '../../lib/engine/modeles';

const sans = () => ETATS.filter((e) => e.threeClass === false).map((e) => e.code);
const autresW = () => ETATS.filter((e) => e.maxWatts !== null && e.maxWatts !== 750);
const etiquette = () => nb((e) => e.labelRequired === true);

export default defineGuide({
  id: 'e-bike-classes', group: 'outils', order: 4,
  related: ['class-3-e-bike', 'class-2-e-bike', 'home', 'e-bike-models-compared'],
  outil: { kind: 'classe' },
  en: {
    slug: 'e-bike-classes', nav: 'E-bike classes', card: 'Class 1, 2 or 3 from the speed, the throttle and the motor',
    title: 'E-Bike Classes 2026: Class 1, 2 and 3 Explained (US)',
    description: 'E-bike classes in the US for 2026: what makes a bike class 1, 2 or 3, the 20 and 28 mph cut-offs, the 750 W ceiling, the label, and bikes outside the classes.',
    h1: 'E-bike classes 1, 2 and 3: which one is your bike?',
    intro: () => `E-bike classes come from two questions: does the motor help only while you pedal or also with a throttle, and does it stop helping at 20 or 28 mph. Type your bike’s figures to get its class.`,
    resume: (h) => `Class 1: the motor helps only while you pedal and stops at 20 mph. Class 2: a throttle can move the bike without pedaling, and the motor still stops at 20 mph. Class 3: the motor helps only while you pedal, up to 28 mph. All three share a motor ceiling, ${h.P.federal.watts} W in the federal definition and in most states, and fully working pedals. ${nb((e) => e.threeClass === true)} of the ${ETATS.length} jurisdictions on this site use these classes in their vehicle code${sans().length ? `; ${noms(sans())} ${sans().length === 1 ? 'does' : 'do'} not` : ''}. The class is printed on a label that ${etiquette()} states require makers to fix to the frame, with the top assisted speed and the motor’s wattage. A bike that goes past these limits, or can be unlocked to do so, is not an e-bike in the eyes of the law: it becomes a moped or a motor vehicle, with a license, a plate and insurance.`,
    faqs: (h) => [
      { q: 'What is the difference between class 2 and class 3?', a: 'The throttle and the top assisted speed. A class 2 has a throttle that moves the bike without pedaling and its motor stops at 20 mph. A class 3 has no throttle in most state definitions and helps you pedal up to 28 mph. Class 3 often carries a minimum age and stays off shared paths unless allowed.' },
      { q: 'Is a 1,000 W e-bike legal?', a: `Not as an e-bike in states that use the federal ${h.P.federal.watts} W ceiling: above it, the bike is treated as a moped or motor vehicle. ${autresW().length ? `${noms(autresW().map((e) => e.code))} ${autresW().length === 1 ? 'sets' : 'set'} a different ceiling in ${autresW().length === 1 ? 'its' : 'their'} definition.` : ''} Peak power printed next to the nominal power does not count: the law looks at the continuous rating.` },
      { q: 'My bike has a throttle and pedal assist to 28 mph. What class is it?', a: `Neither cleanly. The 28 mph pedal help points to class 3, but most states define class 3 as pedal-only. ${MODELES.filter((m) => classeModele(m).mixte).length ? `Bikes such as the ${nomModele(MODELES.filter((m) => classeModele(m).mixte)[0])} ship this way with a setting that limits them to class 2.` : 'Many popular bikes ship this way with a setting that limits them.'} Ride it in that class 2 setting where your state requires it.` },
      { q: 'Where do I find the class of my bike?', a: 'On the label on the frame, often near the bottom bracket or on the seat tube, which gives the class, the top assisted speed and the motor’s continuous wattage. No label? The maker’s spec sheet gives the same figures; the tool on this page turns them into a class.' },
      { q: 'Does a bike unlocked by an app change class?', a: 'Yes, by what it can do, not by its sticker. A bike set to help past 28 mph or to throttle past 20 mph falls outside every class and loses the bicycle status that makes license, plate and insurance unnecessary. Several states also forbid changing a bike’s speed after sale without changing its label.' },
    ],
    body: (h) => `
<h2>The three classes side by side</h2>
${h.table(['', 'Class 1', 'Class 2', 'Class 3'], [['How the motor helps', 'Only while pedaling', 'Pedaling or throttle', 'Only while pedaling'], ['Motor help stops at', '20 mph', '20 mph', '28 mph'], ['Throttle', 'No', 'Yes', 'No, in most states'], ['Motor ceiling (federal and most states)', `${h.P.federal.watts} W`, `${h.P.federal.watts} W`, `${h.P.federal.watts} W`], ['Minimum age', 'Rare', 'Rare', `In ${nb((e) => e.class3MinAge !== null)} jurisdictions`], ['Shared paths', 'Where bicycles go', 'Where bicycles go', `Kept off by default in ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions`]], 'The model rules most states adopted; your state’s own text decides.')}
<h2>Where the three classes come from</h2>
<p>Congress defined a “low-speed electric bicycle” in 2002 for product safety only: working pedals, a motor under ${h.P.federal.watts} W, and under ${h.P.federal.mph} mph on the motor alone with a ${h.P.federal.poidsLb}-pound rider (${h.src('usc_2085', '15 U.S.C. § 2085')}). That definition lets the Consumer Product Safety Commission treat such a bike as a bicycle when it is sold. It says nothing about roads, paths or ages. The three classes were written later into state vehicle codes, one state at a time, so that a rider’s rights follow the kind of help the motor gives.</p>
<h2>Reading a spec sheet the way the law does</h2>
<p>Three lines decide. The <strong>top assisted speed</strong>: 20 mph for classes 1 and 2, 28 mph for class 3. The <strong>throttle</strong>: present or not, and its top speed. The <strong>continuous motor power</strong>, often called nominal or rated power: not the peak figure many listings print in larger type. A 750 W motor with a 1,200 W peak is a 750 W motor for the law.</p>
<h2>Bikes outside every class</h2>
<p>Powerful bikes sold as “off-road” or with an unlock mode are the common case: more than 750 W, help past 28 mph, or a throttle that goes past 20 mph. On a public road they are mopeds or motorcycles in most states, which means a title, a plate, insurance and a license. Calling them e-bikes in an ad does not change that, and several states now require the class label to match what the bike can actually do.</p>
<h2>Why the class matters to you</h2>
<p>It decides where you may ride, from what age and with what equipment. A class 1 is welcome on most trails that allow bicycles; a class 3 is kept to roads and bike lanes in many states and needs a helmet at any age in ${nb((e) => !!e.helmetClass3All)} of them. The ${h.a('home', 'state rules checker')} applies your state’s text to your class and age.</p>`,
  },
});
