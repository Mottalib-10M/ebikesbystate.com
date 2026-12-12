import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, nb, usd0 } from '../../lib/blocs';

const M = () => modele('jansno-x70')!;

export default defineGuide({
  id: 'modele-jansno-x70', group: 'modele', order: 38, modele: 'jansno-x70',
  related: ['class-2-e-bike', 'do-you-need-a-license-for-an-e-bike', 'modele-rad-radrunner-plus', 'cheap-electric-bike'],
  outil: { kind: 'regles', modele: 'jansno-x70' },
  en: {
    slug: 'jansno-x70', nav: 'Jansno X70', card: 'Labeled class 2, advertised at 28 and 35 mph: where a moped-style bike stops being an e-bike',
    title: 'Jansno X70 2026: Moped-Style E-Bike Specs and State Rules',
    description: 'Jansno X70 figures from its US page: class 2, 750 W, 88 lb, two batteries, 28 and 35 mph also quoted. The e-moto rules that apply above 20 mph, by state, 2026.',
    h1: 'Jansno X70: a moped-style e-bike and the line it must not cross',
    intro: () => `The Jansno X70 is a moped-style fat-tire bike at ${usd0(M().priceUsd)} on Jansno’s US page, labeled class 2 while the same page quotes 28 and 35 mph. Pick your state and age to see the class 2 rules, and read below what changes above 20 mph.`,
    resume: (h) => `Jansno’s US page for the X70, read on ${h.date(M().readOn)}, lists it at ${usd0(M().priceUsd)}, against a regular price of ${usd0(M().listPriceUsd)}. It has a ${M().motorW} W brushless rear hub motor with 60 Nm of torque, a throttle, 20 by 4 inch tires, a moped-style bench seat and a high-carbon steel frame. It weighs ${M().weightLb} lb and carries up to ${M().payloadLb} lb. The battery is given as 48 V and 34 Ah over two removable packs; the page prints no watt-hour figure, so we do not give one. Range is quoted as ${M().rangeMi} miles. The page contradicts itself on the one figure the law cares about most. It says “Class 2”, which means the motor stops helping at 20 mph, and it also says “Max Speed 28MPH” and “Hit 35 MPH”. A bike that the throttle pushes past 20 mph is not a class 2, and one that is helped past 28 mph is outside every e-bike class. So the legal status of an X70 depends on how it is set when you ride it.`,
    faqs: (h) => [
      { q: 'Is the Jansno X70 a class 2 e-bike?', a: 'Jansno’s page says class 2, and also quotes 28 mph and 35 mph. As a class 2, the throttle and pedal help must stop at 20 mph. If the bike you receive can be set faster, that setting falls outside class 2 and, above 28 mph, outside the e-bike classes altogether. Check the label on the frame and the speed setting.' },
      { q: 'Do I need a license to ride the Jansno X70?', a: `Not as a class 2 in the ${nb((e) => e.licenseRequired === false)} jurisdictions where e-bikes need no license. New Jersey is the exception: a throttle bike is a motorized bicycle, which needs registration, insurance and a license from age 15. Ridden above the e-bike limits, the X70 is a moped or motorcycle in most states, with plates and a license.` },
      { q: 'Can the X70 be impounded in California?', a: 'California’s AB 875, in force since January 1, 2026, lets police impound an out-of-definition electric “e-moto” ridden without a license. A Jansno X70 set to the class 2 limits fits the e-bike definition; set to 28 or 35 mph on the throttle, it would not. The class 2 setting is the one that keeps it a bicycle in law.' },
      { q: 'Does the X70 qualify for an e-bike rebate?', a: `Its ${M().motorW} W rating sits at the 750 W cap of programs like Colorado’s point-of-sale credit (${usd0(aide('co-tax-credit').amountStandard)} in 2026), and New Orleans takes class 1 and 2. Both pay only through participating shops, so check that one sells the X70 before you count on the money.` },
    ],
    body: (h) => `
<h2>Jansno X70 and the new e-moto laws</h2>
<p>Moped-style e-bikes have drawn a wave of state laws aimed at machines that look like e-bikes and go faster. Each one turns on the same test: can the vehicle exceed 20 mph on its motor alone, or be set to? For the X70, whose page quotes both “Class 2” and higher speeds, those laws are the ones to read.</p>
${h.table(['State', 'What the law does'], [['California', 'AB 875 (2026): police may impound an e-moto ridden without a license. SB 1167 (2026): nothing over 20 mph on the motor alone, or modifiable to it, may be sold as an e-bike'], ['Colorado', 'HB25-1197: modified or easily reconfigurable vehicles are not e-bikes'], ['Connecticut', 'Public Act 25-159: throttle vehicles able to exceed 20 mph on the motor alone, or modifiable past the definition, are not e-bikes; sellers must say so in writing'], ['Washington', 'ESSB 6110 (2026): vehicles that exceed 20 mph on the motor alone, or can be switched past the limits, are not e-bikes'], ['Delaware', 'Truth in E-Bike Marketing Act (2026): no advertising of mopeds as e-bikes; mopeds barred from paths and bike lanes'], ['Hawaii', 'Devices over 750 W or 28 mph banned from roads, bike lanes, paths and sidewalks']], 'From the 2025 and 2026 laws recorded in our state data.', ['l', 'l'])}
<p>Set to its class 2 limits, the X70 is a bicycle in ${nb((e) => e.threeClass === true)} jurisdictions that use the three classes. Ridden faster, it is not, and the state decides whether it then counts as a moped or a motorcycle.</p>
<h2>Weight and load</h2>
<p>At ${M().weightLb} lb the X70 is the heaviest two-wheeler on this site, short of the 100 lb line in Pennsylvania’s definition but not by much. Jansno gives a load limit of ${M().payloadLb} lb and a rider height of 5 ft 5 in to 6 ft 3 in. If you carry anyone on the bench, the ${h.a('e-bike-helmet-age-laws', 'helmet and age rules')} of some states cover passengers too.</p>
<h2>The battery the page does not total</h2>
<p>Jansno lists the battery as 48 V and 34 Ah across two packs. Volts times amp-hours gives watt-hours, but the page prints no total and does not say whether the 34 Ah is per pack or for both, so the figures table leaves the capacity out and we give no cost per charge. The two range figures, ${M().rangeMi} miles, show how much the throttle costs in distance. The ${h.a('e-bike-battery', 'battery guide')} explains how to read these claims.</p>
<h2>Price</h2>
<p>At ${usd0(M().priceUsd)} the X70 is the cheapest bike on this site, against a regular price of ${usd0(M().listPriceUsd)}. The ${h.a('cheap-electric-bike', 'guide to cheaper e-bikes')} compares it with the other low-priced bikes we list.</p>`,
  },
});
