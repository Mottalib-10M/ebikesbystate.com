/**
 * E-bike rules by state: the single place where a class is assigned and a state's rule is applied (RECETTE §17.9-4).
 * Data: src/data/etats.json, one entry per state, every field read on the state's official text (sources + readOn);
 * a field the official text did not settle is null and listed in `unverified`: the engine then says « not set by
 * state law » or « not confirmed », never a guess.
 */
import RAW from '../../data/etats.json';

export interface SourceEtat { label: string; url: string; readOn: string; facts?: string[] }
export interface Etat {
  code: string; name: string; threeClass: boolean;
  definitionCite: string | null; definitionUrl: string | null;
  maxWatts: number | null; class1Mph: number | null; class2Mph: number | null; class3Mph: number | null;
  licenseRequired: boolean | null; registrationRequired: boolean | null; insuranceRequired: boolean | null;
  class3MinAge: number | null; minAgeAny: number | null;
  helmet: string | null; helmetUnderAge: number | null; helmetClass3All: boolean | null;
  bikePaths: string | null; class3OnPaths: 'yes' | 'no-unless-allowed' | 'local' | null; sidewalks: string | null;
  labelRequired: boolean | null; notes: string[]; sources: SourceEtat[]; unverified: string[];
  /** Short plain-English label of how a state that does not use the three classes treats an e-bike. */
  autreRegime?: string | null;
}

export const ETATS: Etat[] = (RAW as unknown as Etat[]).slice().sort((a, b) => a.name.localeCompare(b.name));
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
}

const oui = (b: boolean | null, si: string, non: string, inconnu = 'not settled by the state text we read') => (b === null ? inconnu : b ? si : non);

/** Helmet rule for one rider on one class in one state. */
export function casque(e: Etat, classe: Classe, age: number): { requis: boolean | null; texte: string } {
  if (classe === 3 && e.helmetClass3All) return { requis: true, texte: `Required on a class 3 at any age in ${e.name}.` };
  if (e.helmetUnderAge !== null && age < e.helmetUnderAge) return { requis: true, texte: `Required in ${e.name} for riders under ${e.helmetUnderAge}.` };
  if (e.helmetUnderAge !== null || e.helmetClass3All !== null) return { requis: false, texte: `Not required by ${e.name} law at ${age}${classe === 3 && e.helmetClass3All === false ? ' on a class 3' : ''}; a city can still require one.` };
  return { requis: null, texte: e.helmet ?? 'No state helmet rule confirmed for e-bikes.' };
}

/** Where a class may ride: road, bike path, sidewalk. */
export function chemins(e: Etat, classe: Classe): string {
  if (classe === 3 && e.class3OnPaths === 'no-unless-allowed') return 'Roads and bike lanes; not on bike paths or multi-use trails unless the trail owner or local rule allows class 3.';
  if (classe === 3 && e.class3OnPaths === 'local') return 'Roads and bike lanes; trails and paths: the local authority or trail owner decides.';
  return e.bikePaths ?? 'Roads and bike lanes; paths and trails not settled by the state text we read.';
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
  if (!e.threeClass) {
    ton = 'attention';
    reponse = `${e.name} has no class system`;
    avertissements.push(e.autreRegime ?? `${e.name} does not use the three e-bike classes; read the state rule below before you ride.`);
  }
  if (e.minAgeAny !== null && age < e.minAgeAny) { ton = 'defavorable'; reponse = `No: ${e.minAgeAny} or older in ${e.name}`; }
  else if (classe === 3 && e.class3MinAge !== null && age < e.class3MinAge) { ton = 'defavorable'; reponse = `No: class 3 is ${e.class3MinAge}+ in ${e.name}`; }
  const c = casque(e, classe, age);
  if (c.requis && ton === 'favorable') { ton = 'attention'; reponse = `Yes, with a helmet`; }
  lignes.push(['Helmet', c.texte]);
  lignes.push(['Where you can ride', chemins(e, classe)]);
  lignes.push(['Sidewalks', e.sidewalks ?? 'Not settled by the state text: check your city’s rule.']);
  lignes.push(['Driver’s license', oui(e.licenseRequired, 'Required', 'Not required')]);
  lignes.push(['Registration and plate', oui(e.registrationRequired, 'Required', 'Not required')]);
  lignes.push(['Insurance', oui(e.insuranceRequired, 'Required', 'Not required')]);
  if (classe === 3 && e.class3MinAge !== null) lignes.push(['Minimum age, class 3', `${e.class3MinAge}`]);
  if (e.minAgeAny !== null) lignes.push(['Minimum age, any e-bike', `${e.minAgeAny}`]);
  return { ton, reponse, lignes, avertissements };
}

/** States ranked by how much of their rule the official text settles (used on the method page). */
export const nbVerifies = (e: Etat) => 14 - e.unverified.length;
