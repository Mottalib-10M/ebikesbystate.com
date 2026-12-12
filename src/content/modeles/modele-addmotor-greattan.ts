import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, nb, usd0 } from '../../lib/blocs';

const M = () => modele('addmotor-greattan')!;

export default defineGuide({
  id: 'modele-addmotor-greattan', group: 'modele', order: 40, modele: 'addmotor-greattan',
  related: ['class-2-e-bike', 'e-bike-classes', 'e-bike-helmet-age-laws', 'e-bike-models-compared'],
  outil: { kind: 'regles', modele: 'addmotor-greattan' },
  en: {
    slug: 'addmotor-greattan', nav: 'Addmotor Greattan', card: 'An electric trike: which state definitions take three wheels, and which stop at 100 lb',
    title: 'Addmotor Greattan 2026: Electric Trike Specs and State Rules',
    description: 'Addmotor Greattan figures: 750 W, 20 mph, throttle, 119 lb, three wheels. Which state e-bike definitions cover a trike in 2026, and which set a 100 lb limit.',
    h1: 'Addmotor Greattan: an electric trike and the state definitions',
    intro: () => `The Addmotor Greattan is a step-through electric trike at ${usd0(M().priceUsd)} on Addmotor’s US site. Pick your state and age to see the rules, and read below which states count a three-wheeler as an e-bike.`,
    resume: (h) => `Addmotor’s US page for the Greattan, read on ${h.date(M().readOn)}, describes a step-through electric trike with a ${M().motorW} W, 48 V brushless rear hub motor peaking at ${M().motorPeakW} W and 90 Nm, a throttle, and a “Max Default Speed” of ${M().topAssistMph} mph. The wheels are 24 by 4 inches in front and 20 by 4 inches at the back. The ${usd0(M().priceUsd)} price is shown on the dual-battery listing. Range is given as ${M().rangeMi} miles. The trike weighs ${M().weightLb} lb with one battery, and Addmotor gives a load capacity of 350 lb for the rider plus 100 lb in the rear basket. The page prints no class. Its battery line, “2*48V 20Ah (960Wh)”, does not add up, since 48 V times 20 Ah is already 960 Wh for one pack, so we leave the capacity blank. By its figures, a throttle and help to ${M().topAssistMph} mph, it reads as a class 2. The open question for a trike is a different one: whether a state’s e-bike definition covers three wheels at all.`,
    faqs: (h) => [
      { q: 'Is the Addmotor Greattan legally an e-bike?', a: `In most states that use the three classes, a ${M().motorW} W trike with a throttle and help to ${M().topAssistMph} mph fits class 2. Some definitions name the wheel count: Colorado, Delaware, Tennessee and West Virginia say two or three wheels, Virginia no more than three. Montana requires two wheels in line, so a trike falls outside its definition.` },
      { q: 'Can I ride the Greattan in Pennsylvania?', a: 'Pennsylvania’s pedalcycle with electric assist may have two or three wheels, but must weigh 100 lb or less. Addmotor gives 119 lb with one battery, so the Greattan does not fit that definition as written, and the state page explains what that leaves. DC’s transport department uses the same 100 lb figure in its guide.' },
      { q: 'What is the Greattan’s battery capacity?', a: 'The page writes “2*48V 20Ah (960Wh)”. A 48 V, 20 Ah pack holds 960 Wh by itself, so two would hold twice that; the line cannot be right as printed. We leave the capacity out of our figures and give no cost per charge. Ask Addmotor which reading is correct before comparing it with other bikes.' },
      { q: 'Does the Greattan qualify for e-bike rebates?', a: `Its ${M().motorW} W rating meets the 750 W cap of programs like Colorado’s point-of-sale credit (${usd0(aide('co-tax-credit').amountStandard)} in 2026), and at ${usd0(M().priceUsd)} it is under the ${usd0(aide('co-ceo-rebate').priceCap)} cap of Colorado’s income-qualified rebate. Whether a program counts a trike as an e-bike is its own rule; check before buying.` },
    ],
    body: (h) => `
<h2>Addmotor Greattan: when three wheels still make a bicycle</h2>
<p>Many state definitions in our data speak only of the motor, the pedals and the speed. Others write the wheel count in. For a trike, those words decide whether the three-class rules apply at all.</p>
${h.table(['State', 'Wheel or weight rule in the e-bike definition', 'Greattan'], [['Arizona', 'Covers bicycles and tricycles', 'Fits'], ['Florida', 'Bicycle or tricycle with a seat', 'Fits'], ['Colorado, Delaware, West Virginia', 'Two or three wheels', 'Fits'], ['Tennessee', 'Two or three wheels, one of 20 inches or more', 'Fits (24-inch front)'], ['Virginia', 'No more than three wheels', 'Fits'], ['Nebraska', 'Two to four wheels', 'Fits'], ['District of Columbia', 'Two or three wheels of at least 16 inches; DDOT guide: 100 lb or less', 'Wheels fit; weight over the guide'], ['Pennsylvania', 'Two or three wheels; 100 lb or less', 'Over the weight limit'], ['Montana', 'Two wheels in line', 'Outside the definition']], 'From the definitions recorded in our state data.', ['l', 'l', 'l'])}
<h2>Class 2 by its figures</h2>
<p>With a throttle and help that stops at ${M().topAssistMph} mph, the Greattan reads as class 2. The word “default” in Addmotor’s speed figure may point to a setting; Colorado, Washington and Connecticut now exclude vehicles that can be easily reconfigured past the e-bike limits, so keep it at ${M().topAssistMph} mph. As a class 2 it avoids the class 3 minimum ages of ${nb((e) => e.class3MinAge !== null)} jurisdictions. Maine sets 16 as the age for class 2 too, and New Jersey treats any throttle bike as a motorized bicycle that needs registration and a license.</p>
<h2>Load, size and paths</h2>
<p>The Greattan is built to carry: a front basket, a rear storage box, a saddle with a backrest and a stated capacity of 350 lb for the rider plus 100 lb in the basket. At ${M().weightLb} lb it is the heaviest vehicle on this site. Path rules for class 2 apply as they do to two-wheelers; where a local authority restricts paths, a wide trike is no exception. The ${h.a('e-bike-classes', 'guide to the classes')} covers path access state by state.</p>
<h2>Range and the battery figure</h2>
<p>Addmotor quotes up to ${M().rangeMaxMi} miles with two batteries, but with the capacity line inconsistent there is no reliable way to turn that into watt-hours per mile or a cost per charge. The ${h.a('e-bike-battery', 'battery guide')} shows how to work it out once you know the real capacity.</p>`,
  },
});
