import { describe, it, expect } from 'vitest';
import { classer, verdict, casque, enClair, chemins, cellule, ETATS, type Etat } from './regles';
import { AIDES, montant, aidesPour, aidesEtat, cumulDenver, ensemble, lieuAide, surSelection, tropCher, type Aide } from './aides';
import { mensualite, trajet, coutCharge, coutMile } from './couts';
import { classeModele, modele } from './modeles';
import { charge, manquants, points, pourQui, prixSansEcart, regleDuel } from '../duel';

const base: Etat = {
  code: 'ZZ', name: 'Testland', threeClass: true, definitionCite: null, definitionUrl: null, maxWatts: 750, class1Mph: 20, class2Mph: 20, class3Mph: 28,
  licenseRequired: false, registrationRequired: false, insuranceRequired: false, class3MinAge: 16, minAgeAny: null,
  helmet: null, helmetUnderAge: 18, helmetClass3All: true, bikePaths: null, class3OnPaths: 'no-unless-allowed', sidewalks: null,
  labelRequired: true, notes: [], sources: [], unverified: [], lu: 'the test code',
};

describe('classer (three-class model)', () => {
  it('pedal assist to 20 mph, no throttle: class 1', () => expect(classer({ assistMph: 20, throttle: false, throttleMph: 0, watts: 500 }).classe).toBe(1));
  it('throttle to 20 mph: class 2', () => expect(classer({ assistMph: 20, throttle: true, throttleMph: 20, watts: 750 }).classe).toBe(2));
  it('pedal assist to 28 mph: class 3', () => expect(classer({ assistMph: 28, throttle: false, throttleMph: 0, watts: 750 })).toMatchObject({ classe: 3, mixte: false }));
  it('28 mph assist with a throttle: class 3, flagged mixed', () => expect(classer({ assistMph: 28, throttle: true, throttleMph: 20, watts: 500 })).toMatchObject({ classe: 3, mixte: true }));
  it('above 750 W: outside the classes', () => expect(classer({ assistMph: 20, throttle: false, throttleMph: 0, watts: 1000 }).classe).toBeNull());
  it('a state ceiling above 750 W is used when the state is given', () => expect(classer({ assistMph: 20, throttle: false, throttleMph: 0, watts: 1000 }, { ...base, maxWatts: 1000 }).classe).toBe(1));
  it('above 28 mph: outside the classes', () => expect(classer({ assistMph: 30, throttle: false, throttleMph: 0, watts: 500 }).classe).toBeNull());
  it('throttle past 20 mph: outside the classes', () => expect(classer({ assistMph: 20, throttle: true, throttleMph: 25, watts: 500 }).classe).toBeNull());
  it('missing figures: no class, a prompt', () => expect(classer({ assistMph: 0, throttle: false, throttleMph: 0, watts: 0 }).classe).toBeNull());
});

describe('verdict', () => {
  it('class 3 under the minimum age: no', () => expect(verdict(base, 3, 15).ton).toBe('defavorable'));
  it('class 3 at the minimum age: yes with a helmet', () => expect(verdict(base, 3, 16)).toMatchObject({ ton: 'attention', reponse: 'Yes, with a helmet' }));
  it('class 1 adult: yes', () => expect(verdict(base, 1, 35).ton).toBe('favorable'));
  it('class 1 at 17: helmet', () => expect(casque(base, 1, 17).requis).toBe(true));
  it('a null field is never turned into a rule', () => {
    const v = verdict({ ...base, licenseRequired: null }, 1, 35);
    expect(v.lignes.find(([l]) => l === 'Driver’s license')?.[1]).toMatch(/not settled/);
  });
  it('a state without classes is flagged', () => expect(verdict({ ...base, threeClass: false }, 2, 35).ton).toBe('attention'));
  it('helmet age not settled by the text: unknown, not « not required »', () => expect(casque({ ...base, helmetUnderAge: null, unverified: ['helmetUnderAge'] }, 1, 35).requis).toBeNull());
  it('no helmet age in a text that was read: not required', () => expect(casque({ ...base, helmetUnderAge: null, helmetClass3All: false }, 3, 35).requis).toBe(false));
  it('state not read at all: not confirmed', () => expect(verdict({ ...base, threeClass: null }, 1, 35).reponse).toBe('Not confirmed'));
});

