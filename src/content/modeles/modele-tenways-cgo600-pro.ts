import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { montant } from '../../lib/engine/aides';
import { aide, nb, usd0, whm } from '../../lib/blocs';

const M = () => modele('tenways-cgo600-pro')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;
const vt = () => aide('vt-bed');

export default defineGuide({
  id: 'modele-tenways-cgo600-pro', group: 'modele', order: 39, modele: 'tenways-cgo600-pro',
  related: ['e-bike-classes', 'e-bike-vs-car-cost', 'modele-heybike-helio-f', 'modele-trek-verve-plus-2-lowstep'],
  outil: { kind: 'regles', modele: 'tenways-cgo600-pro' },
  en: {
    slug: 'tenways-cgo600-pro', nav: 'Tenways CGO600 Pro', card: 'The lightest bike on this site, with no class printed: what the figures point to',
    title: 'Tenways CGO600 Pro 2026: Light City E-Bike Specs and Rules',
    description: 'Tenways CGO600 Pro figures from its US page: 350 W, 360 Wh, 37 lb, help to 20 mph, no class or throttle stated, two prices. Path and age rules by state in 2026.',
    h1: 'Tenways CGO600 Pro: a 37 lb city e-bike and its likely class',
    intro: () => `The Tenways CGO600 Pro is a light city e-bike, ${usd0(M().priceUsd)} on its US product page and less on another Tenways page. Choose the class on its label, your state and your age to see the rules.`,
    resume: (h) => `Tenways’ US product page for the CGO600 Pro, read on ${h.date(M().readOn)}, lists it at ${usd0(M().priceUsd)}, down from ${usd0(M().listPriceUsd)}, while the CGO600 Pro landing page on the same site says “Now $1,399 with our price guarantee”. The two do not agree, so check the price at checkout. The bike has a ${M().motorW} W rear hub motor with 45 Nm of torque and a torque sensor, a battery listed as 36 V and 10 Ah (${M().batteryWh} Wh, a figure we computed because the page does not print it), help to ${M().topAssistMph} mph and a claimed range of up to ${M().rangeMaxMi} miles. It weighs ${M().weightLb} lb bare, 41 lb with its accessories, on 700 by 45C tires, with a chain or a Gates belt drive. The page states no class and mentions no throttle. Pedal help to ${M().topAssistMph} mph with no throttle is the definition of class 1, which is how our checker reads it until the label says otherwise.`,
    faqs: (h) => [
      { q: 'What class is the Tenways CGO600 Pro?', a: `Tenways’ US page does not say. It gives help to ${M().topAssistMph} mph and does not mention a throttle; pedal help to ${M().topAssistMph} mph without a throttle is class 1. If your bike has a throttle, it is class 2. The label on the frame decides, and you can choose its class in the checker above.` },
      { q: 'Why does the CGO600 Pro have two prices?', a: `On the day we read them, the product page showed ${usd0(M().priceUsd)} (was ${usd0(M().listPriceUsd)}) and the landing page for the same bike said “Now $1,399 with our price guarantee”. We use the product page in our figures. The price you pay is the one at checkout, so compare both pages before ordering.` },
      { q: 'How far does the CGO600 Pro go on a charge?', a: `Tenways claims up to ${M().rangeMaxMi} miles on ${M().batteryWh} Wh, about ${whm(M())!.toFixed(1)} watt-hours per mile. A full charge costs about ${charge(h)} at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. The claim is the maker’s best case.` },
      { q: 'Does the CGO600 Pro qualify for rebates?', a: `Burlington Electric’s Vermont rebate asks for at least 250 W and 250 Wh; at ${M().motorW} W and ${M().batteryWh} Wh the CGO600 Pro meets it, worth about ${usd0(montant(vt(), M().priceUsd!, false))} at this price under its ${vt().pctCap}% cap. Its ${M().motorW} W motor is well under the 750 W cap of programs like Colorado’s point-of-sale credit.` },
    ],
    body: (h) => `
<h2>Tenways CGO600 Pro: what 37 lb changes</h2>
<p>At ${M().weightLb} lb, the CGO600 Pro is the lightest bike on this site, half the weight of the Rad RadRunner Plus. It is the bike to carry up stairs. No state rule turns on weight at this level: Pennsylvania’s 100 lb limit and the DC transport department’s 100 lb guide are far above it. The trade is in the drive: a ${M().motorW} W motor and a ${M().batteryWh} Wh battery, against ${modele('rad-radrunner-plus')!.motorW} W and ${modele('rad-radrunner-plus')!.batteryWh} Wh on the Rad.</p>
<h2>Class 1 by its figures, and what that opens</h2>
<p>If the label confirms class 1, the CGO600 Pro gets the widest access the law gives an e-bike. Class 1 is the class some states let onto trails that class 2 and 3 may not use.</p>
${h.table(['State', 'Class 1 access that class 2 or 3 does not get'], [['Michigan', 'Paved, crushed-limestone and rail trails unless regulated; class 2 and 3 only if allowed'], ['New Mexico', 'Bicycle and pedestrian paths unless banned locally; class 2 and 3 only on paths within a street'], ['Connecticut', 'Natural-surface trails since 2025; class 2 needs a local ordinance'], ['Rhode Island', 'State bicycle trails and paths; no statewide rule for class 2 and 3']], 'From each state’s path rules in our data.', ['l', 'l'])}
<p>The class 3 limits do not reach it either: no class 3 minimum age, which ${nb((e) => e.class3MinAge !== null)} jurisdictions set, and no class 3 path ban. A few rules cover every e-bike whatever the class: New York sets a minimum age of 16, New Jersey asks every e-bike to be registered since January 2026, and Connecticut requires a helmet at every age. The ${h.a('e-bike-classes', 'guide to the three classes')} explains each.</p>
<h2>Running costs on a light bike</h2>
<p>A ${M().batteryWh} Wh battery costs about ${charge(h)} to fill at average U.S. rates. If the bike replaces car trips to work, the ${h.a('e-bike-vs-car-cost', 'e-bike versus car calculator')} weighs that, and the bike’s price, against the IRS mileage rate.</p>
<h2>Belt or chain</h2>
<p>Tenways sells the CGO600 Pro with an 8-speed chain or a Gates belt drive, on two different hub motors, the Tenways C9 for the chain version and the Mivice M080 for the belt version. The page gives the same 45 Nm of torque for both. Neither drive changes the class: that depends only on the motor’s help, its top speed and the throttle.</p>`,
  },
});
