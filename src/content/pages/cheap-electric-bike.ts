import { defineGuide } from '../../lib/guide-types';
import { tableModeles, premier, nbModeles, usd0 } from '../../lib/blocs';
import { enOffre, tarif, parCategorie, nomModele, classeModele } from '../../lib/engine/modeles';
import { aide } from '../../lib/blocs';

const lot = () => parCategorie('cheap');
const bon = () => premier('cheap', (m) => m.priceUsd);
const grosse = () => premier('cheap', (m) => m.batteryWh, false);

export default defineGuide({
  id: 'cheap-electric-bike', group: 'velos', order: 2,
  related: ['e-bike-rebates', 'class-2-e-bike', 'e-bike-models-compared', 'electric-bike-for-adults'],
  outil: { kind: 'grille', categorie: 'cheap' },
  en: {
    slug: 'cheap-electric-bike', nav: 'Cheap e-bikes', card: 'Low-priced bikes, their real figures and the rebates that cut the price',
    title: 'Cheap Electric Bike 2026: Low-Priced Models, US Rebates',
    description: 'Cheap electric bikes in 2026: the lowest-priced models on their makers’ pages, battery and class compared, the rules they fall under, and rebates that help.',
    h1: 'Cheap electric bikes: what the low-priced models really offer',
    intro: () => `Cheap electric bikes start at ${bon() ? usd0(bon()!.priceUsd) : 'a few hundred dollars'} on their makers’ US pages, often at a sale price. Set your budget to see which bikes fit, then open one for its figures and its class.`,
    resume: (h) => `A low price usually buys a hub motor, a smaller battery and a heavier frame, not a lesser legal status: most cheap e-bikes are class 2, with a throttle and motor help to 20 mph, and many add a 28 mph pedal mode. ${lot().length ? `Among the ${lot().length} low-priced bikes on this site, ${bon() ? `the ${nomModele(bon()!)} lists the lowest price, ${usd0(bon()!.priceUsd)}${enOffre(bon()!) ? ` on sale, with a regular price of ${usd0(tarif(bon()!))}` : ''}` : ''}${grosse() ? `, and the ${nomModele(grosse()!)} the biggest battery, ${grosse()!.batteryWh} Wh` : ''}.` : ''} The cheapest way to buy is often a rebate: Washington pays ${usd0(aide('wa-wsdot').amountStandard)} to any resident and ${usd0(aide('wa-wsdot').amountIncomeQualified)} to income-qualified households, and some city programs cover most of the price of an entry-level bike. Before paying, check three lines of the spec sheet: battery watt-hours, continuous motor power, and UL 2849 certification, which some rebates require. Prices are the makers’, read on the dates shown, and move often.`,
    faqs: () => [
      { q: 'Is a cheap e-bike safe?', a: 'Price is not the test; certification is. UL 2849 certifies the electrical system of an e-bike, battery and charger included, and some rebate programs accept only certified bikes. A low-priced bike from a maker that publishes its certification is a safer buy than an uncertified one at any price.' },
      { q: 'Why are most cheap e-bikes class 2?', a: 'A hub motor with a throttle is the simplest and cheapest drive to build, and a throttle makes the bike class 2 at 20 mph. Many add a pedal mode to 28 mph, which takes them into class 3 territory and brings class 3 age and path rules where that mode is used.' },
      { q: 'Can I use a rebate on a cheap e-bike?', a: 'Yes, but check the program’s floor and caps. Austin Energy pays nothing under $500 and more as the price rises; Rhode Island and Ann Arbor cap the rebate at a share of the price; Connecticut capped the price itself. A rebate can also make a better bike cost the same as a cheap one.' },
      { q: 'How much battery do I need on a budget bike?', a: 'Start from your round trip, then compare batteries in watt-hours rather than range claims, which each maker measures in its own easy conditions. The battery page turns any pack and range into watt-hours per mile, so you can see which claims are optimistic before you choose.' },
    ],
    body: (h) => `
<h2>Cheap electric bikes on this site</h2>
${tableModeles(h, 'cheap', 'Maker figures and list prices, read on each product page.')}
<h2>Where the savings come from</h2>
<p>Makers reach a low price the same way: a hub motor rather than a mid-drive, a smaller battery, simpler components, and sales online without a dealer. None of that changes the legal class, which depends only on how the motor helps and where it stops. A cheap bike can be a perfectly legal class 2, and an expensive one can be an unlicensed moped if it is unlocked past 28 mph.</p>
<h2>What to check before you pay</h2>
<p>The continuous motor power, not the peak: above 750 W the bike is not an e-bike in most states. The class label and the top assisted speed. The battery in watt-hours, so two bikes can be compared on energy rather than on a range claim. The weight, which matters as soon as the bike has to go up stairs or onto a car rack. And whether a shop near you will service it.</p>
<h2>The rebate route</h2>
<p>Where a program is open, a rebate changes the math more than any discount: ${h.a('e-bike-rebates', 'the rebates page')} gives the amount for a given price. Income-qualified amounts reach four figures in several programs, enough to buy a mid-range bike for the price of a cheap one.</p>
<h2>Class and age for budget bikes</h2>
<p>${lot().filter((m) => classeModele(m).mixte).length} of the low-priced bikes here combine a throttle with a 28 mph pedal mode. For a teenage rider in a state with a class 3 age, keep the bike in its class 2 setting; the ${h.a('class-2-e-bike', 'class 2 page')} explains why.</p>
<h2>What a low price can cost later</h2>
<p>A battery is the part that ages, and a new one is not cheap: Addmotor lists its 48 V packs at $650 and $699, more than half the price of its M-81 bike. Before buying, look up the price of the spare pack on the maker’s site and check that it is in stock. A model without a spare battery listed is a bike with an end date. Do the same for the charger, the display and the tires: 20-inch fat tires are common, odd sizes are not. Keep the invoice and the serial number, since theft reports, rebates and warranty claims all ask for them. And set aside money for a good lock and a first tune-up, which shops often charge in full for bikes bought online.</p>
<p>One more check takes a minute: search the maker’s name with the word “recall” on the Consumer Product Safety Commission’s site, where battery and brake recalls are listed by model and date of sale.</p>`,
  },
});
