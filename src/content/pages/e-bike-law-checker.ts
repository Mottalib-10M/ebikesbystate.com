import { defineGuide } from '../../lib/guide-types';
import { ETATS, enVigueur, verdict } from '../../lib/engine/regles';
import { nb, noms } from '../../lib/blocs';

const barre = (k: 1 | 2 | 3, age: number) => ETATS.filter((e) => verdict(e, k, age).ton === 'defavorable');
const flous = () => ETATS.filter((e) => e.minAgeAny === null || e.class3MinAge === null || (e.helmetUnderAge === null && !e.helmetTous));

export default defineGuide({
  id: 'e-bike-law-checker', group: 'outils', order: 1,
  related: ['e-bike-rebates', 'e-bike-classes', 'e-bike-helmet-age-laws', 'do-you-need-a-license-for-an-e-bike'],
  outil: { kind: 'regles' },
  en: {
    slug: 'e-bike-law-checker', nav: 'Law checker', card: 'Your state, your age, your bike: what you may ride and where',
    title: 'E-Bike Law Checker 2026: Your State, Age and Bike’s Class',
    description: 'E-bike law checker for 2026: choose a state, the rider’s age and the bike’s class, and read the age, helmet, path, sidewalk and license rules with the statute.',
    h1: 'E-bike law checker: your state, your age, your bike',
    intro: () => 'This e-bike law checker needs three answers: where you ride, how old the rider is, and the class printed on the frame. The answer comes from your state’s own law; where the law does not say, we tell you.',
    resume: (h) => `The checker applies the e-bike statute of one state to one rider. It reads the class on the label (class 1 and 2 stop helping at 20 mph, class 3 at 28 mph), then compares the rider’s age with the minimum age and the helmet age written in that state’s code, and lists where the class may ride. Under the rules in force ${enVigueur('2027-01-01') ? 'since January 1, 2027' : `on ${h.date(h.P.retrieved_at)}`}, a 14-year-old is barred from a class 3 in ${barre(3, 14).length} of the ${ETATS.length} jurisdictions, and from a class 1 in ${barre(1, 14).length}: ${noms(barre(1, 14).map((e) => e.code))}. The tool never turns silence into a yes. For ${flous().length} jurisdictions at least one age or helmet point could not be found in the official text, and the answer then reads “no rule found” or “check local rules” instead of a guess. Cities, counties, parks and trail managers can be stricter than the state, above all on sidewalks and natural-surface trails.`,
    faqs: () => [
      { q: 'What if my bike has no class label?', a: 'Use the class finder first: it asks whether the bike has a throttle, the speed at which the motor stops helping and the motor’s rated watts. A bike that helps past 28 mph, or whose throttle pushes past 20 mph, fits no class and is usually treated as a moped or motorcycle.' },
      { q: 'Why does the answer sometimes say “no rule found”?', a: 'Because we found none in the state law we searched, which the result names. A missing age is not a permission: a city ordinance, a school district or a park may set one. The checker shows the source it read, so you can open it and look for a newer amendment.' },
      { q: 'My bike switches between class 2 and class 3: which do I choose?', a: 'The setting you ride in. A bike with a throttle and a 28 mph pedal mode follows class 3 rules, age and helmet included, when that mode is on. Set back to 20 mph it follows class 2 rules. Check both, then decide which setting suits the rider and the path.' },
      { q: 'Does the checker cover city rules?', a: `No. It covers state statutes. Sidewalks are the point most often left to cities, and ${nb((e) => e.class3OnPaths === 'local')} of the jurisdictions read here leave class 3 on paths to the local authority. Look for the ordinance of the city where you ride, and the sign at the path entrance.` },
    ],
    body: (h) => `
<h2>E-bike law checker results: where age changes the answer</h2>
<p>At 14, a class 1 is refused in ${noms(barre(1, 14).map((e) => e.code))}. At 15 the class 3 is still refused in ${barre(3, 15).length} jurisdictions; at 16, in ${barre(3, 16).length}. That is why the same bike can be fine for one child in a family and not for the other, and why a bike that can be limited to 20 mph is easier to share.</p>
<h2>What each line of the result means</h2>
${h.table(['Line', 'What it is based on'], [['Helmet', 'The helmet age and the class 3 helmet rule of the e-bike or bicycle statute'], ['Where you can ride', 'The path and bike lane sections; trail managers can close a trail to any class'], ['Sidewalks', 'The state text when it speaks, otherwise your city'], ['Driver’s license, registration, insurance', 'Whether the code treats the bike as a bicycle or as a motor vehicle'], ['Minimum age', 'For the class chosen, and for any e-bike']], undefined, ['l', 'l'])}
<h2>After the answer</h2>
<p>If the answer is no, the result names the class the rider may use instead. If it is yes, look at the ${h.a('e-bike-rebates', 'rebate page')} before paying: several programs refuse class 3 bikes or want a voucher before the purchase. The ${h.a('method', 'method page')} explains how each statute was read and what we leave out.</p>`,
  },
});
