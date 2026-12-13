import { defineGuide } from '../../lib/guide-types';
import { MODELES, nomModele, classeModele } from '../../lib/engine/modeles';
import { nb, usd0, premier } from '../../lib/blocs';

const etroits = () => MODELES.filter((m) => m.frame && /step|low/i.test(m.frame));

export default defineGuide({
  id: 'electric-bike-for-adults', group: 'velos', order: 3,
  related: ['e-bike-models-compared', 'e-bike-helmet-age-laws', 'e-bike-vs-car-cost', 'e-bike-classes'],
  outil: { kind: 'grille', categorie: 'commuter' },
  en: {
    slug: 'electric-bike-for-adults', nav: 'E-bikes for adults', card: 'Frame, battery, weight and the rules that apply to adult riders',
    title: 'Electric Bike for Adults 2026: How to Choose, US Rules',
    description: 'Electric bike for adults in 2026: frame, battery and weight to look at, the helmet and class 3 rules that apply to adults by state, and popular models compared.',
    h1: 'Electric bike for adults: choosing one, and the rules that still apply',
    intro: () => `An electric bike for adults is chosen on three figures: battery watt-hours, weight and frame. Filter the bikes below by budget, brand and range.`,
    resume: (h) => `For an adult rider most age rules fall away, but not all of them. In ${nb((e) => !!e.helmetClass3All)} jurisdictions a helmet is required on a class 3 at any age, and a class 3 stays off shared paths by default in ${nb((e) => e.class3OnPaths === 'no-unless-allowed')}. A few states also ask more of every rider: New Jersey requires registration and a license for every e-bike since January 2026, and Hawaii requires registration. The choice of bike then comes down to use. A step-through frame, which ${etroits().length} of the ${MODELES.length} bikes here offer, makes stopping and mounting easier with bags or a child seat. The battery decides how far you can go between charges: ${premier(undefined, (m) => m.batteryWh, false) ? `the largest here is ${premier(undefined, (m) => m.batteryWh, false)!.batteryWh} Wh on the ${nomModele(premier(undefined, (m) => m.batteryWh, false)!)}` : ''}. The weight decides whether you can carry it: ${premier(undefined, (m) => m.weightLb) ? `the lightest here is the ${nomModele(premier(undefined, (m) => m.weightLb)!)} at ${premier(undefined, (m) => m.weightLb)!.weightLb} lb` : ''}. Figures read on each maker’s page on ${h.date(h.P.retrieved_at)}.`,
    faqs: () => [
      { q: 'What size e-bike battery does an adult commuter need?', a: 'Work from your round trip and your terrain. Compare batteries in watt-hours, not range claims, which makers set at low assist on flat ground. A pack that covers your round trip twice over leaves room for cold days, headwinds and higher assist, and lets you charge every other day.' },
      { q: 'Is there a weight limit for adult riders?', a: 'Each maker sets one, often given as a total weight that may or may not include the bike. Cargo bikes and trikes carry the most. When the page is unclear about what the limit includes, ask the maker in writing before buying if you are near it.' },
      { q: 'Do adults need a license to ride an e-bike?', a: `Not in most states, for a bike that stays inside its class. ${nb((e) => e.licenseRequired === true) ? `In the texts we read, ${nb((e) => e.licenseRequired === true)} jurisdictions ask for one, New Jersey among them since its 2026 law.` : ''} A bike above the class limits is a moped or motor vehicle, with a license for any rider.` },
      { q: 'Is a class 3 e-bike a good choice for an adult?', a: 'For long commutes on roads with bike lanes, it saves time: help to 28 mph instead of 20. The trade-off is where you may ride: many states keep class 3 off shared paths and require a helmet at any age. If your route uses greenways, a class 1 or 2, or a bike with a class setting, avoids the restriction.' },
    ],
    body: (h) => `
<h2>Choosing an electric bike for adults by use</h2>
${h.table(['If you mainly…', 'Look at', 'Bikes on this site'], [
  ['Commute on roads with bike lanes', 'Class 3 or a class 3 setting, a large battery', MODELES.filter((m) => classeModele(m).mixte || m.category.includes('commuter')).map((m) => h.a(`modele-${m.slug}`, nomModele(m))).join(', ')],
  ['Carry children or shopping', 'Cargo frame, the maker’s total weight limit', MODELES.filter((m) => m.category.includes('cargo')).map((m) => h.a(`modele-${m.slug}`, nomModele(m))).join(', ')],
  ['Ride trails', 'Class 1, mid-drive motor', MODELES.filter((m) => m.category.includes('mountain')).map((m) => h.a(`modele-${m.slug}`, nomModele(m))).join(', ')],
  ['Store it in a small space or on a train', 'Folding frame, low weight', MODELES.filter((m) => m.category.includes('folding')).map((m) => h.a(`modele-${m.slug}`, nomModele(m))).join(', ')],
  ['Ride sand, snow or gravel', 'Fat tires, the weight that comes with them', MODELES.filter((m) => m.category.includes('fat-tire')).map((m) => h.a(`modele-${m.slug}`, nomModele(m))).join(', ')],
])}
<h2>Frame and fit</h2>
<p>Step-through frames are not only for riders who cannot swing a leg over: with a rear rack loaded or a child seat on, every rider benefits from a low frame. Makers give frame sizes or a rider height range on their pages; check it against your height, and test the stand-over height in a shop if you can.</p>
<h2>The rules adults forget</h2>
<p>Adults often assume e-bike rules are about teenagers. Three still apply to grown riders: the class 3 helmet rule where it exists, the path rule for class 3, and the line between an e-bike and a moped. That last one matters with powerful bikes bought online: above ${h.P.federal.watts} W of continuous power or with help beyond 28 mph, the bike leaves the e-bike classes and needs what a moped or motorcycle needs. The ${h.a('home', 'state checker')} applies your state’s rule to your age and class.</p>
<h2>Price against use</h2>
<p>Among the bikes here, prices run from ${usd0(premier(undefined, (m) => m.priceUsd)!.priceUsd)} to ${usd0(premier(undefined, (m) => m.priceUsd, false)!.priceUsd)}. A daily commute repays a bike faster than leisure riding: the ${h.a('e-bike-vs-car-cost', 'commute calculator')} prices the miles you would otherwise drive, and the ${h.a('e-bike-rebates', 'rebates page')} shows where a state or city pays part of the price.</p>
<p>A short test ride settles most doubts about fit, more than any size chart.</p>`,
  },
});
