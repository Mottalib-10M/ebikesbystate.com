import { defineGuide, type Helpers } from '../../lib/guide-types';
import { aide, nom, usd0, ouverts, clos, statut, tarifAide, lienAide } from '../../lib/blocs';
import { AIDES, actif, standardAu, type Aide } from '../../lib/engine/aides';
import { dateLongue } from '../../lib/helpers';

/** Last reading day of the programs, and the dated conditions of one program in a sentence. */
const LU = AIDES.map((a) => a.readOn).sort().at(-1)!;
const conditions = (a: Aide) => [a.statusDetail, a.incomeRule ? `Higher amount: ${a.incomeRule.charAt(0).toLowerCase()}${a.incomeRule.slice(1)}.` : null, a.eligibility.length ? `For: ${a.eligibility.join('; ')}.` : null].filter(Boolean).join(' ');
const PAGE: Record<string, string> = { 'co-tax-credit': 'colorado-e-bike-rebate', 'co-ceo-rebate': 'colorado-e-bike-rebate', 'co-denver': 'denver-e-bike-rebate', 'wa-wsdot': 'washington-e-bike-rebate', 'ca-carb-ebip': 'california-e-bike-incentive', 'ca-ava': 'california-e-bike-incentive', 'tx-austin-energy': 'austin-energy-e-bike-rebate' };
const tableau = (h: Helpers, l: Aide[]) => h.table(['Program', 'Where', 'Status', 'Standard', 'Income-qualified', 'Dates and conditions', 'Read on'], l.map((a) => [`${lienAide(a)}${PAGE[a.id] ? `<br>${h.a(PAGE[a.id], 'Details')}` : ''}`, a.area ?? nom(a.state), statut(a), tarifAide(standardAu(a)), tarifAide(a.amountIncomeQualified), conditions(a), dateLongue(a.readOn)]), 'The program name opens the official page. A dash: the program has no amount for that tier, or does not publish it.');
const wa = () => aide('wa-wsdot');
const co = () => aide('co-tax-credit');
const coR = () => aide('co-ceo-rebate');
const ri = () => aide('ri-oer');
const aus = () => aide('tx-austin-energy');

