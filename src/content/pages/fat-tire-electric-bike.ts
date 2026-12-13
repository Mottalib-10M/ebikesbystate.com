import { defineGuide } from '../../lib/guide-types';
import { parCategorie, nomModele, classeModele } from '../../lib/engine/modeles';
import { tableModeles, usd0, nb } from '../../lib/blocs';

const L = () => parCategorie('fat-tire');

export default defineGuide({
  id: 'fat-tire-electric-bike', group: 'velos', order: 5,
  related: ['class-2-e-bike', 'electric-bike-for-adults', 'cheap-electric-bike', 'e-bike-models-compared'],
  outil: { kind: 'grille', categorie: 'fat-tire' },
  en: {
    slug: 'fat-tire-electric-bike', nav: 'Fat tire e-bikes', card: 'Weight, power, beaches and trails: the rules that follow fat tires',
    title: 'Fat Tire Electric Bike 2026: Models, Weight and US Rules',
    description: 'Fat tire electric bikes in 2026: popular models on maker figures, the weight and power of fat tires, and the trail, beach and class rules that apply by state.',
    h1: 'Fat tire electric bikes: figures, weight and where they may ride',
    intro: () => `Fat tire electric bikes run 4-inch tires for sand, snow and loose ground, and most are class 2 with a throttle. Compare the models here by price, weight and class.`,
    resume: (h) => `Wide tires make a bike stable on soft ground and comfortable on rough roads, and they make it heavy: the fat-tire bikes on this site weigh ${L().filter((m) => m.weightLb).map((m) => `${m.weightLb} lb (${nomModele(m)})`).join(', ')} on their makers’ pages. Most are sold with a throttle and a ${h.P.federal.watts} W motor, which keeps them in class 2 as long as motor help stops at 20 mph. Prices run from ${usd0(Math.min(...L().map((m) => m.priceUsd!)))} to ${usd0(Math.max(...L().map((m) => m.priceUsd!)))}. The rules that catch fat-tire riders are about places rather than the bike: some trail managers open dirt trails to class 1 only, and Washington’s statute closes natural-surface trails to e-bikes unless the managing agency allows them, and beaches and dunes are usually governed by local or state park rules. Florida’s statute, for instance, lets a city, county or state agency restrict e-bikes on beaches and dunes. Figures read on ${h.date(h.P.retrieved_at)}.`,
    faqs: () => [
      { q: 'Are fat tire e-bikes street legal?', a: `Yes, when they stay inside a class: motor within the state’s ceiling (${nb((e) => e.maxWatts === 750)} jurisdictions write 750 W) and help that stops at 20 mph with a throttle, or 28 mph pedal-only for class 3. Fat-tire bikes sold with a higher “off-road” power or speed are mopeds or motorcycles on public roads.` },
      { q: 'Can I ride a fat tire e-bike on the beach?', a: 'Only where the beach’s owner allows it. State e-bike law rarely settles beaches; Florida’s, for example, lets local governments and state agencies restrict e-bikes on beaches and dunes. Check the rules posted by the city, county or park before riding on sand.' },
      { q: 'Why are fat tire e-bikes so heavy?', a: 'Wide rims and tires, a sturdy frame and a large battery add up. On this site the fat-tire bikes weigh from ${Math.min(...L().filter((m) => m.weightLb).map((m) => m.weightLb!))} to ${Math.max(...L().filter((m) => m.weightLb).map((m) => m.weightLb!))} lb on their makers’ pages, the trike being the heaviest. That weight matters for car racks, stairs and pushing the bike with a flat battery.' },
      { q: 'Is a fat tire trike an e-bike under the law?', a: 'Most state definitions cover two- or three-wheeled bikes with pedals and a motor within the limits, so an electric trike can be an e-bike. Check your state’s definition in the checker; a few states define an e-bike with two wheels only.' },
    ],
    body: (h) => `
<h2>Fat tire electric bikes on this site</h2>
${tableModeles(h, 'fat-tire', 'Maker figures and prices, read on each US product page.')}
<h2>Class: what keeps a fat tire bike an e-bike</h2>
<p>${L().map((m) => { const c = classeModele(m); return `The ${h.a(`modele-${m.slug}`, nomModele(m))} is ${c.classe ? `class ${c.classe}${c.mixte ? ' with a class 3 mode' : ''} on its maker’s page` : 'sold without a published class'}`; }).join('. ')}. Fat-tire bikes are where unlocked “off-road” modes are most often sold; a mode that pushes the motor past ${h.P.federal.watts} W or the throttle past 20 mph turns the bike into a moped in most states.</p>
<h2>Trails, beaches and snow</h2>
<p>Fat tires invite riding off pavement, and that is where the rules are local. Some trail systems limit natural-surface trails to class 1, which excludes throttle bikes. Beach access is set by cities, counties and park agencies. Snow riding on groomed trails follows the trail manager’s winter rules. The state checker gives the state’s path rule; the sign at the trailhead gives the rest.</p>
<h2>Weight, range and the battery</h2>
<p>Wide tires take more energy to roll, so the range claim matters less than the battery in watt-hours. The ${h.a('e-bike-battery', 'battery page')} turns each claim into watt-hours per mile, which shows how much each maker assumes.</p>
<h2>Tire width, pressure and what they do to a ride</h2>
<p>A fat tire is usually four inches wide, sometimes a little under. Its strength is low pressure: at 8 to 15 psi it spreads over sand or snow instead of cutting in, and it hides potholes on a bike without a rear suspension. On pavement the same tire wants more air, near the top of the range printed on its side, or the bike feels slow and the battery drains. Buy a small gauge and a pump that reads low pressures; a car gauge starts too high to be useful.</p>
<p>Three-inch tires, common on utility bikes, are a compromise: easier to push on the road, less able on loose sand. If you never leave pavement, you pay for the wide tire in weight, noise and price of replacement without using it.</p>
<h2>Getting it home, and up the stairs</h2>
<p>Check the weight line before the motor line. Fat-tire bikes often pass 70 lb, above the limit of many hitch racks per bike, and the wheels may not fit the trays, which are made for tires up to three inches. Ask the rack maker for both figures. In an apartment, a ramp, a ground-floor room or a garage is close to a requirement. Taking the battery off saves ten pounds or so, and it lets you charge indoors while the bike stays below.</p>
<p>Tubes deserve a thought too. A puncture in a wide rear tire with a hub motor means unplugging a cable and loosening large axle nuts, a job for a stand and two wrenches. Sealant in the tubes and a liner under the tire cost little and spare you most of it.</p>`,
  },
});
