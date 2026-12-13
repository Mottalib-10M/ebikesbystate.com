import { defineGuide } from '../../lib/guide-types';
import { aide, usd0, lienAide, statut, tarifAide, remise, tableApres } from '../../lib/blocs';

const K = () => aide('ca-carb-ebip');
const A = () => aide('ca-ava');
const O = () => aide('ca-contra-costa');
const P = () => aide('ca-pasadena');

export default defineGuide({
  id: 'california-e-bike-incentive', group: 'argent', order: 5,
  related: ['e-bike-rebates', 'etat-ca', 'e-bike-financing', 'cheap-electric-bike'],
  outil: { kind: 'aides', etat: 'CA' },
  en: {
    slug: 'california-e-bike-incentive', nav: 'California incentive', card: 'The state project is over; the local programs still paying in December 2026',
    title: 'California E-Bike Incentive 2026: Closed, What Still Pays',
    description: 'The California e-bike incentive project ended in December 2025. See the local programs still paying in December 2026, from Alameda County to Pasadena.',
    h1: 'California e-bike incentive: the state project has ended, local ones remain',
    intro: () => `The California e-bike incentive project is closed: the Air Resources Board ended it in December 2025 and takes no more applications. A few counties and utilities still pay, from ${usd0(O().amountStandard)} to ${usd0(A().amountIncomeQualified! + A().amountCargoExtra!)}, depending on where you live.`,
    resume: (h) => `The statewide program gave vouchers of up to ${usd0(K().amountIncomeQualified)} to lower-income Californians. The California Air Resources Board says it began in December 2022, ended in December 2025 and funded 2,246 e-bikes. Its budget had been set at $31 million, but a 2025 law moved $18 million of that to a program for cars. No new statewide round is announced on the Board’s page, read on ${h.date(K().readOn)}. Money is still available locally. Ava Community Energy draws winners every month in Alameda County, and among its customers in San Joaquin County, with ${usd0(A().amountStandard)} for a standard bike and ${usd0(A().amountStandard! + A().amountCargoExtra!)} for a cargo bike, more for households in bill assistance programs. Contra Costa County pays ${usd0(O().amountStandard)} or ${usd0(O().amountIncomeQualified)} after purchase. Pasadena’s utility now reserves its rebate, up to ${usd0(P().amountIncomeQualified)}, for income-qualified customers. San Francisco’s public power utility announces a lottery whose date we could not confirm. Outside those areas, we found no open program on an official page.`,
    faqs: (h) => [
      { q: 'Will California reopen its e-bike incentive in 2027?', a: `Nothing on the Air Resources Board’s page says so as of ${h.date(K().readOn)}. It describes the project as concluded, with all the remaining money committed. A new round would need new funding. The Board offers email updates on its clean transportation incentives, which is the safest way to hear of one, since shop pages often keep announcing the old program.` },
      { q: 'I live in Los Angeles. Is there an e-bike rebate for me?', a: 'We found none open to the whole city on an official page in December 2026. Pasadena pays customers of its own utility, and only those in an income-qualified bill program. Santa Monica’s voucher program is over. Ask your electric utility directly: several city utilities run small rebates that open and close during the year.' },
      { q: 'Do I have to buy before or after applying?', a: 'It depends on the program, and getting it wrong costs you the money. With Ava you must be drawn first, then use the code at a participating shop within 60 days. In Contra Costa and Pasadena you buy first, then send the receipt, the serial number and proof of address. Contra Costa gives you six months.' },
      { q: 'Are there limits on the type of e-bike?', a: 'Yes. Contra Costa and Pasadena take new class 1, 2 and 3 bikes, with a motor of 750 W at most in Contra Costa and under 750 W in Pasadena. Ava works from its own list of eligible models, sorted into standard, cargo and adaptive. Contra Costa also accepts a new conversion kit, and says that electric motorcycles without working pedals do not qualify.' },
    ],
    body: (h) => `
<h2>California e-bike incentive: every program, with its status</h2>
${h.table(['Program', 'Where', 'Status', 'Standard', 'Income-qualified'], ['ca-ava', 'ca-contra-costa', 'ca-pasadena', 'ca-sfpuc', 'ca-carb-ebip', 'ca-santa-monica'].map(aide).map((a) => [lienAide(a), a.area ?? 'Statewide', statut(a), tarifAide(a.amountStandard), tarifAide(a.amountIncomeQualified)]), `Official pages read on ${h.date(A().readOn)} for the three open programs and the state project, the day before for San Francisco and Santa Monica.`)}
<h2>Ava Bike Electric: a draw every month</h2>
<p>Ava is the public electricity supplier of Alameda County and parts of San Joaquin County. Any Alameda County resident aged 18 or older can enter, even without being an Ava customer. The next draw is December 22, 2026, then the fourth Tuesday of each month. If you are not picked, you stay in for the next two. The code is worth ${usd0(A().amountStandard)} on a standard bike and ${usd0(A().amountStandard! + A().amountCargoExtra!)} on a cargo or adaptive one. Households enrolled in CARE, FERA or the Energy Assistance Program get ${usd0(A().amountIncomeQualified)} and ${usd0(A().amountIncomeQualified! + A().amountCargoExtra!)}, plus ${usd0(250)} for a helmet, locks and lights.</p>
<h2>Contra Costa: smaller, but no draw</h2>
<p>511 Contra Costa pays in the order applications arrive, as long as money remains. You have to be an adult living in the county, and the bike must have been bought within the last six months. The smaller amount has no income test. The larger one is for households at or under 400% of the federal poverty level, which is ${usd0(63840)} for one person and ${usd0(132000)} for four, a limit many middle-income families meet. The program counts online purchases if the bike was delivered in the county and California sales tax shows on the receipt. Checks are mailed within 30 days of approval.</p>
<h2>Pasadena: income-qualified customers only</h2>
<p>Pasadena Water and Power closed general applications on September 1, 2026, because the standard funds for the fiscal year were used up. Customers in one of its bill assistance programs can still receive up to ${usd0(P().amountIncomeQualified)}, never more than the price of the bike, for a purchase at a shop inside the city. There is a limit of two rebates per account.</p>
<h2>Net prices with the two programs open to all incomes</h2>
<p>These are the prices on this site after the standard amounts. The Ava column assumes you were drawn and the model is on Ava’s list; the Contra Costa column assumes funds remain on the day you apply.</p>
${tableApres(h, [{ titre: 'After Ava', calc: remise('ca-ava', false) }, { titre: 'After Contra Costa', calc: remise('ca-contra-costa', false) }], (m) => (m.motorW ?? 0) <= 750, 'Before sales tax. Cargo bikes take Ava’s cargo amount; the program decides which models count as cargo.')}
<h2>Can you add them together?</h2>
<p>A county rebate and a utility rebate cover different places, so few people could ask for two. Contra Costa says its winners cannot receive other e-bike money from the same county transportation authority. None of the pages we read promises that its amount can be added to another agency’s. Ask in writing before you count on two.</p>
<h2>Without a rebate</h2>
<p>If your area has nothing, the choice is between a lower price and time. The ${h.a('cheap-electric-bike', 'bikes under $2,000')} show what is sold today with a class label. The ${h.a('e-bike-financing', 'payment calculator')} gives the cost of spreading the price. And before buying a fast bike, read the ${h.a('etat-ca', 'California e-bike rules')}: class 3 has its own age, helmet and path limits there.</p>`,
  },
});
