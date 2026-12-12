import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0, whm } from '../../lib/blocs';

const M = () => modele('tern-quick-haul-d8')!;
const G = () => modele('tern-gsd-s10')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;

export default defineGuide({
  id: 'modele-tern-quick-haul-d8', group: 'modele', order: 36, modele: 'tern-quick-haul-d8',
  related: ['modele-tern-gsd-s10', 'e-bike-vs-car-cost', 'e-bike-rebates', 'e-bike-models-compared'],
  outil: { kind: 'regles', modele: 'tern-quick-haul-d8' },
  en: {
    slug: 'tern-quick-haul-d8', nav: 'Tern Quick Haul D8', card: 'A compact cargo bike for errands and commutes: the class, the rebates and the numbers',
    title: 'Tern Quick Haul D8 2026: Compact Cargo Specs and Rules',
    description: 'Tern Quick Haul D8 figures from Tern: Bosch mid-drive, 400 Wh, 50 lb, help to 20 mph, no class printed. Age, path and rebate rules for this cargo bike in 2026.',
    h1: 'Tern Quick Haul D8: a compact cargo bike and what the law asks',
    intro: () => `The Tern Quick Haul D8 is a compact cargo bike at ${usd0(M().priceUsd)} on Tern’s US page, short enough to park like a normal bike. Pick the class on its label, your state and your age to see the rules.`,
    resume: (h) => `Tern’s US page for the Quick Haul D8, read on ${h.date(M().readOn)}, lists it at ${usd0(M().priceUsd)}. The motor is a Bosch Active Line Plus mid-drive with 50 Nm of torque; the page gives no wattage and no class, and says nothing about a throttle, but states a top speed of ${M().topAssistMph} mph for the US. The battery holds ${M().batteryWh} Wh and Tern quotes ${M().rangeMi} miles on it. The bike weighs ${M().weightLb} lb on 20-inch Schwalbe Big Apple tires, with a 1x8 Shimano Altus drivetrain. Tern sets a maximum gross vehicle weight of 330.7 lb, a rider limit of 264.6 lb and a rear rack rated for 50 kg, about 110 lb. Since help stops at ${M().topAssistMph} mph, its figures make it class 1 or class 2, so the class 3 age limits of ${nb((e) => e.class3MinAge !== null)} jurisdictions and the class 3 path bans do not reach it. What sets it apart is the format: a cargo rack on 20-inch wheels, at ${(M().weightLb! / G().weightLb! * 100).toFixed(0)}% of the weight of Tern’s GSD S10 longtail.`,
    faqs: (h) => [
      { q: 'What class is the Tern Quick Haul D8?', a: `Tern’s US page does not print one. It states help to ${M().topAssistMph} mph, so the bike is class 1 if it has no throttle and class 2 if it has one; the page does not mention a throttle. The class on the frame label is the one the law reads, and you can choose it in the checker above.` },
      { q: 'How is the Quick Haul D8 different from the Tern GSD S10?', a: `Both are Tern cargo bikes with Bosch motors and help to ${M().topAssistMph} mph. The Quick Haul D8 costs ${usd0(M().priceUsd)} and weighs ${M().weightLb} lb; the GSD S10 costs ${usd0(G().priceUsd)} and weighs ${G().weightLb} lb. The GSD carries more: a 463 lb gross limit against 330.7 lb, and a 220 lb rack against 50 kg.` },
      { q: 'How much does a full charge of the Quick Haul D8 cost?', a: `About ${charge(h)} for the ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. At Tern’s top range of ${M().rangeMaxMi} miles that is about ${whm(M())!.toFixed(1)} watt-hours per mile, a figure only light loads and gentle assist reach.` },
      { q: 'Does the Quick Haul D8 qualify for rebates?', a: `Its ${usd0(M().priceUsd)} price sits under the ${usd0(aide('co-ceo-rebate').priceCap)} cap of Colorado’s income-qualified rebate, which adds ${usd0(aide('co-ceo-rebate').amountCargoExtra)} for a cargo bike. Programs with a 750 W motor cap need the rating from the label, which Tern’s page leaves out. Programs limited to class 1 and 2, like New Orleans, accept it on either label.` },
    ],
    body: (h) => `
<h2>Tern Quick Haul D8: cargo on a short frame</h2>
<p>The Quick Haul D8 sits between a commuter and a longtail. Its 20-inch wheels and step-over mid-frame keep it short, and the rear rack is rated for 50 kg. Tern’s gross limit of 330.7 lb, minus the bike’s ${M().weightLb} lb, leaves about ${(330.7 - M().weightLb!).toFixed(0)} lb for the rider and everything carried.</p>
${h.table(['', 'Quick Haul D8', 'GSD S10'], [['Price on Tern’s US page', usd0(M().priceUsd), usd0(G().priceUsd)], ['Weight', `${M().weightLb} lb`, `${G().weightLb} lb`], ['Battery', `${M().batteryWh} Wh`, `${G().batteryWh} Wh`], ['Claimed range', `${M().rangeMi} mi`, `${G().rangeMi} mi`], ['Help stops at', `${M().topAssistMph} mph`, `${G().topAssistMph} mph`]], 'Tern’s figures for both bikes, read on its US pages.', ['l', 'r', 'r'])}
<h2>Child on the back: what the states say</h2>
<p>At ${M().topAssistMph} mph of help the bike is never class 3, so the rules that let under-16s ride a class 3 only as passengers do not apply. Helmet laws still reach passengers in some states: Connecticut at every age, Rhode Island under 21, Maine and Florida under 16. Illinois adds a rule from January 2027: a rider under 18 may carry only a sibling, stepsibling, child or stepchild. See the ${h.a('e-bike-helmet-age-laws', 'helmet and age table')} for every state.</p>
<h2>Running costs against a car</h2>
<p>If the bike replaces short car trips, the sum is simple. Each full charge of the ${M().batteryWh} Wh battery costs about ${charge(h)} at average U.S. rates; the ${h.a('e-bike-vs-car-cost', 'e-bike versus car calculator')} puts that against the IRS mileage rate for the same trips. At ${M().weightLb} lb it stays well inside the 100 lb limit of Pennsylvania’s definition.</p>
<h2>Paths and sidewalks</h2>
<p>As a class 1 or 2 it may use shared paths in most states, where class 3 often may not. Sidewalks are a local matter almost everywhere: Illinois and Massachusetts ban riding on them statewide, Oregon makes it an offense, and Ohio allows it only with the motor off.</p>`,
  },
});
