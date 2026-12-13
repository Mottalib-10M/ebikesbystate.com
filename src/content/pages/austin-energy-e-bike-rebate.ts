import { defineGuide } from '../../lib/guide-types';
import { aide, usd0, lienAide, remise, tableApres } from '../../lib/blocs';
import { montant } from '../../lib/engine/aides';

const T = () => aide('tx-austin-energy');
const m1 = (p: number, iq = false) => montant(T(), p, iq)!;

export default defineGuide({
  id: 'austin-energy-e-bike-rebate', group: 'argent', order: 6,
  related: ['e-bike-rebates', 'etat-tx', 'cheap-electric-bike', 'e-bike-financing'],
  outil: { kind: 'aides', etat: 'TX' },
  en: {
    slug: 'austin-energy-e-bike-rebate', nav: 'Austin Energy rebate', card: 'The amount jumps at three prices: what your bike earns',
    title: 'Austin Energy E-Bike Rebate 2026: Amount by Bike Price',
    description: 'Austin Energy e-bike rebate in 2026: $200, $400 or $600 depending on the price with tax, up to $1,300 on CAP. Price bands, participating dealers, 60-day claim.',
    h1: 'Austin Energy e-bike rebate: how much your bike earns',
    intro: () => `The Austin Energy e-bike rebate pays ${usd0(m1(700))}, ${usd0(m1(1500))} or ${usd0(m1(2500))} back after you buy, depending on the price of the bike with tax. Customers in the utility’s assistance program get up to ${usd0(m1(2500, true))}. You have 60 days to claim it.`,
    resume: (h) => `Austin Energy, the city’s electric utility, refunds part of the price of an e-bike to its own customers under the name E-Ride. The amount follows the price with tax: nothing under ${usd0(500)}, ${usd0(m1(700))} up to ${usd0(999)}, ${usd0(m1(1500))} up to ${usd0(1999)}, and ${usd0(m1(2500))} from ${usd0(2000)}. Customers enrolled in the Customer Assistance Program, or CAP, receive ${usd0(m1(700, true))}, ${usd0(m1(1500, true))} or ${usd0(m1(2500, true))}. There is no draw and no approval before purchase, but the bike has to be new and bought from a dealer on the utility’s list, in Austin. You then apply online within 60 days, and a check is mailed six to eight weeks after approval. The page, read on ${h.date(T().readOn)}, was last updated in October 2025. It gives no closing date and warns that funds are limited and handed out in order of arrival. A phone call to the utility before buying tells you whether money is left.`,
    faqs: () => [
      { q: 'Is the Austin Energy e-bike rebate still available?', a: 'The official page still offers it and shows no closing notice, as read in December 2026. It also says funding is limited, first come, first served, and that a rebate is guaranteed only once the utility has approved the application. Call 512-494-9400 or write to pluginaustin@austinenergy.com before you spend the money.' },
      { q: 'Does sales tax count toward the price bands?', a: `Yes, the bands are set on the purchase price including tax. It matters near a limit. At Austin’s 8.25% sales tax, a bike listed at ${usd0(1850)} comes to about ${usd0(1850 * 1.0825)} and reaches the top band. The invoice total decides, so have the dealer show the tax and the full amount paid.` },
      { q: 'Can I buy the bike online and claim the rebate?', a: 'No, unless the seller is on the utility’s list. A participating dealer has to be an Austin Energy customer with a storefront in Austin, and its name must appear on your invoice. Direct-to-consumer brands count only through a local dealer that carries them.' },
      { q: 'How many Austin Energy rebates can one person get?', a: 'Three per fiscal year, which runs from October 1 to September 30, for any mix of e-bikes, scooters, mopeds or motorcycles. Each purchase has its own 60-day deadline. Companies buying 5 to 25 vehicles use a separate fleet schedule with its own conditions.' },
    ],
    body: (h) => `
<h2>Austin Energy e-bike rebate: the amounts</h2>
${h.table(['Price with tax', 'Any customer', 'CAP customer'], [['Under $500', 'Nothing', 'Nothing'], ...T().paliers!.map((p) => [p.max ? `${usd0(p.min)} to ${usd0(p.max)}` : `${usd0(p.min)} and up`, usd0(p.std), usd0(p.iq)])], `${lienAide(T(), 'Austin Energy, E-Ride rebate')}, read on ${h.date(T().readOn)}.`, ['l', 'r', 'r'])}
<h2>Why the price bands can change your choice</h2>
<p>The rebate goes up in steps, not in proportion. A bike that costs ${usd0(1999)} with tax earns ${usd0(m1(1999))}; one that costs ${usd0(2000)} earns ${usd0(m1(2000))}. So the dearer bike ends up ${usd0((1999 - m1(1999)) - (2000 - m1(2000)))} cheaper after the check arrives. For a CAP customer the step is bigger: ${usd0(m1(1999, true))} against ${usd0(m1(2000, true))}. Near a limit, adding the rack or the lock to the same invoice may tip the total over. The page speaks of the purchase price of the vehicle, so ask the utility whether accessories count before relying on that.</p>
<p>At the other end, the cheapest bikes get the largest share. ${usd0(m1(500))} on a ${usd0(500)} purchase is 40% of the price. ${usd0(m1(4000))} on a ${usd0(4000)} bike is 15%.</p>
<h2>What bikes on this site would cost</h2>
<p>The figures below use the maker’s price before tax, so a bike just under a limit may reach the next band once tax is added. They assume a listed Austin dealer sells the model at that price.</p>
${tableApres(h, [{ titre: 'After rebate', calc: remise('tx-austin-energy', false) }, { titre: 'After CAP rebate', calc: remise('tx-austin-energy', true) }], () => true, 'Before sales tax. The rebate comes as a check, so you pay the full price first.')}
<h2>Steps, in the right order</h2>
<ol><li>Check that your electricity bill comes from Austin Energy. Homes near the city limits may be served by another utility.</li><li>Look up the dealer list on the official page and confirm by phone that funds remain.</li><li>Buy the bike new. Keep the paid invoice, with the dealer’s name, the total and the model.</li><li>Get the maker’s specification sheet showing a motor and a battery; the application asks for it.</li><li>Apply online in one sitting, within 60 days. The form cannot be saved halfway.</li></ol>
<h2>Who qualifies for the higher amount</h2>
<p>The larger figures go to households already enrolled in CAP, the program that lowers utility bills for customers in certain public assistance programs. The e-bike page does not let you prove income separately. If you think you could enroll, ask the utility whether enrollment must come before the purchase or only before the claim. On a ${usd0(1800)} bike the difference between the two schedules is ${usd0(m1(1800, true) - m1(1800))}.</p>
<h2>Elsewhere in Texas, and after 2026</h2>
<p>We found no statewide e-bike rebate in Texas. San Antonio has run a program for lower-income residents, but its official page refused our reading, so we do not list it as active. Austin Energy has published nothing about a change on January 1, 2027; its fiscal year starts in October, not in January. The ${h.a('e-bike-rebates', 'full rebate list')} covers the other states, and the ${h.a('etat-tx', 'Texas e-bike rules')} tell you which class may use which path.</p>
<h2>Financing the weeks before the check</h2>
<p>Since the utility pays after the purchase, you need the whole price up front. If you borrow it, put the check toward the balance when it arrives. The ${h.a('e-bike-financing', 'payment calculator')} shows how much interest that saves.</p>`,
  },
});
