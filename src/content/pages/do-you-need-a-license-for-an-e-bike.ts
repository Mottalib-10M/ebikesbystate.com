import { defineGuide } from '../../lib/guide-types';
import { ETATS } from '../../lib/engine/regles';
import { nb, noms } from '../../lib/blocs';

const codes = (f: (e: (typeof ETATS)[number]) => boolean) => ETATS.filter(f).map((e) => e.code);

export default defineGuide({
  id: 'do-you-need-a-license-for-an-e-bike', group: 'lois', order: 4,
  related: ['e-bike-classes', 'e-bike-helmet-age-laws', 'home', 'class-3-e-bike'],
  outil: { kind: 'vers-loi' },
  en: {
    slug: 'do-you-need-a-license-for-an-e-bike', nav: 'License and registration', card: 'License, plate, insurance: what your state asks',
    title: 'E-Bike License 2026: Do You Need One? Rules by State',
    description: 'E-bike license, registration and insurance rules by state for 2026: when a compliant e-bike needs none, the states that ask, and when it becomes a moped.',
    h1: 'Do you need a license for an e-bike? State by state in 2026',
    intro: () => `In most states (${nb((e) => e.licenseRequired === false)} of the ${ETATS.length} we read) no license is needed for an e-bike that stays in its class; a few, like New Jersey since 2026, now require one. Pick your state to read its line.`,
    resume: (h) => { const p = codes((e) => e.licenseRequired === true); const r = codes((e) => e.registrationRequired === true); const i = codes((e) => e.insuranceRequired === true); const u = codes((e) => e.licenseRequired === null); return `An e-bike that stays inside its class is a bicycle for licensing purposes in most of the country: ${nb((e) => e.licenseRequired === false)} of the ${ETATS.length} jurisdictions read for this site ask for no driver’s license. Most say so in their e-bike law; the others treat the bike as a bicycle and not as a motor vehicle, and a license goes with a motor vehicle. ${p.length ? `${noms(p)} still ${p.length === 1 ? 'asks' : 'ask'} for one.` : 'None of them asks for one.'} ${r.length ? `Registration is required in ${noms(r)}.` : 'None requires registration.'} ${i.length ? `Insurance is required in ${noms(i)}.` : 'None requires insurance.'} ${u.length ? `The official text we read does not settle the license question in ${noms(u)}.` : ''} The answer changes as soon as the bike leaves its class: a motor above the ceiling, ${h.P.federal.watts} W in most states, or help beyond 28 mph turns it into a moped or motor vehicle, with a title, plate, insurance and a license.`; },
    faqs: (h) => [
      { q: 'Do I need a driver’s license to ride a class 3 e-bike?', a: `Not in the states that use the classes and say so, which is most of them; a class 3 is treated like the other classes for licensing, even though it often has an age limit. ${codes((e) => e.licenseRequired === true).length ? `${noms(codes((e) => e.licenseRequired === true))} ${codes((e) => e.licenseRequired === true).length === 1 ? 'is the exception' : 'are the exceptions'} in the texts we read.` : ''}` },
      { q: 'When does an e-bike need a plate?', a: `When it is not an e-bike anymore under state law: above ${h.P.federal.watts} W in most states, with a throttle that pushes past 20 mph, or pedal help beyond 28 mph. It is then a moped, motor-driven cycle or motorcycle, depending on the state, and needs a title and plate like one.` },
      { q: 'Does my homeowner’s or renter’s insurance cover my e-bike?', a: 'That depends on your policy, not on the law, and many policies exclude motorized vehicles. No state on this site requires insurance for a compliant e-bike, but theft and liability are real risks. Ask your insurer in writing how the policy treats an e-bike.' },
      { q: 'Can I get a ticket on an e-bike?', a: 'Yes. In every state, a person riding an e-bike has the rights and duties of a bicycle rider: running a red light, riding against traffic or riding where e-bikes are banned can bring a ticket. Riding under the class 3 age or without a required helmet can too.' },
    ],
    body: (h) => `
<h2>License, registration and insurance in every jurisdiction</h2>
${h.table(['State', 'License', 'Registration', 'Insurance'], ETATS.map((e) => [e.name, e.licenseRequired === null ? 'not settled' : e.licenseRequired ? 'Required' : 'No', e.registrationRequired === null ? 'not settled' : e.registrationRequired ? 'Required' : 'No', e.insuranceRequired === null ? 'not settled' : e.insuranceRequired ? 'Required' : 'No']), 'For a bike that stays inside its class, from each state’s official text. “Not settled”: the text we read does not decide.')}
<h2>Why most states ask for nothing</h2>
<p>When states adopted the three classes, the point was to put e-bikes on the bicycle side of the vehicle code: same rights, same duties, no license, no plate. The bike carries a label with its class instead, and the rider is held to the same traffic rules as a cyclist. That bargain holds only as long as the bike stays inside its limits.</p>
<h2>The line between an e-bike and a moped</h2>
<p>Every state draws it with the same three figures: motor power, top assisted speed and throttle speed. A bike over the line is classed by the state’s moped or motorcycle rules, which vary a lot: some states ask only for a moped plate and a regular license, others for a motorcycle endorsement. If a seller calls a 1,500 W bike an e-bike, the law will not.</p>
<h2>What we could not settle</h2>
<p>Where a state’s official text neither exempts e-bikes nor keeps them out of its definition of a motor vehicle, the table says “not settled” instead of assuming. The ${h.a('method', 'method')} explains how each state was read.</p>`,
  },
});
