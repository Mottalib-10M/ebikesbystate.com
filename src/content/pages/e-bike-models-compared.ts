import { defineGuide } from '../../lib/guide-types';
import { tableModeles, premier, usd0 } from '../../lib/blocs';
import { MODELES, nomModele, classeModele } from '../../lib/engine/modeles';

const prix = () => MODELES.map((m) => m.priceUsd!).sort((a, b) => a - b);
const parClasse = (k: number) => MODELES.filter((m) => classeModele(m).classe === k);
const inconnus = () => MODELES.filter((m) => classeModele(m).inconnu);

export default defineGuide({
  id: 'e-bike-models-compared', group: 'velos', order: 1,
  related: ['cheap-electric-bike', 'electric-bike-for-adults', 'e-bike-classes', 'e-bike-battery'],
  outil: { kind: 'grille' },
  en: {
    slug: 'e-bike-models-compared', nav: 'All bikes compared', card: 'Every bike on the site, its figures and its class in your state',
    title: 'Best Electric Bike 2026: Popular Models Compared on Figures',
    description: 'Best electric bike for you in 2026: popular US models compared on maker figures (price, battery, motor, weight) and checked against your state’s class rules.',
    h1: 'Popular electric bikes compared on their makers’ figures',
    intro: () => `The best electric bike is the one your state lets you ride where you need to go. ${MODELES.length} popular models, from ${usd0(prix()[0])} to ${usd0(prix()[prix().length - 1])}, to sort by price, weight, battery or claimed range.`,
    resume: (h) => `We do not rank bikes on opinion: no test rides, no stars, no paid placement. What we compare is what each maker publishes on its US product page, read on ${h.date(h.P.retrieved_at)}: the price, the motor’s continuous power, the battery in watt-hours, the claimed range, the weight and the class. Those figures already answer most questions. The class tells you where you may ride and from what age; the watt-hours tell you more about range than the range claim; the weight tells you whether the bike will go up the stairs. ${parClasse(2).length} of the ${MODELES.length} bikes are sold as class 2, ${parClasse(1).length} as class 1, ${MODELES.filter((m) => classeModele(m).mixte).length} can switch to class 3, and for ${inconnus().length} the maker’s page does not give the class at all, so the label on the frame decides. The most searched bikes have a page of their own; the others unfold their full figures on their card below, and any two can be put face to face.`,
    faqs: () => [
      { q: 'Why is there no “best e-bike” ranking here?', a: 'Because the figures that matter depend on you: a 12-mile commute, a child seat, a trail system that allows class 1 only, a third-floor apartment. A single ranking would hide that. The tool lets you set a budget, sort by price, weight, battery or claimed range, and see how each bike fits your state’s rules for your age.' },
      { q: 'Why are some popular brands missing?', a: 'Every bike on this site has a photo under a free license that we checked against the model, and figures read on the maker’s US page. Several best-selling models have no free-license photo of the right model, or a maker’s page we could not read, so they are absent rather than shown with a wrong picture or a guessed figure.' },
      { q: 'Are the prices current?', a: 'They are the prices shown on each maker’s US page on the reading date, often a sale price next to a higher list price. E-bike prices move often, with frequent sales; check the maker’s page before buying. Each bike’s page gives its reading date.' },
      { q: 'Which figure matters most for range?', a: 'The battery’s watt-hours. Range claims are measured by each maker in its own easy conditions, so they do not compare well. Dividing the battery by the claimed range shows how optimistic each claim is; the battery page does it for every bike.' },
    ],
    body: (h) => `
<h2>Best electric bike for you: every bike on this site compared</h2>
${tableModeles(h, undefined, 'Maker figures and prices, read on each US product page. “Class” is the maker’s, or the one its figures give.')}
<h2>What the figures show across the list</h2>
<p>The cheapest bike here, the ${nomModele(premier(undefined, (m) => m.priceUsd)!)}, and the most expensive, the ${nomModele(premier(undefined, (m) => m.priceUsd, false)!)}, are not the same kind of machine: one is a ${premier(undefined, (m) => m.priceUsd)!.category.includes('fat-tire') ? 'fat-tire throttle bike' : 'budget bike'}, the other a ${premier(undefined, (m) => m.priceUsd, false)!.category.includes('cargo') ? 'full-size cargo bike' : 'specialist bike'}. ${MODELES.filter((m) => m.priceUsd! <= 1800).length} of the ${MODELES.length} cost ${usd0(1800)} or less; the dearest are a fast commuter with a gearbox, a longtail for two children and a full-suspension mountain bike, whose price buys the motor, the battery and the frame.</p>
<h2>The class column comes first</h2>
<p>Before comparing batteries, read the class. A bike sold as class 2 with a 28 mph mode, like the ${MODELES.filter((m) => classeModele(m).mixte).map((m) => nomModele(m)).join(' or the ') || 'bikes that convert'}, behaves like a class 3 when converted, with the age and path rules that follow. A bike whose maker does not print a class should carry it on the frame label; if it does not, ask before buying. The ${h.a('e-bike-classes', 'class finder')} turns speed and motor figures into a class.</p>
<h2>How we chose these bikes</h2>
<p>We started from the brands people search for most in the United States and kept the models for which a free-license photo of the right model exists and the maker’s US page could be read. That is why some best sellers are missing. The list is not a recommendation; no maker paid to appear, and we earn nothing on any sale.</p>`,
  },
});
