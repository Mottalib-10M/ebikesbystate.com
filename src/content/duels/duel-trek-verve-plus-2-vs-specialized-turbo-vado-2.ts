import { defineGuide } from '../../lib/guide-types';
import { modele } from '../../lib/engine/modeles';
import { nb, usd0 } from '../../lib/blocs';

const A = () => modele('trek-verve-plus-2-lowstep')!, B = () => modele('specialized-turbo-vado-2-5-igh')!;

export default defineGuide({
  id: 'duel-trek-verve-plus-2-vs-specialized-turbo-vado-2', group: 'duel', order: 60, duel: ['trek-verve-plus-2-lowstep', 'specialized-turbo-vado-2-5-igh'],
  pourQui: ['Short rides along a greenway, a low frame to step through in work clothes, and a class 1 label no trail will argue with.', 'Ten miles each way on open roads, at a pace closer to the traffic, with a belt to spare you an oily chain in winter.'],
  related: ['modele-trek-verve-plus-2-lowstep', 'modele-specialized-turbo-vado-2-5-igh', 'class-3-e-bike', 'electric-bike-for-adults'],
  en: {
    slug: 'trek-verve-plus-2-vs-specialized-turbo-vado-2', nav: 'Trek Verve+ 2 vs Turbo Vado 2', card: 'The two most searched bike brands, at 20 and 28 mph: price, weight and rules',
    title: 'Trek Verve+ 2 vs Specialized Turbo Vado 2: 2026 Figures',
    description: 'Trek Verve+ 2 vs Specialized Turbo Vado 2 5.0: price, weight, battery and top assisted speed from the makers, and what 28 mph changes on paths and at what age.',
    h1: 'Trek Verve+ 2 Lowstep vs Specialized Turbo Vado 2 5.0',
    intro: () => `Trek Verve+ 2 vs Specialized Turbo Vado 2 sets two dealer-sold commuters with mid-drive motors side by side. The Trek is a ${A().topAssistMph} mph class 1, regular price ${usd0(A().listPriceUsd)}; the Specialized helps to ${B().topAssistMph} mph, with a belt and an automatic hub gear, regular price ${usd0(B().listPriceUsd)}. Both were on sale when we read the pages.`,
    resume: (h) => `Trek and Specialized are the two bike brands Americans search for most, and these commuters show how differently they read the job. The Verve+ 2 Lowstep is a simple class 1: a Bosch Active Line Plus motor, a ${A().batteryWh} Wh battery, ${A().weightLb} lb, help that stops at ${A().topAssistMph} mph, and ${usd0(A().listPriceUsd)} on Trek’s page, marked down to ${usd0(A().priceUsd)}. The Turbo Vado 2 5.0 IGH is a fast commuter: 90 Nm of torque, ${B().batteryWh} Wh, help up to ${B().topAssistMph} mph, a Gates belt, an Enviolo gear that shifts by itself and a rear radar, for ${usd0(B().listPriceUsd)}, marked down to ${usd0(B().priceUsd)}, and ${B().weightLb} lb. The question is less which bike is better than which roads you ride. At ${B().topAssistMph} mph you keep pace with city traffic, but ${nb((e) => e.class3OnPaths === 'no-unless-allowed')} jurisdictions keep class 3 bikes off shared paths unless the path’s owner opens them. At ${A().topAssistMph} mph and class 1, you may ride nearly everywhere a bicycle may. Figures read on ${h.date(A().readOn)} and ${h.date(B().readOn)}.`,
    faqs: () => [
      { q: 'Is the Specialized Turbo Vado 2 a class 3 e-bike?', a: `Specialized’s page says it helps “up to ${B().topAssistMph} mph”, the class 3 speed, but does not print the word. The label on the frame settles it. The Verve+ 2 is labeled class 1 by Trek, which keeps it clear of that question in every state.` },
      { q: 'Which needs less maintenance?', a: 'On paper the Vado 2 5.0 IGH: its carbon belt does not need oil and its gears are sealed inside the rear hub. The Verve+ 2 has a chain and an external derailleur, cheaper to replace and known to every bike shop. Over years of winter commuting the belt saves chains; on fair-weather rides the difference is small.' },
      { q: 'Is the Vado 2 worth its higher price?', a: `It depends on distance and speed. It has ${(B().batteryWh! / A().batteryWh! * 100 - 100).toFixed(0)}% more battery and ${B().topAssistMph! - A().topAssistMph!} mph more help. On a 12-mile road commute both count every day. On a 3-mile ride along a greenway, the Trek does the same trip for ${usd0(B().listPriceUsd! - A().listPriceUsd!)} less at regular prices.` },
    ],
    body: (h) => `
<h2>Time saved, honestly counted</h2>
<p>Ten miles at a steady 20 mph take 30 minutes; at 28 mph, a little over 21. Lights, turns and wind eat part of that, and few riders hold 28 mph, since the help is only there while you push hard. The gain is real on open roads and close to zero downtown. Work out your own route with the ${h.a('e-bike-vs-car-cost', 'commute calculator')}.</p>
<h2>Who may ride it</h2>
<p>If a son or daughter will borrow the bike, the class matters more than the price. A class 1 has no state minimum age in most of the country. Class 3 has one in ${nb((e) => e.class3MinAge !== null)} jurisdictions, and ${nb((e) => !!e.helmetClass3All)} require a helmet on it at any age. The ${h.a('class-3-e-bike', 'class 3 page')} covers both points.</p>
<h2>Weight and daily handling</h2>
<p>The Trek is ${(B().weightLb! - A().weightLb!).toFixed(0)} lb lighter and its low frame is easy to step through in work clothes or with a child seat behind. The Vado shown here has a step-over frame; Specialized also sells a step-through version of the 5.0. Neither maker publishes a maximum load for the rider alone, so heavier riders should ask the dealer.</p>
<h2>A fair test ride</h2>
<p>Ride both the same day on the same loop, with one hill and one stretch where you can hold your speed. On the Trek, notice what happens at 20 mph, when the help fades and you push the whole bike alone. On the Vado, try the automatic gear at a red light and on the climb. Then lift each one by the frame. Ten minutes answer more than any table here.</p>`,
  },
});
