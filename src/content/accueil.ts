/** Home page text (pillar, RECETTE §5): every count and rule read from the engine, never typed. */
import type { Helpers, FAQ } from '../lib/guide-types';
import { ETATS, etat } from '../lib/engine/regles';
import { AIDES, actif } from '../lib/engine/aides';
import { MODELES, classeModele, nomModele } from '../lib/engine/modeles';

const n = (f: (e: (typeof ETATS)[number]) => boolean) => ETATS.filter(f).length;
const liste = (codes: string[]) => codes.map((c) => etat(c)?.name ?? c).join(', ');
const stats = () => {
  const trois = n((e) => e.threeClass === true);
  const c3_16 = n((e) => e.class3MinAge === 16);
  const c3_age = n((e) => e.class3MinAge !== null);
  const casqueC3 = n((e) => !!e.helmetClass3All);
  const casqueAge = ETATS.filter((e) => e.helmetUnderAge !== null);
  const permis = ETATS.filter((e) => e.licenseRequired).map((e) => e.code);
  const immat = ETATS.filter((e) => e.registrationRequired).map((e) => e.code);
  const sentiers = n((e) => e.class3OnPaths === 'no-unless-allowed');
  const sans = ETATS.filter((e) => e.threeClass === false).map((e) => e.code);
  const ouverts = AIDES.filter(actif);
  const clos = AIDES.filter((a) => !actif(a));
  const mixtes = MODELES.filter((m) => classeModele(m).mixte);
  return { trois, c3_16, c3_age, casqueC3, casqueAge, permis, immat, sentiers, sans, ouverts, clos, mixtes };
};