const aide: Aide = { id: 't', state: 'ZZ', level: 'state', name: 'T', admin: 'A', status: 'open', statusDetail: null, amountStandard: 300, amountIncomeQualified: 1200, amountCargoExtra: 200, incomeRule: null, priceCap: null, pctCap: null, eligibility: [], howItWorks: null, opens: null, closes: null, officialUrl: 'https://x.gov', readOn: '2026-12-12', notes: null, unverified: [] };
describe('montant', () => {
  it('standard', () => expect(montant(aide, 1500, false)).toBe(300));
  it('income-qualified', () => expect(montant(aide, 1500, true)).toBe(1200));
  it('cargo extra', () => expect(montant(aide, 3000, false, true)).toBe(500));
  it('never above the price', () => expect(montant(aide, 800, true)).toBe(800));
  it('share-of-price cap', () => expect(montant({ ...aide, pctCap: 50 }, 1000, true)).toBe(500));
  it('income-qualified share cap (Rhode Island 75 %)', () => expect(montant({ ...aide, amountIncomeQualified: 750, pctCap: 30, pctCapIQ: 75 }, 800, true)).toBe(600));
  it('price bands (Austin Energy)', () => {
    const b = { ...aide, paliers: [{ min: 500, max: 999, std: 200, iq: 300 }, { min: 1000, max: 1999, std: 400, iq: 700 }, { min: 2000, max: null, std: 600, iq: 1300 }] };
    expect(montant(b, 1500, false)).toBe(400); expect(montant(b, 2500, true)).toBe(1300); expect(montant(b, 400, false)).toBe(0);
  });
  it('no amount published: null', () => expect(montant({ ...aide, amountStandard: null, amountIncomeQualified: null }, 1000, false)).toBeNull());
});

describe('51 juridictions : jamais « Yes » sur une règle non tranchée', () => {
  it('every state, class and age', () => {
    expect(ETATS.length).toBe(51);
    for (const e of ETATS) for (const k of [1, 2, 3] as const) for (const age of [10, 14, 15, 16, 17, 35, 70]) {
      const v = verdict(e, k, age);
      const flou = (f: 'minAgeAny' | 'class3MinAge') => e[f] === null && (e.threeClass === null || e.unverified.includes(f));
      const tranche = e.threeClass !== null && !flou('minAgeAny') && !(k === 3 && flou('class3MinAge')) && casque(e, k, age).requis !== null;
      if (/^(Yes|Allowed)/.test(v.reponse)) expect(e.threeClass !== null && !flou('minAgeAny') && !(k === 3 && flou('class3MinAge')), `${e.code} c${k} ${age}`).toBe(true);
      if (v.ton === 'favorable') expect(tranche, `${e.code} c${k} ${age}`).toBe(true);
      // the home table and the checker agree on the class 3 age
      if (k === 3) expect(cellule(e, 'class3MinAge') === 'not settled' ? flou('class3MinAge') || e.threeClass === null : true, e.code).toBe(true);
      // « No rule found in <sections> » names its sections on purpose (2026-12-13); every other line stays free of citations.
      expect(v.lignes.map(([, t]) => t).filter((t) => !/found in|local|ordinance|requires|require/.test(t)).join(' '), e.code).not.toMatch(/As read in|§/);
    }
  });
});

describe('lieuAide', () => {
  it('names the city for a municipal program', () => expect(lieuAide(aidesPour('MI', 1600, false), 'Michigan')).toBe('if you live in Ann Arbor, Michigan'));
  it('names the state for a state program', () => expect(lieuAide(aidesPour('WA', 1200, true), 'Washington')).toBe('in Washington'));
  it('Denver when only Denver pays', () => expect(lieuAide(aidesPour('CO', 1800, true), 'Colorado')).toMatch(/Colorado|Denver/));
});

