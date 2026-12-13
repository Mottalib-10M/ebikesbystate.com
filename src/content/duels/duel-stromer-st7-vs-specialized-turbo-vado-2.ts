import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { aide, nb, usd0, whm } from '../../lib/blocs';

const A = () => modele('stromer-st7')!, B = () => modele('specialized-turbo-vado-2-5-igh')!;

export default defineGuide({
  id: 'duel-stromer-st7-vs-specialized-turbo-vado-2', group: 'duel', order: 70, duel: ['stromer-st7', 'specialized-turbo-vado-2-5-igh'],
  pourQui: ['A rider who replaces a long drive with 30 or more road miles a day and cannot plug in at work.', 'A year-round commuter with a round trip under 25 miles who likes gears that shift by themselves and a radar for the cars behind.'],
  related: ['modele-specialized-turbo-vado-2-5-igh', 'class-3-e-bike', 'e-bike-vs-car-cost', 'electric-bike-for-adults'],
  en: {
    slug: 'stromer-st7-vs-specialized-turbo-vado-2', nav: 'Stromer ST7 vs Turbo Vado 2', card: 'Two 28 mph commuters with belts: twice the battery at more than twice the price',
    title: 'Stromer ST7 vs Specialized Turbo Vado 2: 28 mph Compared',
    description: 'Stromer ST7 vs Specialized Turbo Vado 2 5.0: two 28 mph commuters compared on price, battery, gears and range from the makers’ pages, with the class 3 rules.',
    h1: 'Stromer ST7 vs Specialized Turbo Vado 2 5.0 IGH',
    intro: () => `Stromer ST7 vs Specialized Turbo Vado 2 pits two fast commuters with belt drives against each other. Both help to ${A().topAssistMph} mph. The Stromer holds twice the energy, ${A().batteryWh} Wh, and costs ${usd0(A().priceUsd)}; the Vado’s regular price is ${usd0(B().listPriceUsd)}.`,
    resume: (h) => `These are bikes for people who ride to work on roads, at the top speed an e-bike may assist. The Stromer ST7 is labeled class 3, has a rated ${A().motorW} W motor in the rear wheel, a ${A().batteryWh} Wh battery, a sealed Pinion gearbox, a belt and ABS brakes, for ${usd0(A().priceUsd)}. The Specialized Turbo Vado 2 5.0 IGH puts a mid-drive rated ${B().motorW} W nominal, with 90 Nm of torque, in front of an automatic Enviolo hub gear and a belt, with ${B().batteryWh} Wh. Its regular price is ${usd0(B().listPriceUsd)}, and it was marked down to ${usd0(B().priceUsd)} on the day we read the page. The ratings in watts are not a contest: they are measured in different ways and say little about how hard each bike pulls. The battery is comparable, and there the Stromer doubles the Vado. It also claims ${Math.round(A().rangeMaxMi!)} miles at best against ${B().rangeMaxMi}. Stromer publishes no weight on the page we read, a real gap for a bike you may have to lift. Figures read on ${h.date(A().readOn)}.`,
    faqs: () => [
      { q: 'Is the Stromer ST7 faster than the Turbo Vado 2?', a: `Not in assisted speed: both stop helping at ${A().topAssistMph} mph, the class 3 limit. Above that, it is your legs on either bike. What can differ is how easily each one holds that speed into wind or uphill with a tired rider, and neither maker’s page gives a figure for that. A test ride on your own route is the only way to know.` },
      { q: 'Do I need the bigger battery for commuting?', a: `For most commutes, no. A 12-mile ride each way uses a fraction of ${B().batteryWh} Wh even at a high assist level. The ${A().batteryWh} Wh of the Stromer makes sense if you ride 30 miles or more a day at full help, charge only once or twice a week, or cannot charge at work in winter.` },
      { q: 'Can a 15-year-old ride either one?', a: `Not in many states. A bike that helps to ${A().topAssistMph} mph follows class 3 rules, and ${nb((e) => e.class3MinAge !== null)} jurisdictions set a minimum age, most often 16. ${nb((e) => !!e.helmetClass3All)} also require a helmet at any age. Check your state before lending either bike to a teenager.` },
      { q: 'Which is simpler to service in the United States?', a: 'The one whose dealer is closer to you. Look up both makers’ shop finders with your ZIP code before comparing anything else. Both avoid chains and derailleurs, which lowers routine work, but a gearbox or an automatic hub is not a job for every mechanic. Find the shop first, then choose the bike.' },
    ],
    body: (h) => `
<h2>Stromer ST7 vs Specialized Turbo Vado 2: what the extra money buys</h2>
<p>At regular prices, ${usd0(A().priceUsd! - B().listPriceUsd!)} separate them, more than the price of most bikes on this site. For that, the Stromer’s page lists ${A().batteryWh! - B().batteryWh!} Wh more battery, anti-lock brakes and a gearbox mounted at the cranks. The Vado answers with gears that shift by themselves, an 80 mm suspension fork, a rear rack and a radar that warns of cars behind. A buyer who rides 10 miles a day will use everything on the Vado’s list and little of the Stromer’s reserve.</p>
<h2>Range: divide before you compare</h2>
<p>At the top of its claim, each maker assumes a light use of the motor: ${whm(A())!.toFixed(1)} Wh a mile for Stromer, ${whm(B())!.toFixed(1)} for Specialized. At 28 mph, air drag takes much more. If you count on 25 Wh a mile for fast riding, a cautious working figure of ours rather than a maker’s, the Stromer’s pack lasts about ${Math.round(A().batteryWh! / 25)} miles and the Vado’s about ${Math.round(B().batteryWh! / 25)}. Those are the numbers to set against your round trip.</p>
<h2>Where you may ride them</h2>
<p>Speed has a price in access. ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions keep class 3 off shared paths unless the owner of the path allows it. A commute that uses a greenway may be open to a 20 mph bike and closed to these two. The Stromer is stated as class 3. Specialized’s page gives the speed but not the class, so read the frame label. The ${h.a('class-3-e-bike', 'class 3 page')} explains the age, helmet and path rules.</p>
<h2>Two ratings in watts that should not be compared</h2>
<p>${A().motorW} W against ${B().motorW} W looks like a landslide. It is not. A nominal rating is a figure a maker declares under a test standard, often set with a legal limit in mind, and a small mid-drive uses the gears to multiply its torque. Stromer prints 52 Nm at the wheel hub, Specialized 90 Nm at the cranks, and those two are not the same measure either. Trust the climb on your route, not the sheet.</p>
<h2>Rebates and the total bill</h2>
<p>Income-based vouchers with a price cap leave the Stromer out: Colorado stops at ${usd0(aide('co-ceo-rebate').priceCap)} for a standard bike. The state’s discount at the register has no cap and accepts any class with a motor of 750 W or less, if the bike has the required certification. Washington lists Specialized among its brands; Stromer was not in the menu when we looked. See the ${h.a('e-bike-rebates', 'rebate list')} for your state.</p>
<p>On a bike at this level, insurance and a good lock belong in the budget. Ask your home or renters insurer whether it covers an e-bike away from home, and up to what value. Then use the ${h.a('e-bike-vs-car-cost', 'commute calculator')} to see how many car miles each price has to replace.</p>
<h2>Our reading</h2>
<p>For a commute under 12 miles each way, the figures favor the Vado: same assisted speed, ample battery, lower price, and a chance to see the weight in writing before you buy. The Stromer is for long daily distances on roads, for riders who would otherwise drive and who have checked its weight at a dealer first.</p>`,
  },
});