export const HOME = {
  title: 'E-Bike Laws by State 2026: Classes, Age, Helmet, Rebates',
  description: 'E-bike laws by state for 2026: class 1, 2 or 3, minimum age, helmet, bike paths, license, and the e-bike rebates open now, each read on the official text.',
  h1: 'E-bike laws by state in 2026: what you may ride, where, and the rebates',
  intro: (_h: Helpers) => `E-bike laws by state decide who may ride which class, from what age, with or without a helmet and on which paths. Check your state’s rule, find your rebate, or compare ${MODELES.length} bikes.`,
  resume: (h: Helpers) => {
    const s = stats();
    return `E-bike laws are written by each state, not by the federal government: federal law only defines a low-speed electric bicycle (pedals, a motor under ${h.P.federal.watts} watts, under ${h.P.federal.mph} mph on the motor alone) for product safety. Of the ${ETATS.length} jurisdictions read for this site, ${s.trois} sort e-bikes into class 1, class 2 and class 3; ${s.c3_age} set a minimum age for class 3, most often 16 (${s.c3_16} of them); ${s.casqueC3} require a helmet on a class 3 at any age; and ${s.sentiers} keep class 3 off bike paths unless the path’s owner allows it. ${s.permis.length ? `A driver’s license is still asked for a compliant e-bike in ${liste(s.permis)}.` : 'No state asks for a driver’s license on a compliant e-bike.'} On the money side, ${s.ouverts.length} rebate programs are open, on a waitlist or announced, and ${s.clos.length} have closed. Every rule above is read on the state’s official text with its date; where the text does not settle a point, the site says so rather than guess.`;
  },
  faqs: (h: Helpers): FAQ[] => {
    const s = stats();
    return [
      { q: 'Is there a federal e-bike law that applies everywhere?', a: `Only for product safety. 15 U.S.C. § 2085 says a low-speed electric bicycle has working pedals, a motor under ${h.P.federal.watts} W and a top speed under ${h.P.federal.mph} mph on the motor alone, so it is regulated like a bicycle, not a motor vehicle, when sold. Where and how you may ride it, and at what age, is set by your state and city.` },
      { q: 'How many states use class 1, class 2 and class 3?', a: `${s.trois} of the ${ETATS.length} jurisdictions on this site use the three classes in their vehicle code, as read in December 2026. ${s.sans.length ? `${liste(s.sans)} ${s.sans.length === 1 ? 'does' : 'do'} not, and ${s.sans.length === 1 ? 'treats' : 'treat'} an e-bike under ${s.sans.length === 1 ? 'its' : 'their'} own category.` : 'Every jurisdiction read uses them.'} The table on this page shows each state.` },
      { q: 'Can a 14-year-old ride an e-bike?', a: `A class 1 or class 2, usually yes: in most states we found no age for them, but many require a helmet under a set age. Maine sets 16 for class 2, and Utah and Hawaii ask for an adult beside some young riders. A class 3 is different: ${s.c3_age} states set a minimum age for it, most often 16, so a 14-year-old may not ride one there even as the owner. Choose the state and the age in the checker for the exact rule.` },
      { q: 'Do I need a license or registration for an e-bike?', a: `Not for a bike that stays inside its class in most states. ${s.permis.length ? `${liste(s.permis)} still ${s.permis.length === 1 ? 'asks' : 'ask'} for a license.` : 'No state on this site asks for a license.'} ${s.immat.length ? `Registration is asked in ${liste(s.immat)}.` : 'None asks for registration.'} A bike above 750 W or 28 mph is no longer an e-bike and falls under moped or motor vehicle rules.` },
      { q: 'Are e-bike rebates still available?', a: `${s.ouverts.length} programs are open, on a waitlist or announced on the reading date, from states, cities and public utilities; ${s.clos.length} have closed, including some that are still advertised by shops. There is no federal e-bike tax credit. The rebate checker shows the amount for your bike’s price and household.` },
      { q: 'Can I ride a class 3 e-bike on a bike path?', a: `In ${s.sentiers} states, not unless the agency or local authority that owns the path allows it: class 3 is meant for roads and bike lanes. Class 1 and class 2 are generally allowed where bicycles are, but a city, county or park can close a trail to them. Look for a sign at the trailhead.` },
      { q: 'My bike has a throttle and goes 28 mph with pedaling. What class is it?', a: `Its pedal help makes it a class 3, but most state definitions say a class 3 helps only while you pedal, so the throttle does not fit. ${s.mixtes.length ? `${s.mixtes.length} of the bikes on this site are built this way, ${nomModele(s.mixtes[0])} among them.` : ''} Where that is the rule, ride it in its class 2 setting, which caps both throttle and help at 20 mph.` },
    ];
  },
  body: (h: Helpers) => {
    const s = stats();
    return `
<h2>Why fifty-one laws change everything for one bike</h2>
<p>The same bike, bought online and delivered to any ZIP code, can be legal for a 15-year-old in one state and off limits to them across the river. That is the whole reason this site exists. A rider does not need an opinion on which bike is best; they need to know what their state’s vehicle code says about the bike they already own or are about to buy. We read the e-bike sections of the code of all ${ETATS.length} jurisdictions on official sites, and we put the result into one checker that answers for a given state, age and class.</p>
<p>Three numbers decide most cases. The class, which comes from the bike: does it help only while you pedal, does it have a throttle, does the help stop at 20 or 28 mph. The age, which comes from the rider: class 3 has a minimum age in ${s.c3_age} states and helmet rules turn on age almost everywhere. And the place: road, bike lane, shared path, trail, sidewalk. The state sets the frame; a city, county or park agency can add to it.</p>
<h2>The three classes in plain words</h2>
<p>Class 1 helps you only while you pedal and stops helping at 20 mph. It is the class most trail systems accept and the one that looks most like an ordinary bicycle to the law. Class 2 adds a throttle: you can move without pedaling, but the motor still stops at 20 mph. Class 3 helps only while you pedal and keeps helping up to 28 mph; many states set a minimum age for it and keep it off shared paths by default. ${h.a('e-bike-classes', 'How to tell which class your bike is')} explains the label and the figures to look for.</p>
<p>Above those limits the bike stops being an e-bike under state law. A motor above 750 W, help beyond 28 mph or a throttle that pushes past 20 mph makes it a moped or a motor vehicle in most states, with registration, insurance and a license. That is the trap of many powerful bikes sold online with an “off-road mode”: the label says class 2, the setting unlocked by an app says otherwise.</p>
<h2>Age and helmets</h2>
<p>${s.c3_age} jurisdictions put an age on class 3, most often 16. For class 1 and class 2, a minimum age is rare, but helmet laws carry the age rule: ${s.casqueAge.length} jurisdictions require a helmet below a set age, and ${s.casqueC3} require one on a class 3 whatever your age. ${h.a('e-bike-helmet-age-laws', 'Helmet and age rules state by state')} lists each case.</p>
<h2>Paths, trails and sidewalks</h2>
<p>Bike lanes on the road are open to every class almost everywhere. Shared-use paths are where the states differ: ${s.sentiers} keep class 3 off them unless the owner opens them, while class 1 and 2 are allowed where bicycles are, unless a local rule says otherwise. Sidewalk riding is the least settled point of all: most state codes leave it to cities, which is why the checker answers “check your city’s rule” rather than inventing a statewide answer.</p>
<h2>License, registration, insurance</h2>
<p>A bike that stays in its class is treated like a bicycle almost everywhere: no license, no plate, no insurance. ${s.permis.length ? `The exceptions we found in the official texts: ${liste(s.permis)} for a license${s.immat.length ? `, ${liste(s.immat)} for registration` : ''}.` : 'We found no state that asks for a license on a compliant e-bike.'} ${h.a('do-you-need-a-license-for-an-e-bike', 'Do you need a license for an e-bike')} goes through each state.</p>
<h2>Rebates: who still pays part of the price</h2>
<p>No federal credit exists for e-bikes. What exists is a patchwork of state programs, city vouchers and utility refunds, often with a larger amount for households under an income limit. On the reading date, ${s.ouverts.length} programs were open, on a waitlist or announced, and ${s.clos.length} had closed. Programs open in rounds and close when the money runs out, so the ${h.a('e-bike-rebates', 'rebate checker')} shows each program’s status with the date we read it, and the amount for the price of your bike.</p>
<h2>Choosing a bike with the law in mind</h2>
<p>The sheets on this site give the maker’s figures for the bikes people search for most, and the class those figures put the bike in. Three habits save trouble later. Check the class label on the frame before buying used; it is what an officer or a park ranger reads. Prefer a bike that can be set to class 2 or class 1 if you share paths or have a teenager in the house. And look at the battery in watt-hours rather than the claimed range, which is measured at low assist on flat ground. ${h.a('e-bike-models-compared', 'All the bikes compared')} lets you filter by budget and check each one against your state.</p>
<h2>What it costs to ride</h2>
<p>The running cost is small: a full charge of a 500 Wh battery is about ${(0.5 * h.P.electricite.centsKwh).toFixed(1)} cents at the U.S. average home price of ${h.P.electricite.centsKwh} cents per kWh (${h.P.electricite.periode}, Energy Information Administration). The bike’s price spread over the years you keep it weighs far more. Against a car, the IRS business rate of ${h.P.irs.centsMile} cents a mile prices every mile you do not drive; the ${h.a('e-bike-vs-car-cost', 'commute calculator')} does the arithmetic for your distance.</p>
<h2>How to read this site</h2>
<p>Each state rule is shown with the statute it comes from and the day we read it. Each rebate links to the agency that runs it. Each bike figure links to the maker’s page. When a text did not settle a point, we say “not settled” and leave it to your city or the agency. The ${h.a('method', 'method')} lists what we read and what we leave out.</p>`;
  },
};