export default defineGuide({
  id: 'e-bike-rebates', group: 'argent', order: 1,
  related: ['colorado-e-bike-rebate', 'washington-e-bike-rebate', 'california-e-bike-incentive', 'denver-e-bike-rebate', 'austin-energy-e-bike-rebate', 'e-bike-financing'],
  sources: ['irs_30d'],
  outil: { kind: 'aides' },
  en: {
    slug: 'e-bike-rebates', nav: 'E-bike rebates', card: 'Open, waitlisted and closed programs, with the amount for your bike',
    title: 'E-Bike Rebates 2026: State and City Programs Open Now',
    description: 'E-bike rebates in December 2026: which state, city and utility programs are open, waitlisted or closed, and the amount for your bike, read on official pages.',
    h1: 'E-bike rebates in 2026: which programs are open, and how much',
    intro: () => `E-bike rebates exist in a handful of states and cities, not nationwide: ${ouverts().length} programs were open, waitlisted or announced on ${dateLongue(LU)}. Choose your state to see the amount for your bike.`,
    resume: (h) => `There is no federal e-bike rebate or tax credit in force: bills to create one have died in committee. The money comes from states, cities and public utilities, and it comes in rounds. Washington’s program pays ${usd0(wa().amountStandard)}, or ${usd0(wa().amountIncomeQualified)} to households at or under 80% of the county median, until ${dateLongue(wa().closes!)}. Colorado takes ${usd0(co().amountStandard)} off the price at the register for any resident in 2026, rising on January 1, 2027, and adds an income-qualified voucher of ${usd0(coR().amountIncomeQualified)} through one-week windows. Rhode Island refunds ${usd0(ri().amountStandard)} or ${usd0(ri().amountIncomeQualified)}, within a share of the price. Austin Energy pays by price band, up to ${usd0(aus().amountIncomeQualified)}. ${clos().length} programs on our list have closed, California’s statewide project among them, even though some shop pages still advertise them. The checker gives the amount for your price and household from the official rules, read on ${h.date(h.P.retrieved_at)} or the day after.`,
    faqs: () => [
      { q: 'Is there a federal tax credit for buying an e-bike?', a: 'No. The E-BIKE Act of the 118th Congress, which proposed a 30% credit, died at the end of 2024 without a vote. A similar credit was filed again in the 119th Congress inside a larger bill, but it has only been referred to committee. Any program you can use today is run by a state, a city or a public utility.' },
      { q: 'Can I combine a state rebate and a city rebate?', a: `Only where both official pages say so. Colorado’s point-of-sale tax credit can be combined with the state’s income-qualified voucher and with Denver’s voucher, but Denver caps all public help at ${aide('co-denver').combineCap}% of the bike’s price. The state voucher and Denver’s voucher cannot both go on the same bike, and the state voucher is used only after you are selected. Elsewhere, read the program’s rules before you count two amounts.` },
      { q: 'Do I have to apply before buying the bike?', a: 'For most vouchers, yes: you are approved or drawn in a lottery, then you buy at a participating shop within a set number of days. Refund programs, such as Rhode Island’s or Austin Energy’s, pay after the purchase but set a deadline for the claim, 180 and 60 days respectively. A bike bought before approval is usually not covered.' },
      { q: 'Why does the amount depend on my income?', a: 'Most programs keep their largest amount for households under a share of the area median income, typically 60% or 80%, or for people enrolled in programs such as SNAP or Medicaid. The standard amount, when there is one, goes to any resident. The checker shows the standard amount unless you say your household qualifies.' },
      { q: 'Does an e-bike rebate count as taxable income?', a: 'It depends on how the program is set up, and the program says so. Minnesota’s rebate certificates came with a 1099-MISC; a point-of-sale discount like Colorado’s is a credit claimed by the retailer. Ask the program or a tax preparer before filing; this site gives no tax advice.' },
      { q: 'My state is not on the list. Is there really nothing?', a: 'Not at the state level on the reading date, as far as official pages show. Check your city and your electric utility: several programs are run locally, such as Austin Energy, Minnesota Power, Burlington Electric or the cities of Ann Arbor and Bentonville. Colorado, New Orleans and Charlottesville have rounds announced for early 2027.' },
    ],
    body: (h) => `
<h2>Federal e-bike tax credit: none in force</h2>
<p>There is no federal tax credit, rebate or deduction for buying an e-bike in December 2026. The bill known as the E-BIKE Act, which proposed 30% of the price up to ${usd0(1500)}, expired with the Congress that ended on January 3, 2025, and the version filed since has only been referred to committee. The IRS clean vehicle credit was for cars, and it ended for vehicles acquired after September 30, 2025 (${h.src('irs_30d', 'IRS')}). A shop that promises “a federal e-bike credit” is mistaken or is talking about a bill. The old tax-free bicycle commuting benefit from employers is gone too for tax years after 2025; the ${h.a('e-bike-financing', 'financing page')} gives the source.</p>
<h2>E-bike rebates from states</h2>
${tableau(h, AIDES.filter((a) => a.level === 'state' && actif(a)))}
<h2>City and county programs</h2>
${tableau(h, AIDES.filter((a) => (a.level === 'city' || a.level === 'county') && actif(a)))}
<h2>Electric utility programs</h2>
<p>These pay only the customers of the utility named, so look at your electricity bill first.</p>
${tableau(h, AIDES.filter((a) => a.level === 'utility' && actif(a)))}
<h2>Adding two programs together</h2>
<p>Four cases are written down. Colorado’s discount and Denver’s voucher add up, to ${aide('co-denver').combineCap}% of the price at most. Colorado’s discount and the state voucher add up if the shop takes part in both. The state voucher and a local voucher do not go on the same bike. Minnesota Power’s offer cannot be joined to its other rebates. Everywhere else, the pages we read are silent: ask the program in writing before you count on two amounts.</p>
<h2>What changes on January 1, 2027</h2>
<ul><li>Colorado’s discount goes from ${usd0(co().amountStandard)} to ${usd0(co().hausse!.montant)} (${lienAide(co(), 'Colorado Energy Office')}).</li><li>Minnesota Power, Rochester Public Utilities and Burlington Electric pay for purchases made by December 31, 2026. Their 2027 offers were not yet published as of ${dateLongue(LU)}.</li><li>Bentonville’s sign-up runs to the end of 2026, with nothing published for 2027.</li><li>Washington’s round continues until ${dateLongue(wa().closes!)}.</li><li>Denver and Portland have claimed or awarded their 2026 money; Portland carries its applicants over to the 2027 lotteries.</li></ul>
<h2>How the programs pay</h2>
<p>Three mechanisms cover nearly every case. A <strong>point-of-sale discount</strong> comes off the price at a participating shop: Colorado’s tax credit works this way, and the retailer claims the credit from the state. A <strong>voucher</strong> is issued to you first, after an application or a lottery, then spent at a participating shop within a deadline: Washington, Denver, Portland and New Orleans use vouchers or codes. A <strong>refund</strong> is paid after you buy: Rhode Island, Austin Energy, Ann Arbor and Hawaii pay this way, on proof of purchase sent within a set time.</p>
<p>The mechanism matters for timing. With a voucher, the money is there before you pay; with a refund, you pay the full price and wait for a check, six to eight weeks in Ann Arbor’s case. Buying before being approved for a voucher program usually voids the claim.</p>
<h2>Amounts that change with the price</h2>
<p>Several programs cap the rebate at a share of the price. Rhode Island pays the smaller of ${usd0(ri().amountStandard)} and ${ri().pctCap}% of the price, or ${usd0(ri().amountIncomeQualified)} and ${ri().pctCapIQ}% for income-qualified buyers. Ann Arbor pays half the price up to its two caps. Austin Energy sets its amount by price band: nothing under ${usd0(aus().paliers![0].min)}, then ${aus().paliers!.map((p) => `${usd0(p.std)}${p.max ? ` from ${usd0(p.min)} to ${usd0(p.max)}` : ` from ${usd0(p.min)}`}`).join(', ')}, more for customers enrolled in its assistance program. The checker applies each rule to the price you type.</p>
<h2>Closed or paused programs, some still advertised</h2>
${tableau(h, clos())}
<p>California’s statewide E-Bike Incentive Project ended in December 2025, Connecticut’s CHEAPR e-bike vouchers have had no round since October 2024, Minnesota’s rebate certificates are all allocated, and Massachusetts says its 2025 statewide program will not reopen in 2026. Shop pages written while they ran are still online; the official pages are the only safe reference.</p>
<h2>Before you buy</h2>
<ol><li>Read the program page for the bike rules: many exclude conversion kits or used bikes, some require a UL 2849 certified bike, some cap the motor at 750 W, and New Orleans takes only class 1 and class 2.</li><li>Check the shop is on the participating list.</li><li>Keep the dated receipt and the serial number: refunds ask for both.</li><li>Look up the rules of the road for your class and age: the ${h.a('home', 'state rules checker')} gives them.</li></ol>`,
  },
});