describe('adulte, règle d’âge introuvable', () => {
  it('neutral answer, never Yes', () => { const v = verdict({ ...base, minAgeAny: null, unverified: ['minAgeAny'] }, 1, 30); expect(v.neutre).toBe(true); expect(v.reponse).not.toMatch(/^Yes/); });
  it('class 3 helmet rule named on a class 2 answer', () => { expect(casque(ETATS.find((x) => x.code === 'AL')!, 2, 33).texte).toMatch(/at any age on a class 3/); });
  it('minor: caution', () => { const v = verdict({ ...base, minAgeAny: null, unverified: ['minAgeAny'] }, 1, 14); expect(v.neutre).toBe(false); expect(v.ton).toBe('attention'); });
});

describe('chemins en clair', () => {
  it('a state sentence, roads first', () => expect(chemins({ ...base, code: 'FL' }, 1)).toMatch(/^Roads and bike lanes: yes\. Bike and multi-use paths: yes/));
  it('no double « Roads » (New York)', () => expect(chemins({ ...base, code: 'NY' }, 2)).toMatch(/^Roads posted at 30 mph/));
  it('class 3 kept off paths where the state says so', () => expect(chemins(ETATS.find((x) => x.code === 'AZ')!, 3)).toMatch(/only those along a road, or where the path’s manager allows class 3/));
});

describe('enClair', () => {
  it('drops nested statute citations without orphan parentheses', () => expect(enClair('E-bikes may be ridden where bicycles are allowed, including bicycle or multiuse paths (§ 316.20655(7)). A city may restrict.')).toBe('E-bikes may be ridden where bicycles are allowed, including bicycle or multiuse paths.'));
  it('keeps a plain parenthesis', () => expect(enClair('Allowed (with care) on paths.')).toBe('Allowed (with care) on paths.'));
});

describe('couts', () => {
  it('one charge of 500 Wh at 20 ¢', () => expect(coutCharge(500, 20)).toBeCloseTo(0.1, 6));
  it('per mile', () => expect(coutMile(500, 50, 20)).toBeCloseTo(0.002, 6));
  it('zero range gives zero, not Infinity', () => expect(coutMile(500, 0, 20)).toBe(0));
  it('commute: 5 mi each way, 4 days, 48 weeks', () => {
    const r = trajet({ milesAller: 5, jours: 4, semaines: 48, whMile: 20, centsKwh: 18, prixVelo: 1500, ans: 5, centsMileVoiture: 76 });
    expect(r.milesAn).toBe(1920);
    expect(r.voitureAn).toBeCloseTo(1459.2, 6);
    expect(r.electriciteAn).toBeCloseTo(6.912, 6);
    expect(r.ecartAn).toBeCloseTo(1459.2 - 6.912 - 300, 6);
  });
  it('zero miles: no payback', () => expect(trajet({ milesAller: 0, jours: 4, semaines: 48, whMile: 20, centsKwh: 18, prixVelo: 1500, ans: 5, centsMileVoiture: 76 }).amortiMois).toBeNull());
});

describe('duel and class of a bike whose maker prints none', () => {
  it('never guesses a class when the page is silent on the throttle', () => {
    const t = modele('tenways-cgo600-pro')!;
    expect(classeModele(t).inconnu).toBe(true);
    expect(classeModele({ ...t, throttle: false }).classe).toBe(1);
  });
  it('gives a point only when both makers publish the figure', () => {
    const a = modele('stromer-st7')!, b = modele('trek-verve-plus-2-lowstep')!;
    expect(points(a, b).some((p) => p.titre === 'Weight')).toBe(false);
    expect(manquants(a, b)).toContain('weight');
    expect(points(a, b).find((p) => p.titre === 'Price')!.gagnant).toBe(b);
  });
  it('says a 20 mph pair is never class 3', () => expect(regleDuel(modele('tern-gsd-s10')!, modele('tern-orox-s12')!)).toMatch(/no class 3/));
});

describe('mensualite', () => {
  it('matches the annuity formula, and divides evenly at 0%', () => {
    expect(mensualite(1200, 12, 12)).toBeCloseTo(106.62, 2);
    expect(mensualite(1200, 0, 12)).toBe(100);
  });
});

