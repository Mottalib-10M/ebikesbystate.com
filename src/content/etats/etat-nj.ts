import { defineGuide } from '../../lib/guide-types';
import { etat } from '../../lib/engine/regles';

const E = () => etat('NJ')!;

export default defineGuide({
  id: 'etat-nj', group: 'etat', order: 20,
  related: ['do-you-need-a-license-for-an-e-bike', 'e-bike-classes', 'e-bike-helmet-age-laws', 'home'],
  outil: { kind: 'reponse-etat', etat: 'NJ' },
  en: {
    slug: 'e-bike-laws-new-jersey', nav: 'New Jersey', card: 'Registration and a license for every e-bike since 2026, age 15',
    title: 'E-Bike Laws New Jersey 2026: Registration, License, Age 15',
    description: 'E-bike laws in New Jersey for 2026: every e-bike registered with the MVC, a license and a minimum age of 15 under P.L.2025 c.285, and its own e-bike categories.',
    h1: 'New Jersey e-bike laws: registration, a license and the age of 15',
    intro: () => `New Jersey e-bike laws changed on January 19, 2026: every e-bike is registered and every rider needs a license and must be ${E().minAgeAny}. See below who may still ride.`,
    resume: (h) => `New Jersey does not use the three-class system. Under N.J.S.A. 39:1-1, a low-speed electric bicycle is a pedal-assist bike whose help stops at ${E().class1Mph} mph. Throttle bikes and pedal-assist bikes running from 21 to 28 mph are motorized bicycles, under the moped rules, and a bike over 750 watts that can pass 28 mph is an electric motorized bicycle, treated as a motorcycle. P.L.2025, c.285, approved on January 19, 2026 and effective at once, changed the rest. Every e-bike, low-speed ones included, must be registered with the Motor Vehicle Commission, and the rider must be at least ${E().minAgeAny} and hold an e-bike or moped license, open from 15, or a driver’s license, which the MVC requires from 17. The MVC allowed a grace period until July 2026. Insurance applies to motorized bicycles only. Sidewalk riding is prohibited, and the MVC requires a helmet on motorized e-bikes at any age. Read on ${h.date(E().sources[0].readOn)}.`,
    faqs: () => [
      { q: 'Do you need to register an e-bike in New Jersey?', a: 'Yes, since P.L.2025, c.285 was approved on January 19, 2026. Every e-bike, including a low-speed pedal-assist bike, must be registered with the Motor Vehicle Commission. The MVC gave owners a six-month grace period, until July 2026, and waived its fees for one year, so every bike on the road now needs its registration.' },
      { q: 'How old do you have to be to ride an e-bike in New Jersey?', a: `${E().minAgeAny}, with a license. The 2026 law requires every rider to be at least ${E().minAgeAny} and to hold either an e-bike or moped license, available from 15, or a driver’s license, which the MVC requires from 17. One exception: a shared low-speed e-bike rented under a municipal contract needs no license if the operator sets a minimum age of 16.` },
      { q: 'Do you need insurance for an e-bike in New Jersey?', a: 'It depends on the category. A low-speed electric bicycle, pedal assist only and cutting out at 20 mph, needs no insurance. A motorized bicycle, the category for throttle bikes and pedal-assist bikes that run from 21 to 28 mph, does need insurance, as the Motor Vehicle Commission’s 2026 e-bike manual explains.' },
      { q: 'Do you need a helmet on an e-bike in New Jersey?', a: 'On a motorized e-bike or a moped, yes, at any age, according to the MVC’s 2026 e-bike and moped manual. For a low-speed electric bicycle, the official text we read does not settle a helmet rule, so we cannot give an age. The MVC manual is the place to check for updates.' },
    ],
    body: (h) => `
<h2>The New Jersey rules in one table</h2>
${h.table(['Point', 'Rule', 'Where it is written'], [
  ['Categories', `Low-speed e-bike: pedal assist to ${E().class1Mph} mph. Motorized bicycle: throttle, or assist from 21 to 28 mph. Over 750 W and above 28 mph: motorcycle`, 'N.J.S.A. 39:1-1'],
  ['Registration', 'Every e-bike, with the MVC', 'P.L.2025, c.285'],
  ['License', 'E-bike or moped license from 15, or a driver’s license', 'P.L.2025, c.285; NJ MVC'],
  ['Minimum age', `${E().minAgeAny}`, 'P.L.2025, c.285'],
  ['Insurance', 'Motorized bicycles only', 'NJ MVC e-bike manual 2026'],
  ['Helmet', 'Motorized e-bikes, every age; low-speed e-bikes not settled by the text read', 'NJ MVC e-bike manual 2026'],
  ['Paths', 'Low-speed e-bikes allowed unless banned locally; natural-tread trails closed unless allowed', 'C.39:4-14.16 d-e'],
  ['Sidewalks', 'No riding; low-speed e-bikes may park without blocking pedestrians', 'NJ MVC manual; C.39:4-14.16 a'],
])}
<h2>New Jersey e-bike laws after P.L.2025, c.285</h2>
<p>The law that came out of bill S4834 treats e-bikes much like small motor vehicles. It took effect on the day it was approved, January 19, 2026, and its demands land on owners and riders alike: a registration for every e-bike, a license for every rider and an age floor of ${E().minAgeAny}. The MVC set a six-month grace period that ran until July 2026 and waived its own fees for a year. The same law banned online sales of electric motorized bicycles for one year. If you already own an e-bike in New Jersey, the grace period is over and the bike needs its registration.</p>
<h2>Three categories instead of three classes</h2>
<p>Shoppers will see “class 1, 2 and 3” on boxes, but New Jersey sorts bikes its own way. Only a pedal-assist bike that cuts out at ${E().class1Mph} mph is a low-speed electric bicycle. Add a throttle, or let the assist run between 21 and 28 mph, and the bike becomes a motorized bicycle under the moped rules, with insurance. Past 750 watts and 28 mph it is an electric motorized bicycle, which is a motorcycle. The label required on low-speed e-bikes since January 1, 2019, showing class, top assisted speed and wattage, helps place a bike. The ${h.a('e-bike-classes', 'classes page')} sets out the usual three classes for comparison.</p>
<h2>Where you can ride</h2>
<p>Low-speed e-bikes may use bicycle paths unless a local government or state agency prohibits them, and stay off unsurfaced natural-tread trails unless allowed. Riding on sidewalks is prohibited, though parking a low-speed e-bike there is fine if pedestrians can pass. The MVC manual also lists roads closed to e-bikes: the Garden State Parkway, the Turnpike, the Atlantic City Expressway, divided four-lane highways and any road posted above 50 mph. The ${h.a('do-you-need-a-license-for-an-e-bike', 'license page')} compares New Jersey with states that ask for nothing.</p>`,
  },
});
