import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('VA')!;

export default defineGuide({
  id: 'etat-va', group: 'etat', order: 23,
  related: ['e-bike-helmet-age-laws', 'class-3-e-bike', 'e-bike-classes', 'e-bike-law-checker'],
  outil: { kind: 'reponse-etat', etat: 'VA' },
  en: {
    slug: 'e-bike-laws-virginia', nav: 'Virginia', card: 'Class 3 from 14 alone, helmets on every class 3, and no license',
    title: 'E-Bike Laws Virginia 2026: Class 3 Helmet, Paths, License',
    description: 'E-bike laws in Virginia for 2026: no license or plate, a helmet for everyone on a class 3, shared paths open by default, and what a city may restrict.',
    h1: 'Virginia e-bike laws: class 3 helmets, open paths and local limits',
    intro: () => `Virginia e-bike laws ask for no license, title or plate. On a class 3, everyone wears a helmet, and a rider under 14 needs an adult of 18 or older supervising on the spot.`,
    resume: (h) => `Virginia calls it an electric power-assisted bicycle. Va. Code § 46.2-100 allows up to three wheels, asks for pedals and a seat, and caps the motor at an input of no more than ${E().maxWatts} watts. The three classes are there: help to ${E().class1Mph} mph while pedaling, a throttle to ${E().class2Mph} mph, and pedal help to ${E().class3Mph} mph. Section 46.2-904.1 then lifts the motor vehicle duties one by one: driver’s license, registration, certificate of title, financial responsibility and license plate. In exchange, the same section puts a helmet on every class 3 rider and passenger, adult or not, and asks for a speedometer on the bike. A nearby section, § 46.2-908.1, sets the age: nobody under 14 may ride a class 3 unless under the immediate supervision of a person aged 18 or older. It also asks for sealed batteries on every e-bike. Paths are open where bicycles are, shared-use paths included, but a locality or state agency can shut class 3 out, and can shut class 1 or 2 out after public notice and a hearing. The texts were read on ${h.date(E().sources[0].readOn)}, and the whole motor vehicle title was searched on December 13, 2026: we found no state age for class 1 or 2. Counties and cities may require a helmet at 14 or younger.`,
    faqs: () => [
      { q: 'Do you need a license for an e-bike in Virginia?', a: `No. Va. Code § 46.2-904.1(B) exempts electric power-assisted bicycles from the rules on driver’s licenses, registration, title, insurance and plates. That holds for a bike inside the definition: pedals, a seat, no more than three wheels and a motor of no more than ${E().maxWatts} watts. A more powerful or faster machine falls outside it and the exemptions stop.` },
      { q: 'Is a helmet required on an e-bike in Virginia?', a: `On a class 3, yes, for the operator and for any passenger, whatever their age, and it must meet the CPSC or ASTM standard. For class 1 and class 2, § 46.2-904.1 contains no helmet rule. Section 46.2-906.1 lets any county, city or town require one for riders and passengers aged 14 or younger, e-bikes included, so parents should check the local code.` },
      { q: 'How old do you have to be to ride an e-bike in Virginia?', a: `Fourteen to ride a class 3 alone. Under § 46.2-908.1, a child under 14 may ride one only under the immediate supervision of a person who is at least 18. For class 1 and class 2 we searched the whole motor vehicle title and found no state age. A city, a school or a park can still set one on its own property.` },
      { q: 'Can a Virginia city ban e-bikes from a trail?', a: `Yes, within limits. To keep class 1 or class 2 off a bicycle or shared-use path, a locality or state agency must give notice, hold a public hearing and rest the ban on safety or legal compliance. Class 3 can be prohibited on a path without those steps. Natural-surface trails closed to motor vehicles may have their own rules.` },
    ],
    body: (h) => `
<h2>The Virginia rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  [`Definition`, `Pedals, a seat, three wheels at most, motor input of no more than ${E().maxWatts} watts`, `Va. Code § 46.2-100`],
  [`License, registration, title, insurance, plate`, `Not required`, `Va. Code § 46.2-904.1(B)`],
  [`Age, class 3`, `14 to ride alone; younger only under the immediate supervision of a person aged 18 or older`, `Va. Code § 46.2-908.1`],
  [`Age, class 1 and 2`, `No rule found in Title 46.2`, `Va. Code Title 46.2, searched in full`],
  [`Batteries`, `Spill-proof, sealed or gelled`, `Va. Code § 46.2-908.1`],
  [`Helmet`, `Every class 3 operator and passenger`, `Va. Code § 46.2-904.1(G)`],
  [`Paths`, `Open where bicycles ride; local limits possible`, `Va. Code § 46.2-904.1`],
  [`Label`, `Class, top assisted speed and motor wattage`, `Va. Code § 46.2-904.1`],
])}
<h2>Virginia e-bike laws on paths: open first, closed by decision</h2>
<p>Many states close shared paths to class 3 until someone opens them. Virginia does the reverse. An e-bike of any class may go where bicycles go, bike lanes and shared-use paths included, until the locality or the state agency in charge decides otherwise. The procedure depends on the class. For class 1 and 2 the authority has to give notice and hear the public first; for class 3 it can simply prohibit. In practice, the sign at the entrance of the trail tells you whether a decision was made. If there is no sign, the state default applies. The ${h.a('class-3-e-bike', 'class 3 page')} shows how far this differs from the states next door.</p>
<h2>Sidewalks and crosswalks</h2>
<p>Riding on a sidewalk is not banned statewide. Section 46.2-904 lets localities prohibit it on designated sidewalks or crosswalks, and requires them to post signs where they do. Elsewhere you may ride, as long as you yield to people on foot and give an audible signal before you pass them. A bell does the job. On a class 3 the helmet duty follows you onto the sidewalk too.</p>
<h2>Reading the label before you buy</h2>
<p>Since January 1, 2021, makers and distributors have had to fix a permanent label showing the class, the top assisted speed and the motor’s wattage, in Arial type of at least 9 points. That label settles three practical questions in Virginia: whether you owe a helmet, whether a rider under 14 needs an adult, and whether a class 3 ban on your usual path touches you. A bike sold with a throttle and pedal help to 28 mph needs a closer look, because its label may name one class while its settings match another. The ${h.a('e-bike-classes', 'class finder')} sorts it from the speed and the motor. Riders in Charlottesville have one more reason to check: the city has run an ${h.a('e-bike-rebates', 'e-bike voucher')} with its own list of conditions.</p>`,
  },
});