describe('duel advice and prices (editor, 2026-12-13)', () => {
  const avis = (a: string, b: string) => pourQui(modele(a)!, modele(b)!).map(([, t]) => t).join(' ');
  it('gives no advice on a small gap', () => {
    expect(avis('tern-gsd-s10', 'tern-quick-haul-long-d9')).not.toContain('charg');
    expect(avis('tern-quick-haul-d8', 'specialized-haul-st')).not.toContain('spend less');
  });
  it('gives advice that holds on its own', () => {
    expect(avis('tern-gsd-s10', 'tern-quick-haul-long-d9')).not.toContain('stairs');
    expect(avis('tenways-cgo600-pro', 'trek-verve-plus-2-lowstep')).toContain('stairs');
    expect(avis('specialized-turbo-vado-2-5-igh', 'trek-verve-plus-2-lowstep')).toContain('ride far');
  });
  it('compares regular prices, never an offer with one', () => {
    expect(points(modele('rad-radrunner-plus')!, modele('addmotor-m-81')!).find((p) => p.titre === 'Price')!.gagnant?.slug).not.toBe('addmotor-m-81');
    expect(points(modele('tern-orox-s12')!, modele('tern-gsd-s10')!).some((p) => p.titre === 'Price')).toBe(false);
    expect(prixSansEcart(modele('tern-orox-s12')!, modele('tern-gsd-s10')!)).toMatch(/no price gap/);
  });
});

// Worked out by hand from the official pages read on 2026-12-13.
describe('programs read on 2026-12-13', () => {
  const a = (id: string) => AIDES.find((x) => x.id === id)!;
  it('Ava: 400 / 900 cargo, 1,000 / 1,500 income-qualified', () => expect([montant(a('ca-ava'), 3000, false), montant(a('ca-ava'), 3000, false, true), montant(a('ca-ava'), 3000, true), montant(a('ca-ava'), 3000, true, true)]).toEqual([400, 900, 1000, 1500]));
  it('Bentonville: 800 / 1,200 cargo, 1,200 / 1,600 income-qualified', () => expect([montant(a('ar-bentonville'), 3000, false), montant(a('ar-bentonville'), 3000, false, true), montant(a('ar-bentonville'), 3000, true), montant(a('ar-bentonville'), 3000, true, true)]).toEqual([800, 1200, 1200, 1600]));
  it('Rochester: half the price under $300', () => { expect(montant(a('mn-rochester'), 250, false)).toBe(125); expect(montant(a('mn-rochester'), 1500, false)).toBe(150); });
  it('Pasadena: nothing at the standard income, never more than the price', () => { expect(montant(a('ca-pasadena'), 1500, false)).toBeNull(); expect(montant(a('ca-pasadena'), 800, true)).toBe(800); });
  it('Austin: the step at $2,000', () => expect([499, 500, 1999, 2000].map((p) => montant(a('tx-austin-energy'), p, false))).toEqual([0, 200, 400, 600]));
  it('Colorado voucher: price cap for a standard bike, none for a cargo bike', () => { const v = a('co-ceo-rebate'); expect(tropCher(v, 7999)).toBe(true); expect(tropCher(v, 7999, true)).toBe(false); expect(tropCher(v, 5000)).toBe(false); });
  it('Denver with the state credit: 80% of $1,000, then $900', () => { expect(cumulDenver(1000, 675, 225, 80)).toBe(800); expect(cumulDenver(1125, 675, 225, 80)).toBe(900); expect(cumulDenver(2000, 675, 225, 80)).toBe(900); });
  it('the Fort Smith area program reaches Oklahoma', () => expect(aidesEtat('OK').map((x) => x.id)).toContain('ar-tri-region'));
});

