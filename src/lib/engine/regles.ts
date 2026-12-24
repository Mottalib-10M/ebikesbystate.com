/**
 * E-bike rules by state: the single place where a class is assigned and a state's rule is applied (RECETTE §17.9-4).
 * Data: src/data/etats.json, one entry per state, every field read on the state's official text (sources + readOn);
 * a field the official text did not settle is null and listed in `unverified`: the engine then says « not set by
 * state law » or « not confirmed », never a guess.
 */
import RAW from '../../data/etats.json';
import CLAIR from '../../data/chemins-clair.json';
const CLAIR_ = CLAIR as unknown as Record<string, { c12: string; c3?: string }>;

export interface SourceEtat { label: string; url: string; readOn: string; facts?: string[] }
export interface Etat {
  code: string; name: string; threeClass: boolean | null;
  definitionCite: string | null; definitionUrl: string | null;
  maxWatts: number | null; class1Mph: number | null; class2Mph: number | null; class3Mph: number | null;
  licenseRequired: boolean | null; registrationRequired: boolean | null; insuranceRequired: boolean | null;
  class3MinAge: number | null; minAgeAny: number | null;
  helmet: string | null; helmetUnderAge: number | null; helmetClass3All: boolean | null;
  bikePaths: string | null; class3OnPaths: 'yes' | 'no-unless-allowed' | 'local' | null; sidewalks: string | null;
  labelRequired: boolean | null; notes: string[]; sources: SourceEtat[]; unverified: string[];
  /** Short plain-English label of how a state that does not use the three classes treats an e-bike. */
  autreRegime?: string | null;
  /** What the license line says when the state text gives more than yes or no (New Jersey). */
  licenseNote?: string | null;
  /** What was searched for age, helmet, license and insurance: a missing rule is « not found in … », never « none ». */
  lu: string;
  /** Minimum age on a class 2 when it differs from the general one (Maine). */
  class2MinAge?: number;
  /** Under `moinsDe`, these classes are open only with an adult (Virginia, Hawaii, Utah); `qui` as the statute writes it. */
  surveillance?: Array<{ classes: Classe[]; moinsDe: number; qui: string; cite: string }>;
  /** Helmet required on a class 3 under this age only. */
  helmetClass3Under?: number;
  /** Helmet required at any age on every class (Connecticut). */
  helmetTous?: boolean;
  /** What to add to the helmet line: local option, general law whose text we could not open. */
  casqueNote?: string;
  /** Fields that change on a date already set by a signed law (Illinois and Oregon ages, January 1, 2027). */
  bascule?: { le: string; champs: Partial<Etat> };
  /** No exemption sentence: the papers follow from the e-bike not being a motor vehicle. */
  papiersDeduits?: boolean;
}
/** Age from which a class may be ridden alone, when the state sets one. */
export const ageSeul = (e: Etat, c: Classe): number | null => { const v = [c === 3 ? e.class3MinAge : c === 2 ? e.class2MinAge : null, e.minAgeAny].filter((x): x is number => typeof x === 'number'); return v.length ? Math.max(...v) : null; };
/** The adult-supervision rule that opens a class to this rider, if any. */
export const sousAdulte = (e: Etat, c: Classe, age: number) => (e.minAgeAny !== null && age < e.minAgeAny ? undefined : e.surveillance?.find((s) => s.classes.includes(c) && age < s.moinsDe));

/** Day whose rules apply: the build day, the same in the static page and in the browser (the site is rebuilt on January 1 and 2). */
export const JOUR = typeof __BUILD_DAY__ !== 'undefined' ? __BUILD_DAY__ : new Date().toISOString().slice(0, 10);
export const enVigueur = (le: string, jour: string = JOUR) => jour >= le;
export const auJour = (e: Etat, jour: string = JOUR): Etat => (e.bascule && enVigueur(e.bascule.le, jour) ? { ...e, ...e.bascule.champs } : e);
export const ETATS: Etat[] = (RAW as unknown as Etat[]).map((e) => auJour(e)).sort((a, b) => a.name.localeCompare(b.name));
export const CODES = ETATS.map((e) => e.code);
export const etat = (code: string): Etat | undefined => ETATS.find((e) => e.code === code);
export const nomEtat = (code: string) => etat(code)?.name ?? code;
export const slugEtat = (code: string) => `e-bike-laws-${nomEtat(code).toLowerCase().replace(/[^a-z]+/g, '-')}`;

export type Classe = 1 | 2 | 3;
export interface Velo { assistMph: number; throttle: boolean; throttleMph: number; watts: number }
export interface Classement { classe: Classe | null; mixte: boolean; pourquoi: string }

