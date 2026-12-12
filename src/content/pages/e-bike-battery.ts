import { defineGuide } from '../../lib/guide-types';
import { MODELES, nomModele, whParMile } from '../../lib/engine/modeles';
import { coutCharge } from '../../lib/engine/couts';
import { P } from '../../lib/engine/params';

const avec = () => MODELES.filter((m) => m.batteryWh).sort((a, b) => (b.batteryWh ?? 0) - (a.batteryWh ?? 0));
const ch = (wh: number) => `${(coutCharge(wh, P.electricite.centsKwh) * 100).toFixed(1)}¢`;

export default defineGuide({
  id: 'e-bike-battery', group: 'argent', order: 3,
  related: ['e-bike-vs-car-cost', 'e-bike-models-compared', 'electric-cargo-bike', 'home'],
  outil: { kind: 'batterie' },
  sources: ['eia_epm'],
  en: {
    slug: 'e-bike-battery', nav: 'E-bike battery', card: 'Watt-hours, range claims and the cost of a charge',
    title: 'E-Bike Battery 2026: Wh, Range and Cost per Charge (US)',
    description: 'E-bike battery explained for 2026: watt-hours from volts and amp-hours, what the range claim means, the cost of a full charge at U.S. prices, and the batteries of popular bikes.',
    h1: 'E-bike battery: capacity, range and what a charge costs',
    intro: (h) => `An e-bike battery is sized in watt-hours: a 500 Wh pack holds half a kilowatt-hour, about ${ch(500)} of electricity at the U.S. home average of ${h.P.electricite.centsKwh}¢ per kWh. Pick a bike or type your battery.`,
    resume: (h) => { const a = avec(); const lo = a[a.length - 1]; const hi = a[0]; return `Watt-hours (Wh) are the one battery figure that compares bikes fairly: volts times amp-hours, so a 48 V, 14 Ah pack is 672 Wh. Range claims are less comparable, because each maker measures them at its own assist level, rider weight and terrain, often the lowest assist on flat ground. Among the bikes on this site, batteries go from ${lo ? `${lo.batteryWh} Wh on the ${nomModele(lo)}` : 'small packs'} to ${hi ? `${hi.batteryWh} Wh on the ${nomModele(hi)}` : 'large ones'}. Charging is cheap whatever the size: at the U.S. home average of ${h.P.electricite.centsKwh} cents per kWh (${h.P.electricite.periode}, EIA), a full charge of a 500 Wh pack costs about ${ch(500)} and a 1,000 Wh pack about ${ch(1000)}, plus some loss in the charger. A replacement battery is the expensive part, which is why storage and charging habits matter more than the electricity bill.`; },
    faqs: () => [
      { q: 'How do I find my battery’s watt-hours?', a: 'Look at the label on the pack: it gives volts (V) and amp-hours (Ah). Multiply them: 36 V × 13 Ah = 468 Wh, 52 V × 20 Ah = 1,040 Wh. Some makers print the Wh directly. The figure is what the tool needs to price a charge.' },
      { q: 'Why do I get less range than the maker says?', a: 'Range claims are set by each maker under its own conditions, usually the lowest assist level, a light rider and flat roads. Throttle use, high assist, hills, wind, cold weather and low tire pressure all raise the energy used per mile. Dividing the battery by the range you actually get tells you your own consumption.' },
      { q: 'Can I put a bigger battery on my e-bike?', a: 'Only one the maker approves for that bike. A pack with a different voltage can damage the motor controller, and an uncertified battery is a fire risk. A higher-capacity pack of the same voltage, sold by the maker for your model, adds range without changing the bike’s class, which is set by the motor and speed, not the battery.' },
      { q: 'Does battery size change the legal class of my e-bike?', a: 'No. Classes depend on how the motor helps (pedal only or throttle) and the speed where help stops, 20 or 28 mph, plus a motor power ceiling, usually 750 W. A 1,000 Wh battery on a 500 W class 1 bike keeps it class 1.' },
    ],
    body: (h) => `
<h2>Batteries of the bikes on this site</h2>
${h.table(['Bike', 'Battery', 'Claimed range', 'Wh per mile at that range', 'One full charge'], avec().map((m) => [h.a(`modele-${m.slug}`, `${m.brand} ${m.model}`), `${m.batteryWh} Wh`, m.rangeMi ? `${m.rangeMi} mi` : 'not given', whParMile(m) ? whParMile(m)!.toFixed(1) : '–', ch(m.batteryWh!)]), `Maker figures read on each product page; electricity at ${h.P.electricite.centsKwh}¢ per kWh (EIA, ${h.P.electricite.periode}).`, ['l', 'r', 'r', 'r', 'r'])}
<h2>Volts, amp-hours and watt-hours</h2>
<p>Volts are the pressure, amp-hours the size of the tank, watt-hours the energy the tank holds. Two packs can have the same amp-hours and very different energy: 14 Ah at 36 V is 504 Wh, at 52 V it is 728 Wh. That is why comparing bikes on amp-hours alone, as some listings do, misleads.</p>
<h2>Range: how to read a claim</h2>
<p>A range claim is the battery divided by an assumed consumption. A maker that quotes “up to 60 miles” for a 500 Wh pack assumes about 8 Wh per mile, which only light assist on flat ground delivers. In daily riding with a throttle or high assist, consumption is much higher, and the real range much shorter. The table above shows each claim turned into watt-hours per mile, so the optimism of each maker is visible.</p>
<h2>Charging cost against everything else</h2>
<p>A charge costs cents. Over a year of daily commuting the electricity stays in the tens of dollars, as the ${h.a('e-bike-vs-car-cost', 'commute calculator')} shows. A replacement pack costs far more than years of charging. Lithium-ion packs age with cycles and heat: storing the bike in a cool place, not leaving it fully charged for weeks, and using the maker’s charger are what make the pack last.</p>
<h2>Safety and certification</h2>
<p>Some rebate programs only accept bikes certified to UL 2849, the U.S. standard for the electrical system of an e-bike, battery included: Ann Arbor’s rebate requires it and Connecticut’s did. Look for the certification on the spec sheet before buying, and never charge a damaged or swollen pack.</p>`,
  },
});
