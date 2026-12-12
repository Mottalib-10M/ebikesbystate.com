import { defineGuide } from '../../lib/guide-types';
import { trajet } from '../../lib/engine/couts';
import { whMileMedian } from '../../lib/engine/modeles';
import { P } from '../../lib/engine/params';
import { usd0 } from '../../lib/blocs';

const EX = P.exemple.valeurs;
const wm = () => whMileMedian() || EX.whMile;
const cas = (miles: number, jours: number) => trajet({ milesAller: miles, jours, semaines: EX.semaines, whMile: wm(), centsKwh: P.electricite.centsKwh, prixVelo: EX.prixVelo, ans: EX.ans, centsMileVoiture: P.irs.centsMile });

export default defineGuide({
  id: 'e-bike-vs-car-cost', group: 'argent', order: 2,
  related: ['e-bike-rebates', 'e-bike-battery', 'electric-bike-for-adults', 'home'],
  outil: { kind: 'trajet' },
  sources: ['eia_epm', 'irs_a2611', 'irs_n2610'],
  en: {
    slug: 'e-bike-vs-car-cost', nav: 'E-bike vs car cost', card: 'Your commute priced both ways, with the payback month',
    title: 'E-Bike vs Car Cost 2026: Commute Savings, US Prices',
    description: 'E-bike vs car cost for your commute in 2026: electricity at the EIA home average, the car at the IRS 76¢ a mile, the bike over its life, and the payback month.',
    h1: 'E-bike vs car: what your commute costs each way in 2026',
    intro: () => { const r = cas(EX.milesAller, EX.jours); return `E-bike vs car for a ${EX.milesAller}-mile commute, ${EX.jours} days a week: about ${usd0(r.electriciteAn)} of electricity a year against ${usd0(r.voitureAn)} at the IRS car rate. Type your own distance and bike price.`; },
    resume: (h) => { const r = cas(EX.milesAller, EX.jours); const l = cas(10, 5); return `The electricity is the smallest part of an e-bike’s cost: at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (${h.P.electricite.periode}, Energy Information Administration) and ${wm().toFixed(1)} watt-hours per mile, the median of the bikes on this site, a mile costs well under one cent. What weighs is the bike itself: a ${usd0(EX.prixVelo)} bike kept ${EX.ans} years costs ${usd0(EX.prixVelo / EX.ans)} a year before any repair. Against that, the IRS prices a business mile by car at ${h.P.irs.centsMile} cents since July 1, 2026, a figure meant to cover fuel, wear, insurance and depreciation. A ${EX.milesAller}-mile commute ridden ${EX.jours} days a week over ${EX.semaines} weeks is ${r.milesAn.toLocaleString('en-US')} miles: ${usd0(r.voitureAn)} at the IRS rate, against ${usd0(r.electriciteAn + r.veloParAn)} for the e-bike. At 10 miles each way, five days a week, the gap grows to ${usd0(l.ecartAn)} a year.`; },
    faqs: (h) => [
      { q: 'Is the IRS mileage rate the right cost for my own car?', a: `It is an average for business use, set at ${h.P.irs.centsMile} cents a mile from July 1, 2026 (${h.P.irs.avant} cents before), covering fuel, maintenance, insurance and depreciation. If you keep the car anyway and only skip trips, your saving is closer to the fuel and wear alone; type a lower car cost per mile in the tool to see that case.` },
      { q: 'How much electricity does an e-bike use per mile?', a: `Makers do not publish a test figure the way the EPA does for cars. Dividing each bike’s battery by its top claimed range gives ${wm().toFixed(1)} watt-hours per mile as the median of the bikes on this site; hills, cold, higher assist and a heavy load raise it. Even doubled, a mile stays around one cent at average U.S. prices.` },
      { q: 'What is left out of the e-bike side?', a: 'Tires, brake pads, chains, a tune-up and, after several years, a replacement battery. We do not add a figure for them because no official source prices them; add your own estimate to the bike price if you want them counted. Lock, helmet and lights are also extra.' },
      { q: 'Does a rebate change the payback?', a: 'Yes, directly: a rebate lowers the bike price in the tool. A $1,200 income-qualified rebate on a $1,500 bike leaves $300 to pay back, which a daily commute covers in a few months at the IRS rate. The rebates page lists the programs open on the reading date.' },
    ],
    body: (h) => { const rows = [[2, 3], [5, 4], [5, 5], [10, 5], [15, 5]].map(([m, j]) => { const r = cas(m, j); return [`${m} mi × ${j} days`, r.milesAn, usd0(r.electriciteAn), usd0(r.voitureAn), usd0(r.ecartAn), r.amortiMois === null ? 'never' : `${Math.ceil(r.amortiMois)} months`]; });
      return `
<h2>E-bike vs car cost: five commutes priced both ways</h2>
${h.table(['Commute (one way)', 'Miles a year', 'E-bike electricity', 'Car at the IRS rate', 'Yearly gap with the bike paid over 5 years', 'Bike paid back'], rows, `A ${usd0(EX.prixVelo)} bike kept ${EX.ans} years, ${EX.semaines} weeks a year, ${h.P.electricite.centsKwh} ¢/kWh, ${h.P.irs.centsMile} ¢ per car mile.`, ['l', 'r', 'r', 'r', 'r', 'r'])}
<h2>Why the IRS rate and not the price of gas</h2>
<p>A tank of gas is the cost people notice, but it is a fraction of what a car mile costs. The IRS rate exists to put one number on all of it for business mileage, and it is revised when fuel prices move: the agency raised it from ${h.P.irs.avant} to ${h.P.irs.centsMile} cents for the second half of 2026, citing fuel prices. Using it answers the question “what would this trip cost if I counted the car honestly”. If your car stays parked in the driveway and paid for either way, the honest comparison is fuel and wear only, so lower the car figure in the tool.</p>
<h2>Where an e-bike commute stops paying</h2>
<p>Very short commutes ridden twice a week do not add enough miles for the bike to pay for itself within a few years at the IRS rate; the table shows the payback stretching out at low mileage. Long commutes of 15 miles each way pay back fastest but ask for a bike with a bigger battery, often a class 3 for the speed, and that brings age and path rules into play: the ${h.a('class-3-e-bike', 'class 3 page')} lists them.</p>
<h2>What this page leaves to you</h2>
<p>Parking fees, transit passes, a second car you might sell, health effects: all real, all personal. The tool prices only what can be priced from public figures: electricity from the EIA, a car mile from the IRS, the bike from its price and the years you keep it.</p>`; },
  },
});