/** Federal and model-law ceilings used when no state is chosen: 750 W, 20 mph on the motor alone, 28 mph with pedaling. */
export const PLAFONDS = { watts: 750, mph12: 20, mph3: 28 } as const;

/**
 * Class of a bike from what its maker states. The three-class model: class 1 = pedal assist that stops at 20 mph;
 * class 2 = a throttle that can move the bike without pedaling, motor help stops at 20 mph; class 3 = pedal assist that
 * stops at 28 mph. A bike with a throttle AND 28 mph pedal assist is `mixte`: most statutes define class 3 as pedal-only,
 * so it is legal as a class 3 only where the state allows a throttle on class 3, and otherwise must be ridden in its
 * class 2 setting.
 */
export function classer(v: Velo, e?: Etat): Classement {
  const maxW = e?.maxWatts ?? PLAFONDS.watts;
  const m3 = e?.class3Mph ?? PLAFONDS.mph3;
  const m12 = e?.class1Mph ?? PLAFONDS.mph12;
  if (!(v.watts > 0) || !(v.assistMph > 0)) return { classe: null, mixte: false, pourquoi: 'Enter the motor power and the top assisted speed.' };
  if (v.watts > maxW) return { classe: null, mixte: false, pourquoi: `A ${v.watts} W motor is above the ${maxW} W ceiling${e ? ` in ${e.name}` : ''}: the bike falls outside the e-bike definition and is treated like a moped or motor vehicle.` };
  if (v.assistMph > m3) return { classe: null, mixte: false, pourquoi: `Motor help up to ${v.assistMph} mph is above the ${m3} mph ceiling of class 3: not an e-bike under state law.` };
  if (v.throttle && v.throttleMph > m12) return { classe: null, mixte: false, pourquoi: `A throttle that pushes the bike past ${m12} mph without pedaling takes it out of the e-bike classes.` };
  if (v.assistMph > m12) return v.throttle
    ? { classe: 3, mixte: true, pourquoi: `Pedal help up to ${v.assistMph} mph makes it a class 3, but it also has a throttle: most statutes define class 3 as pedal-only, so where that is the rule you ride it in its class 2 setting (throttle and help stop at ${m12} mph).` }
    : { classe: 3, mixte: false, pourquoi: `Pedal help that stops at ${v.assistMph} mph, no throttle: class 3.` };
  return v.throttle
    ? { classe: 2, mixte: false, pourquoi: `A throttle and motor help that stop at ${m12} mph: class 2.` }
    : { classe: 1, mixte: false, pourquoi: `Pedal help only, stopping at ${m12} mph: class 1.` };
}

export type Ton = 'favorable' | 'attention' | 'defavorable';
export interface Verdict {
  ton: Ton; reponse: string; lignes: Array<[string, string]>; avertissements: string[];
  /** No verdict colour: the state text settles nothing that stops this rider, but does not say « yes » either (adult, age rule not found). */
  neutre?: boolean;
}

const oui = (b: boolean | null, si: string, non: string, inconnu = 'not settled by the state text we read') => (b === null ? inconnu : b ? si : non);

/** Helmet rule for one rider on one class in one state. A helmet age the official text did not settle is never read as « none ». */
export function casque(e: Etat, classe: Classe, age: number): { requis: boolean | null; texte: string } {
  if (e.helmetTous) return { requis: true, texte: `Required in ${e.name} at any age, on every class.` };
  if (classe === 3 && e.helmetClass3All) return { requis: true, texte: `Required on a class 3 at any age in ${e.name}.` };
  if (e.helmetUnderAge !== null && age < e.helmetUnderAge) return { requis: true, texte: `Required in ${e.name} for riders under ${e.helmetUnderAge}.${e.casqueNote ? ` ${e.casqueNote}` : ''}` };
  if (classe === 3 && e.helmetClass3Under && age < e.helmetClass3Under) return { requis: true, texte: `Required on a class 3 in ${e.name} for riders under ${e.helmetClass3Under}.${e.casqueNote ? ` ${e.casqueNote}` : ''}` };
  const ageIncertain = e.helmetUnderAge === null && e.unverified.includes('helmetUnderAge');
  const c3Incertain = classe === 3 && e.helmetClass3All === null;
  const note = e.casqueNote ? ` ${e.casqueNote}` : ' A city or park can require one, and at e-bike speeds a helmet is wise.';
  if (ageIncertain || c3Incertain) return { requis: null, texte: `No helmet rule for a class ${classe} at ${age} found in ${e.lu}.${note}` };
  const seuils = [e.helmetUnderAge !== null ? `under ${e.helmetUnderAge}` : '', e.helmetClass3Under ? `under ${e.helmetClass3Under} on a class 3` : '', classe !== 3 && e.helmetClass3All ? 'at any age on a class 3' : ''].filter(Boolean).join(', and ');
  return { requis: false, texte: seuils ? `Not required for you: ${e.name} asks for one ${seuils}.${note}` : `No helmet rule found in ${e.lu}.${note}` };
}

