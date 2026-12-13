import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { aide, nb, usd0 } from '../../lib/blocs';

const M = () => modele('tern-gsd-s10')!;
const charge = (h: { P: { electricite: { centsKwh: number } } }) => `${(coutCharge(M().batteryWh!, h.P.electricite.centsKwh) * 100).toFixed(0)}¢`;
const ceo = () => aide('co-ceo-rebate');
const portland = () => aide('or-portland');

export default defineGuide({
  id: 'modele-tern-gsd-s10', group: 'modele', order: 35, modele: 'tern-gsd-s10',
  related: ['e-bike-rebates', 'e-bike-helmet-age-laws', 'modele-tern-quick-haul-d8', 'modele-rad-radrunner-plus'],
  en: {
    slug: 'tern-gsd-s10', nav: 'Tern GSD S10', card: 'A longtail for children and cargo, and which rebates accept a bike at this price',
    title: 'Tern GSD S10 2026: Cargo Specs, Child Passengers, Rebates',
    description: 'Tern GSD S10 figures from Tern’s US page: Bosch Cargo Line, 545 Wh, 82 lb, 20 mph. Child passenger and helmet rules by state, and which rebates its price meets.',
    h1: 'Tern GSD S10: a longtail for children and cargo, and the rules',
    intro: () => `The Tern GSD S10 is a compact longtail cargo bike at ${usd0(M().priceUsd)} on Tern’s US page, built to carry children and loads. Its figures, the two cargo bikes to weigh against it and the rebates to ask about are below.`,
    resume: (h) => `Tern’s US page for the GSD S10, the third generation of the model, read on ${h.date(M().readOn)}, lists it at ${usd0(M().priceUsd)}. The motor is a Bosch Cargo Line mid-drive with 85 Nm of torque; Tern gives no wattage and prints no class, but states a top assisted speed of ${M().topAssistMph} mph. The standard battery is a Bosch ${M().batteryWh} Wh pack, and the frame has two battery bays that take up to two 800 Wh packs as options. With the standard battery Tern quotes ${M().rangeMi} miles. The bike weighs ${M().weightLb} lb and is one size for all riders. Tern gives a maximum gross vehicle weight of 463 lb, a maximum rider weight of 286.6 lb and a rack rated for 220 lb. Its handlepost folds to make it smaller for storage, but it is not a folding bike. Because help stops at ${M().topAssistMph} mph, class 3 rules on age and paths do not apply, and the price is the main thing that decides which rebates it can draw on.`,
    faqs: (h) => [
      { q: 'What class is the Tern GSD S10?', a: `Tern’s US page does not print a class or say whether there is a throttle. It does give a top assisted speed of ${M().topAssistMph} mph, so it is class 1 without a throttle or class 2 with one, never class 3. The label on the frame states the class; choose it in this site’s law checker to see your state’s rules.` },
      { q: 'Can I carry two children on the Tern GSD S10?', a: 'Tern sells it to carry passengers on the rear rack, rated for 220 lb. No state rule we read bans passengers on a class 1 or 2 bike built for them. Helmet laws reach passengers in Connecticut at any age, in Rhode Island under 21 and in Maine and Florida under 16. From 2027, Illinois lets a rider under 18 carry only a sibling or their own child.' },
      { q: 'Does the GSD S10 qualify for Colorado’s e-bike rebate?', a: `It may, as a cargo bike. The income-qualified rebate that opens in January 2027 caps standard bikes at ${usd0(ceo().priceCap)} but sets no price limit for a cargo bike, which must have an extended frame and a load rating of at least 100 lb. Ask the shop to confirm the model is accepted. Colorado’s point-of-sale credit, ${usd0(aide('co-tax-credit').amountStandard)} in 2026, has no price cap but needs a motor of 750 W or less; ask the retailer to confirm the rating on the label.` },
      { q: 'How much does it cost to charge the GSD S10?', a: `About ${charge(h)} to fill the standard ${M().batteryWh} Wh battery at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (EIA, ${h.P.electricite.periode}), before charger losses. Each optional 800 Wh pack costs proportionally more to fill. A heavy load and hills pull the range toward the low end of Tern’s 28 to 61 miles.` },
    ],
    body: (h) => `
<h2>Tern GSD S10 with children on the back</h2>
<p>A longtail puts weight behind the rider, and the GSD S10 is built around that: Tern rates the rack for 220 lb and the whole bike, rider and load for 463 lb. Take away the bike’s ${M().weightLb} lb and about ${(463 - M().weightLb!).toFixed(0)} lb remain for the rider, the children and the bags together, with the rider alone capped at 286.6 lb. Load the bike with that sum in mind, not the rack rating alone.</p>
<p>State e-bike laws seldom speak about passengers except on class 3, where under-16s may often ride only as passengers on a bike designed for them. At ${M().topAssistMph} mph of help the GSD S10 is never class 3, so those rules do not touch it. The rules that do reach a child on the back are helmet laws.</p>
${h.table(['State', 'Helmet rule that covers passengers'], [['Connecticut', 'Every rider and passenger, every age'], ['Rhode Island', 'Riders and passengers under 21'], ['Maine', 'Riders and passengers under 16'], ['Massachusetts', 'Riders and passengers 16 and younger'], ['Florida', 'Riders and passengers under 16'], ['West Virginia', 'Riders and passengers under 15']], 'Read on each state’s statute.', ['l', 'l'])}
<p>The ${h.a('e-bike-helmet-age-laws', 'helmet and age table')} covers riders in every state.</p>
<h2>Rebates for a cargo bike at this price</h2>
<p>Several rebates add money for cargo bikes. Colorado’s income-qualified rebate adds ${usd0(ceo().amountCargoExtra)} for one, and its ${usd0(ceo().priceCap)} price cap applies to standard bikes only, so a cargo bike at ${usd0(M().priceUsd)} is not ruled out by its price. Portland’s program adds ${usd0(portland().amountCargoExtra)} for a cargo bike on top of ${usd0(portland().amountIncomeQualified)}; it is on a waitlist until the 2027 lotteries. Programs that cap the rebate as a share of the price, like Rhode Island’s at ${aide('ri-oer').pctCap}%, do not bite at this price: the fixed amount runs out first. The ${h.a('e-bike-rebates', 'rebate list')} shows every program’s status.</p>
<h2>Weight, battery and storage</h2>
<p>At ${M().weightLb} lb the GSD S10 is heavy to lift but stays under the 100 lb line in Pennsylvania’s definition. The two battery bays let a family double the energy on board, and the folding handlepost lets it stand in a hallway. A full charge of the standard pack costs about ${charge(h)}. In the ${nb((e) => e.threeClass === false)} jurisdictions that do not use the three classes, such as New Jersey and Massachusetts, the state page explains how a ${M().topAssistMph} mph bike is sorted.</p>`,
  },
});