describe('where the buyer lives', () => {
  const ids = (etat: string, lieu: string) => aidesPour(etat, 1800, false, false, lieu).programmes.map((p) => p.aide.id);
  it('Contra Costa: one program, not the others of California', () => expect(ids('CA', 'ca-contra-costa')).toEqual(['ca-contra-costa']));
  it('elsewhere in Colorado: the two state programs', () => expect(ids('CO', 'elsewhere').sort()).toEqual(['co-ceo-rebate', 'co-tax-credit']));
  it('Bentonville keeps the regional program', () => expect(ids('AR', 'ar-bentonville')).toEqual(['ar-bentonville', 'ar-tri-region']));
  it('a lottery is never shown as certain', () => { expect(surSelection(AIDES.find((x) => x.id === 'ca-ava')!)).toBe(true); expect(surSelection(AIDES.find((x) => x.id === 'co-tax-credit')!)).toBe(false); });
});
describe('load left for the rider', () => {
  it('total limit minus the bike, or the maker’s payload', () => { expect(charge(modele('tern-quick-haul-d8')!)).toBe(280); expect(charge(modele('tern-quick-haul-long-d9')!)).toBe(354); expect(charge(modele('specialized-haul-st')!)).toBe(419); });
  it('two children: the Long', () => expect(pourQui(modele('tern-quick-haul-d8')!, modele('tern-quick-haul-long-d9')!)[1][1]).toMatch(/two children/));
});

it('Colorado voucher and credit on one bike in 2027: 1,000 + 450, never above the price', () => { const v = AIDES.find((x) => x.id === 'co-ceo-rebate')!; expect(ensemble(v, 1000, 1600)?.total).toBe(1450); expect(ensemble(v, 1000, 1400)?.total).toBe(1400); expect(ensemble(AIDES.find((x) => x.id === 'ca-ava')!, 400, 1500)).toBeNull(); });

// Va. Code § 46.2-908.1: « No person less than 14 years old shall drive any […] class three electric power-assisted bicycle unless under the immediate supervision of a person who is at least 18 years old. »
describe('Virginia, ages 13, 14 and 18', () => {
  const va = ETATS.find((e) => e.code === 'VA')!;
  it('13 on a class 3: only under an adult’s immediate supervision, helmet on', () => { const v = verdict(va, 3, 13); expect(v.reponse).toBe('Only with an adult supervising'); expect(v.ton).toBe('attention'); expect(v.avertissements.join(' ')).toMatch(/immediate supervision of a person aged 18 or older/); expect(casque(va, 3, 13).requis).toBe(true); });
  it('14 and 18 on a class 3: yes, with a helmet', () => { for (const a of [14, 18]) expect(verdict(va, 3, a).reponse).toBe('Yes, with a helmet'); });
  it('class 1 and 2: no state age found, never « yes » to a minor', () => { for (const k of [1, 2] as const) { for (const a of [13, 14]) expect(verdict(va, k, a).reponse).toMatch(/^No Virginia age rule found/); expect(verdict(va, k, 18).reponse).toMatch(/^Yes/); } });
  it('the class 3 age is never « none »', () => expect(cellule(va, 'class3MinAge')).toBe('14; younger with an adult'));
});
describe('rules read in the notes and once missing from the answer (audit of 2026-12-13)', () => {
  const e = (c: string) => ETATS.find((x) => x.code === c)!;
  it('Maine: 16 on a class 2', () => { expect(verdict(e('ME'), 2, 15).reponse).toBe('No: class 2 is 16+ in Maine'); expect(verdict(e('ME'), 1, 15).ton).not.toBe('defavorable'); });
  it('Hawaii: class 2 and 3 under 16 only with an adult', () => { for (const k of [2, 3] as const) expect(verdict(e('HI'), k, 15).reponse).toBe('Only with an adult supervising'); });
  it('Utah: 7 no, 13 with a parent, 15 not on a class 3', () => { expect(verdict(e('UT'), 1, 7).ton).toBe('defavorable'); expect(verdict(e('UT'), 1, 13).reponse).toBe('Only with an adult supervising'); expect(verdict(e('UT'), 3, 13).reponse).toBe('No: class 3 is 16+ in Utah'); });
  it('Connecticut: helmet at any age on every class', () => { for (const k of [1, 2, 3] as const) expect(casque(e('CT'), k, 40).requis).toBe(true); });
  it('class 3 helmet under 18 (21 in Arkansas)', () => { for (const c of ['CO', 'IN', 'MI', 'NH', 'NC', 'ND', 'SD']) { expect(casque(e(c), 3, 17).requis, c).toBe(true); expect(casque(e(c), 3, 18).requis, c).toBe(false); } expect(casque(e('AR'), 3, 20).requis).toBe(true); });
  it('every state says what was searched', () => ETATS.forEach((x) => expect(x.lu?.length, x.code).toBeGreaterThan(5)));
});

