import { defineGuide } from '../../lib/guide-types';
import { parCategorie, nomModele } from '../../lib/engine/modeles';
import { usd0, nb } from '../../lib/blocs';
import { ETATS } from '../../lib/engine/regles';

const L = () => parCategorie('mountain');

export default defineGuide({
  id: 'electric-mountain-bike', group: 'velos', order: 7,
  related: ['class-2-e-bike', 'e-bike-classes', 'e-bike-models-compared', 'fat-tire-electric-bike'],
  outil: { kind: 'grille', categorie: 'mountain' },
  en: {
    slug: 'electric-mountain-bike', nav: 'Mountain e-bikes', card: 'Class 1 on trails: where an eMTB may ride in your state',
    title: 'Electric Mountain Bike 2026: Trail Rules by State, Class 1',
    description: 'Electric mountain bike rules for 2026: why trails usually mean class 1, what each state says about paths and trails, and an eMTB compared on maker figures.',
    h1: 'Electric mountain bikes: class 1, trails and what your state allows',
    intro: () => `An electric mountain bike is almost always a class 1: pedal help only, cut at 20 mph, no throttle, the class trail managers accept most. Compare the bikes here, then check where a class 1 may ride in your state.`,
    resume: (h) => `Mountain e-bikes are built for dirt: a mid-drive motor, full suspension, wide knobby tires and a battery sized for a long climb. ${L()[0] ? `The ${nomModele(L()[0])} on this site lists at ${usd0(L()[0].priceUsd)} on its maker’s page, with an ${L()[0].batteryWh} Wh battery and a weight of ${L()[0].weightLb} lb.` : ''} The law around them is mostly about trails. State vehicle codes govern roads and, in many states, paved paths; natural-surface trails belong to their managers, and those managers decide by class. Washington’s statute says it outright: non-motorized natural-surface trails are closed to e-bikes unless the managing agency opens them. Class 1, with no throttle, is the class closest to an ordinary mountain bike. In ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions class 3 is kept off shared paths by default, which on a mountain bike is one more reason to stay in class 1. State rules read on ${h.date(h.P.retrieved_at)}.`,
    faqs: () => [
      { q: 'Are electric mountain bikes allowed on mountain bike trails?', a: 'Where the trail manager allows them. State e-bike laws usually leave natural-surface trails to the agency or owner that runs them, and some trail systems that accept e-bikes accept class 1 only. Washington’s law closes non-motorized natural-surface trails to e-bikes unless the managing agency opens them. Look at the trail map or the sign at the trailhead.' },
      { q: 'Why are eMTBs class 1?', a: 'Because class 1 is the class closest to an ordinary bike on a trail: the motor helps only while you pedal and stops at 20 mph, so the bike behaves on a trail much like a regular mountain bike ridden hard. A throttle or 28 mph help would keep it off some trails.' },
      { q: 'Do I need a license for an electric mountain bike?', a: `Not for a class 1 in the states that use the classes; ${nb((e) => e.licenseRequired === false)} jurisdictions say no license in their own text. A mountain e-bike sold with an unlocked mode above the class limits is no longer an e-bike for road use.` },
      { q: 'How far can an electric mountain bike go on one charge?', a: 'Some eMTB makers, Specialized among them, give range in hours rather than miles, because climbing uses far more energy than flat riding. Compare batteries in watt-hours and plan with the maker’s own assist-level guidance; the battery page explains how to read a capacity.' },
    ],
    body: (h) => `
<h2>Trail rules for electric mountain bikes, state by state</h2>
${h.table(['State', 'Class 1 and 2 on paths', 'Class 3 on paths'], ETATS.filter((e) => e.bikePaths).map((e) => [e.name, e.bikePaths!.length > 140 ? `${e.bikePaths!.slice(0, e.bikePaths!.lastIndexOf(' ', 140))}…` : e.bikePaths!, e.class3OnPaths === 'no-unless-allowed' ? 'Not unless allowed' : e.class3OnPaths === 'yes' ? 'Allowed' : e.class3OnPaths === 'local' ? 'Local choice' : 'not settled']), 'Path rules as written in each state’s text, shortened; the full text is on the state pages and in the checker’s sources.')}
<h2>The mountain e-bike on this site</h2>
<p>${L()[0] ? `The ${h.a(`modele-${L()[0].slug}`, nomModele(L()[0]))} is the mountain bike we could document with a free-license photo and its maker’s figures. ${L()[0].photo.note ?? ''} Its maker gives its range in hours rather than miles.` : ''}</p>
<h2>Why the class matters more off-road</h2>
<p>On the road, the difference between classes is a speed. On a trail, it is access. A class 2 throttle and a class 3 speed both make a bike look more like a motor vehicle to a land manager, and both can close trails that a class 1 may ride. The ${h.a('e-bike-classes', 'classes page')} has the full comparison.</p>`,
  },
});