/** Where a class may ride: road, bike path, sidewalk. */
/** First sentence of a rule as read, without statute citations: what fits on one result line. The full text stays in « Details ». */
export function enClair(t: string): string {
  const phrase = t.split(/(?<=\.)\s/)[0];
  // Balanced removal of parenthetical citations, nested ones included (« (§ 316.20655(7)) »).
  let out = '', i = 0;
  while (i < phrase.length) {
    if (phrase[i] === '(') {
      let d = 0, j = i;
      for (; j < phrase.length; j++) { if (phrase[j] === '(') d++; else if (phrase[j] === ')') { d--; if (d === 0) break; } }
      const grp = phrase.slice(i, j + 1);
      if (/§|Code|RCW|ILCS|Stat|C\.R\.S|MCL|N\.J\.S\.A|Pa\.C\.S|\b(AB|SB|HB|VC)\b|\d+-\d+/.test(grp)) { out = out.replace(/\s+$/, ''); i = j + 1; continue; }
    }
    out += phrase[i]; i++;
  }
  return out.replace(/\s+([.,;])/g, '$1').trim();
}
export function chemins(e: Etat, classe: Classe): string {
  const c = CLAIR_[e.code];
  const tete = (t: string) => (/^Roads/.test(t) ? t : `Roads and bike lanes: yes. ${t}`);
  if (classe === 3 && c?.c3) return tete(c.c3);
  if (classe === 3 && e.class3OnPaths === 'no-unless-allowed') return /adjacent|within (a |the )?(street|highway|roadway)/i.test(e.bikePaths ?? '') ? 'Roads and bike lanes: yes. Bike paths and multi-use trails: only those along a road, or where the path’s manager allows class 3 (look for a sign).' : 'Roads and bike lanes: yes. Bike paths and multi-use trails: no, unless the path’s manager allows class 3 (look for a sign).';
  if (classe === 3 && e.class3OnPaths === 'local') return 'Roads and bike lanes: yes. Trails and paths: the local authority or trail owner decides.';
  if (c) return tete(c.c12);
  return 'Roads and bike lanes: yes. Paths and trails: not settled by the state text we read.';
}

/**
 * The verdict for one rider: can a person of `age` ride a bike of `classe` in state `e`, and on what terms.
 * Never a guess: a null field gives « not settled by the state text we read ».
 */