import { AIDES as TOUTES, montant as montantAu, standardAu, hausseFaite, aideAu } from './aides';
describe('Colorado tax credit: dated raise (Colorado Energy Office, read 2026-12-24)', () => {
  const co = TOUTES.find((a) => a.id === 'co-tax-credit')!;
  it('$225 through December 31, 2026, $450 from January 1, 2027', () => {
    expect(standardAu(co, '2026-12-31')).toBe(225);
    expect(standardAu(co, '2027-01-01')).toBe(450);
    expect(hausseFaite(co, '2026-12-31')).toBe(false);
    expect(hausseFaite(co, '2027-01-01')).toBe(true);
    expect(montantAu(co, 1500, false, false, '2026-12-31')).toBe(225);
    expect(montantAu(co, 1500, false, false, '2027-01-01')).toBe(450);
  });
  it('a program without an announced raise never changes with the date', () => {
    const wa = TOUTES.find((a) => a.id === 'wa-wsdot')!;
    expect(montantAu(wa, 1500, false, false, '2027-06-01')).toBe(montantAu(wa, 1500, false, false, '2026-12-01'));
  });
});

import { auJour, cellule as celluleAge, verdict as verdictAge } from './regles';
import BRUT from '../../data/etats.json';
describe('ages set by a signed law on January 1, 2027 (Illinois P.A. 104-0854, Oregon Laws 2026 ch. 101, read 2026-12-24)', () => {
  const au = (code: string, jour: string) => auJour((BRUT as unknown as Etat[]).find((x) => x.code === code)!, jour);
  it('Illinois: class 1 and 2 from 15, class 3 stays at 16', () => {
    expect(au('IL', '2026-12-31').minAgeAny).toBeNull();
    const n = au('IL', '2027-01-01');
    expect(verdictAge(n, 1, 14).reponse).toBe('No: 15 or older in Illinois');
    expect(verdictAge(n, 2, 15).ton).not.toBe('defavorable');
    expect(verdictAge(n, 3, 14).reponse).toBe('No: class 3 is 16+ in Illinois');
    expect(verdictAge(n, 3, 15).ton).toBe('defavorable');
    expect(verdictAge(n, 3, 16).ton).not.toBe('defavorable');
  });
  it('Oregon: 16 for every class, then 14 on a class 1 only', () => {
    expect(verdictAge(au('OR', '2026-12-31'), 1, 15).ton).toBe('defavorable');
    const n = au('OR', '2027-01-01');
    expect(verdictAge(n, 1, 14).reponse).toBe('Yes, with a helmet');
    expect(verdictAge(n, 1, 13).ton).toBe('defavorable');
    expect(verdictAge(n, 2, 15).reponse).toBe('No: class 2 is 16+ in Oregon');
    expect(verdictAge(n, 3, 15).ton).toBe('defavorable');
    expect(celluleAge(n, 'minAgeAny')).toBe('14; 16 on a class 2');
  });
  it('a program is closed the day after its published end date', () => {
    const p = { ...TOUTES[0], status: 'open' as const, closes: '2026-12-31' };
    expect(aideAu(p, '2026-12-31').status).toBe('open');
    expect(aideAu(p, '2027-01-01').status).toBe('closed');
    expect(aideAu({ ...p, closes: null }, '2027-01-01').status).toBe('open');
  });
  it('no other state changes', () => { for (const x of BRUT as unknown as Etat[]) if (!['IL', 'OR'].includes(x.code)) expect(auJour(x, '2027-01-01')).toBe(x); });
});
