/**
 * One page = ONE data file in `src/content/pages/` (subjects), `src/content/modeles/` (one bike) or `src/content/etats/`
 * (one state): text, FAQ, tool, links. Routes, menus, footer, sitemap, schemas and sources are read from it.
 */
import type { Params } from './engine/params';
import type { Classe } from './engine/regles';

export type Lang = 'en';
export type Group = 'outils' | 'lois' | 'velos' | 'argent' | 'modele' | 'duel' | 'marque' | 'etat';
export type Categorie = 'cheap' | 'adults' | 'folding' | 'fat-tire' | 'cargo' | 'mountain' | 'commuter' | 'moped';
/** The page's tool. */
export type Outil =
  | { kind: 'regles' }
  /** One state, already worked out class by class and age by age (the interactive checker has its own page). */
  | { kind: 'reponse-etat'; etat: string }
  /** A state picker that opens the checker, class already chosen: one checker on the site, not one per page. */
  | { kind: 'vers-loi'; classe?: Classe }
  /** Grid of photo cards, with search, filters and order. */
  | { kind: 'grille'; categorie?: Categorie; marque?: string }
  | { kind: 'duel' }
  | { kind: 'classe' }
  | { kind: 'aides'; etat?: string }
  | { kind: 'trajet' }
  | { kind: 'financement' }
  | { kind: 'batterie' };
export interface FAQ { q: string; a: string }

/** Writing tools passed to every page body: internal links, tables, the engine. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  num: (n: number, decimals?: number) => string;
  usd: (n: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: string, text?: string) => string;
  P: Params;
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 to 60 characters, key term first, year included (RECETTE §11). */
  title: string;
  /** 150 to 160 characters. */
  description: string;
  h1: string;
  intro: (h: Helpers) => string;
  /** Quotable block: ONE paragraph of at least 120 words (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
  /** Model sheet: the other versions of the bike on the maker's US site, as read. */
  versions?: () => string;
  /** Title of the folded background text (never a vague « Full guide »). */
  fond?: string;
}

export interface PageDef {
  id: string;
  /** Absent on a model sheet, a duel: their results are worked out in the page. */
  outil?: Outil;
  /** Source keys of params-2026.json cited by the page, on top of the common ones. */
  sources?: string[];
  group: Group;
  order: number;
  related: string[];
  /** Model fiche: slug in data/modeles.json (photo, specs). */
  modele?: string;
  /** Written duel: the two slugs of data/modeles.json, in the order of the title. */
  duel?: [string, string];
  /** « For whom » of a written duel: one hand-written sentence per bike, never shared with another duel. */
  pourQui?: [string, string];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