export function verdict(e: Etat, classe: Classe, age: number): Verdict {
  const lignes: Array<[string, string]> = [];
  const avertissements: string[] = [];
  let ton: Ton = 'favorable';
  let reponse = `Yes, a class ${classe} is allowed`;
  if (e.threeClass === null) {
    ton = 'attention';
    reponse = 'Not confirmed';
    avertissements.push(`We could not read ${e.name}’s e-bike rules on an official site: the lines below are not settled. Check with the state’s motor vehicle agency.`);
  } else if (!e.threeClass) {
    ton = 'attention';
    const papiers = [e.licenseRequired && 'license', e.registrationRequired && 'plate'].filter(Boolean).join(' and ');
    reponse = papiers ? `A ${papiers} ${papiers.includes(' and ') ? 'are' : 'is'} required in ${e.name}` : `${e.name} has its own rule: read it below`;
    avertissements.push(e.autreRegime ?? `${e.name} does not use the three e-bike classes; read the state rule below before you ride.`);
  }
  const adulte = sousAdulte(e, classe, age), seul = ageSeul(e, classe);
  // Below every age, the answer names the age of the class asked for, which may be higher (Illinois 2027: 15, but 16 on a class 3).
  if (e.minAgeAny !== null && age < e.minAgeAny) { ton = 'defavorable'; reponse = seul !== null && seul > e.minAgeAny ? `No: class ${classe} is ${seul}+ in ${e.name}` : `No: ${e.minAgeAny} or older in ${e.name}`; }
  if (ton !== 'defavorable' && adulte) { ton = 'attention'; reponse = 'Only with an adult supervising'; avertissements.push(`Under ${adulte.moinsDe}, ${e.name} allows a class ${classe} only ${adulte.qui}.`); }
  else if (ton !== 'defavorable' && classe !== 1 && seul !== null && age < seul) { ton = 'defavorable'; reponse = `No: class ${classe} is ${seul}+ in ${e.name}`; }
  // Never a bare « Yes » on a rule the state text did not settle (coordinator, 2026-12-12): the answer says so.
  let neutre = false;
  const c = casque(e, classe, age);
  // No age found: an adult is not stopped by it; a minor is told so, never « yes ».
  if (ton !== 'defavorable' && !adulte && e.threeClass !== null && seul === null && (age < 18 || e.unverified.includes('minAgeAny') || (classe === 3 && e.unverified.includes('class3MinAge')))) {
    ton = 'attention';
    if (age >= 18) { neutre = true; reponse = `Nothing in ${e.name}’s e-bike law stops a rider aged ${age}`; }
    else reponse = `No ${e.name} age rule found for class ${classe}: check local rules`;
  } else if (c.requis && ton === 'favorable') { ton = 'attention'; reponse = 'Yes, with a helmet'; }
  else if (c.requis === null && ton === 'favorable') { ton = 'attention'; reponse = 'Allowed; no state helmet rule found'; }
  lignes.push(['Helmet', c.texte]);
  lignes.push(['Where you can ride', chemins(e, classe)]);
  lignes.push(['Sidewalks', e.sidewalks ? enClair(e.sidewalks) : `${e.name}’s e-bike law does not say: many cities set their own sidewalk rule, so check yours.`]);
  const pas = e.papiersDeduits ? 'Not required: the law treats it as a bicycle, not a motor vehicle' : 'Not required';
  lignes.push(['Driver’s license', e.licenseRequired && e.licenseNote ? e.licenseNote : oui(e.licenseRequired, 'Required', pas)]);
  lignes.push(['Registration and plate', oui(e.registrationRequired, 'Required', pas)]);
  lignes.push(['Insurance', oui(e.insuranceRequired, 'Required', pas)]);
  // What the rider must do comes first when the state asks for papers.
  lignes.sort((x, y) => Number(/^Driver|^Registration/.test(y[0]) && /^Required/.test(y[1])) - Number(/^Driver|^Registration/.test(x[0]) && /^Required/.test(x[1])));
  const avec = e.surveillance?.find((x) => x.classes.includes(classe));
  lignes.push([`Minimum age, class ${classe}`, seul === null && !avec ? `No rule found in ${e.lu}` : avec ? `${e.minAgeAny !== null ? `${e.minAgeAny}; ` : ''}under ${avec.moinsDe}, only ${avec.qui}` : `${seul}`]);
  return { ton, reponse, lignes, avertissements, neutre };
}

/** States ranked by how much of their rule the official text settles (used on the method page). */
export const nbVerifies = (e: Etat) => 14 - e.unverified.length;

/** A number field shown in a table: the value, « no rule found » in the text searched (`lu`), « not settled » when a text we could not open may set one. */
export const cellule = (e: Etat, champ: 'class3MinAge' | 'minAgeAny' | 'helmetUnderAge'): string => {
  if (champ === 'helmetUnderAge' && e.helmetTous) return 'every age';
  const v = e[champ], s = e.surveillance?.find((x) => (champ === 'class3MinAge' ? x.classes.includes(3) : champ === 'minAgeAny' && !x.classes.includes(3)));
  if (champ === 'class3MinAge' && s) return `${s.moinsDe}; younger with an adult`;
  if (champ === 'minAgeAny' && s) return `${v ?? ''}; under ${s.moinsDe} with a parent`;
  if (champ === 'minAgeAny' && v !== null && e.class2MinAge) return `${v}; ${e.class2MinAge} on a class 2`;
  if (champ === 'minAgeAny' && v === null && e.class2MinAge) return `${e.class2MinAge} on a class 2${e.surveillance ? '; younger with an adult' : ''}`;
  return v !== null ? String(v) : e.unverified.includes(champ) || e.threeClass === null ? 'not settled' : 'no rule found';
};
/** The helmet rule in a few words, for tables. */
export function casqueCourt(e: Etat): string {
  if (e.helmetTous) return 'every age, every class';
  const c3 = e.helmetClass3All ? 'all ages on class 3' : e.helmetClass3Under ? `under ${e.helmetClass3Under} on class 3` : '';
  const age = e.helmetUnderAge !== null ? `under ${e.helmetUnderAge}` : '';
  if (c3 || age) return [c3, age && (c3 ? `${age} on any class` : `${age}, any class`)].filter(Boolean).join('; ');
  return cellule(e, 'helmetUnderAge');
}
