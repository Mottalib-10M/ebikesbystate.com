import { defineGuide } from '../../lib/guide-types';
import { ETATS, cellule } from '../../lib/engine/regles';
import { nb } from '../../lib/blocs';
import { MODELES, classeModele, nomModele } from '../../lib/engine/modeles';

const ages = () => { const m = new Map<number, string[]>(); ETATS.forEach((e) => { if (e.class3MinAge !== null) m.set(e.class3MinAge, [...(m.get(e.class3MinAge) ?? []), e.name]); }); return [...m.entries()].sort((a, b) => a[0] - b[0]); };
const c3 = () => MODELES.filter((m) => classeModele(m).classe === 3);

export default defineGuide({
  id: 'class-3-e-bike', group: 'lois', order: 2,
  related: ['e-bike-classes', 'e-bike-helmet-age-laws', 'class-2-e-bike', 'home'],
  outil: { kind: 'vers-loi', classe: 3 },
  en: {
    slug: 'class-3-e-bike', nav: 'Class 3 e-bike', card: '28 mph, minimum age, helmet and paths in your state',
    title: 'Class 3 E-Bike Laws 2026: Age, Helmet, Paths by State',
    description: 'Class 3 e-bike rules for 2026: pedal help to 28 mph, the minimum age in each state, helmets at any age, bike path access and where a class 3 may ride.',
    h1: 'Class 3 e-bike: who may ride one, and where, in your state',
    intro: () => `A class 3 e-bike helps you pedal up to 28 mph. In ${nb((e) => e.class3MinAge !== null)} states (counting DC) it has a minimum age, and in ${nb((e) => !!e.helmetClass3All)} a helmet is required at any age. Pick your state to open its rule.`,
    resume: (h) => { const a = ages(); return `A class 3 e-bike has no throttle in most state definitions and its motor helps until 28 mph, eight more than a class 1. That speed is why states treat it apart. ${a.length ? `The minimum age to ride one is ${a.map(([n, s]) => `${n} in ${s.length} ${s.length === 1 ? 'jurisdiction' : 'jurisdictions'}`).join(', ')}` : 'Minimum ages vary'}; Virginia and Hawaii let younger riders use one with an adult supervising. Elsewhere we found no age in the state text we searched, or the text does not settle it. ${nb((e) => !!e.helmetClass3All)} jurisdictions require every class 3 rider to wear a helmet, whatever the age. Shared-use paths and trails are the other line: ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions keep a class 3 off them unless the owner of the path opens them, so a class 3 belongs on roads and in bike lanes. Federal law only covers bikes under 20 mph on the motor alone (${h.src('usc_2085', '15 U.S.C. § 2085')}); a class 3 exists because states wrote it into their vehicle codes.`; },
    faqs: () => [
      { q: 'Can a 15-year-old ride a class 3 e-bike?', a: `In the ${nb((e) => e.class3MinAge !== null && e.class3MinAge > 15)} jurisdictions that set the class 3 age above 15, no, not even on a bike they own. Hawaii makes an exception with an adult supervising, and in Virginia the age to ride alone is 14. Where we found no class 3 age, no state rule we read stops them, but a helmet is usually required at that age. Choose the state and the age in the checker for the exact answer.` },
      { q: 'Is a class 3 e-bike allowed on bike paths?', a: `In ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions, not unless the agency that runs the path allows it; ${nb((e) => e.class3OnPaths === 'local')} leave it to local choice. On-street bike lanes are open to class 3 in states that use the classes. Look for a sign at the path entrance.` },
      { q: 'Does a class 3 e-bike need a license plate or insurance?', a: `Not in the states where the official text settles it, as long as the bike stays within 28 mph and the motor ceiling: ${nb((e) => e.registrationRequired === false)} jurisdictions say no registration, ${nb((e) => e.insuranceRequired === false)} no insurance. A bike unlocked past those limits is no longer a class 3 and falls under moped or motor vehicle rules.` },
      { q: 'Can a class 3 e-bike have a throttle?', a: `Most state definitions say a class 3 helps only while you pedal. ${c3().filter((m) => classeModele(m).mixte).length ? `Some popular bikes, such as the ${nomModele(c3().filter((m) => classeModele(m).mixte)[0])}, combine 28 mph pedal help with a throttle limited to 20 mph and are sold with a class setting;` : 'Bikes that combine both are usually sold with a class setting;'} ride them in their class 2 mode where the state’s definition requires it. In that setting the throttle and the motor both stop at 20 mph, so class 3 age and path rules no longer apply to the ride.` },
      { q: 'How fast can I ride a class 3 e-bike?', a: 'The motor stops helping at 28 mph; you can go faster under your own power or downhill, like any cyclist, within the posted speed limit. Some cities and parks set lower limits on paths. The class is about where the motor stops, not a speed you are allowed to keep everywhere.' },
    ],
    body: (h) => { const a = ages(); return `
<h2>Class 3 e-bike laws: minimum ages, state by state</h2>
${h.table(['Minimum age', 'Jurisdictions'], a.map(([n, s]) => [`${n}`, s.join(', ')]), `From each state’s statute, read in December 2026. Virginia (14) and Hawaii (16): younger riders only with an adult supervising. For ${ETATS.filter((e) => cellule(e, 'class3MinAge') === 'no rule found').length} jurisdictions, we found no class 3 age in the text we searched; for ${ETATS.filter((e) => cellule(e, 'class3MinAge') === 'not settled').length} the text we could read does not settle it.`)}
<h2>Why class 3 is treated apart</h2>
<p>Twenty-eight miles an hour is the speed of urban traffic on many streets, and well above what people walking, running and riding ordinary bicycles expect on a shared path. States that adopted the classes chose to let class 3 bikes use the road and the bike lane, where speeds are already high, and to keep them off paths unless a local manager decides the path is wide and quiet enough. Age limits and helmet rules follow the same logic.</p>
<h2>Who a class 3 suits</h2>
<p>Commuters with long distances on roads that have bike lanes gain the most: holding 25 mph instead of 18 cuts a 12-mile trip by about ten minutes. For a teenager, for a household that rides mostly on greenways, or for trail riding, a class 1 or 2, or a bike that can be set to one, avoids the restrictions. ${c3().length ? `${c3().length} of the bikes on this site reach class 3 from their maker’s figures: ${c3().map((m) => h.a(`modele-${m.slug}`, nomModele(m))).join(', ')}.` : ''}</p>
<h2>Equipment the law may ask for</h2>
<p>Besides the helmet, ${nb((e) => e.labelRequired === true)} jurisdictions require the maker’s class label on every e-bike, class 3 included, and some add equipment rules of their own for class 3. Lights and reflectors at night follow each state’s ordinary bicycle rules. The state pages quote the text where we have one.</p>`; },
  },
});
