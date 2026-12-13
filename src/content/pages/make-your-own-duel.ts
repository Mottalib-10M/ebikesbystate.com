import { defineGuide } from '../../lib/guide-types';
import { MODELES, classeModele } from '../../lib/engine/modeles';

const avec = (f: (m: (typeof MODELES)[number]) => unknown) => MODELES.filter((m) => f(m) !== null).length;

export default defineGuide({
  id: 'make-your-own-duel', group: 'outils', order: 3,
  related: ['e-bike-models-compared', 'e-bike-law-checker', 'e-bike-battery', 'cheap-electric-bike'],
  outil: { kind: 'duel' },
  en: {
    slug: 'compare-e-bikes', nav: 'Make your own duel', card: 'Any two bikes side by side, with a verdict drawn from the figures',
    title: 'Compare E-Bikes 2026: Any Two Models, Specs Side by Side',
    description: 'Compare e-bikes two at a time: price, class, battery, weight, load and claimed range from the makers’ US pages, with a verdict that only uses published figures.',
    h1: 'Compare e-bikes: make your own duel',
    intro: () => `Pick any two of the ${MODELES.length} bikes on this site. The table, the verdict and the “for whom” change at once.`,
    resume: () => `This tool puts two electric bikes next to each other on what their makers publish on their US pages, and on nothing else. Four criteria can decide a point: the price, the weight, the battery in watt-hours and the maximum load. A point is given only when both makers publish the figure; otherwise the line reads “not published” and the criterion is left open. That happens often: of the ${MODELES.length} bikes here, ${avec((m) => m.weightLb)} have a published weight, ${avec((m) => m.batteryWh)} a battery in watt-hours and ${avec((m) => m.payloadLb)} a maximum load. Claimed range is shown but never decides, because each maker measures it in its own way. The last line of the verdict is the legal one: the class of each bike, and what it changes in the states. ${MODELES.filter((m) => classeModele(m).inconnu).length} of the bikes have no class on their maker’s page, and the verdict then says to read the frame label.`,
    faqs: () => [
      { q: 'Why is there no overall winner?', a: 'Because the winner depends on what you need. A lighter bike wins for a third-floor apartment and loses to a heavier one that carries two children. The tool says who leads on each count and by how much, and leaves the weighting to you.' },
      { q: 'Why does range not decide a point?', a: 'Makers set their own test: rider weight, speed, assist level and terrain differ from one page to the next. Watt-hours are a physical quantity, so they compare fairly. Divide them by the claimed miles to see how generous a range claim is.' },
      { q: 'Can I share a duel?', a: 'Yes. The two bikes are written in the address of the page. Copy the address and the person who opens it sees the same pair. Nothing is stored on our side and nothing is sent to us: the choice lives in the link alone.' },
      { q: 'What does “Class 2/3” mean?', a: 'A bike with a throttle that can also help you pedal up to 28 mph. Ridden with help limited to 20 mph it follows class 2 rules; with the faster mode on, class 3 rules apply, including the minimum age and path limits many states set.' },
    ],
    body: (h) => `
<h2>Compare e-bikes in the right order</h2>
<p>Start with the class, because it can rule a bike out before price matters: a teenager may be barred from a class 3, and some trails accept class 1 only. The ${h.a('e-bike-law-checker', 'law checker')} settles that for your state. Then look at weight if the bike has to be lifted, at load if it has to carry, and at watt-hours if you ride far.</p>
<h2>What the price line does not include</h2>
<p>The price is the one on the maker’s US page on the reading date, before tax, shipping, assembly and accessories. Racks, child seats and second batteries can add a lot to a cargo bike. A ${h.a('e-bike-rebates', 'rebate')} can also reverse the order of two prices, since some programs pay more for cargo bikes or set a price cap.</p>
<h2>Where the figures come from</h2>
<p>Each bike’s figures were read on its maker’s US page, linked from its sheet or its card. When a page contradicts itself we keep the figure out and say so. The ${h.a('method', 'method page')} gives the rules we follow.</p>`,
  },
});
