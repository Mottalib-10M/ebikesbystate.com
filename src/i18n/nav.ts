import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import { nomEtat } from '../lib/engine/regles';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'E-bike laws by state', method: 'Method', about: 'About', widget: 'Embed the checker', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies', photos: 'Photo credits' };
/** Menu labels: one or two words, each named after the reader's situation (§10.3, §17.9). */
const GROUP_LABEL: Record<Group, string> = { outils: 'Tools', lois: 'Rules', velos: 'Bikes', argent: 'Rebates', modele: 'Models', duel: 'Duels', marque: 'Brands', etat: 'States' };
const GROUP_SUB: Record<Group, string> = { outils: 'Get an answer for my state or my bike', lois: 'I want to know what I may ride, where, and with what', velos: 'I am choosing a bike', argent: 'I want to pay less for the bike', modele: '', duel: '', marque: '', etat: '' };
const GROUP_LONG: Record<Group, string> = { outils: 'Tools', lois: 'E-bike rules', velos: 'Choosing an e-bike', argent: 'Rebates and costs', modele: 'E-bike models', duel: 'Duels', marque: 'Brands', etat: 'State pages' };
export const label = (id: string, _lang: Locale = 'en') => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, court = true): NavCategory[] => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_LONG)[g], sub: GROUP_SUB[g], links: inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (lang: Locale): NavLink[] => [link('method', lang), link('about', lang)];
/** One « State pages » choice instead of a list of states (§17.9). */
export const navChoix = (lang: Locale) => ({ label: 'State pages', choisir: 'Choose a state', options: PAGES.filter((p) => p.group === 'etat').map((p) => ({ href: route(p.id, lang), label: nomEtat(p.id.replace('etat-', '').toUpperCase()) })).sort((a, b) => a.label.localeCompare(b.label)) });
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'States', links: inGroup('etat', lang) }, { label: 'Models, brands, duels', links: [...inGroup('marque', lang), ...inGroup('modele', lang), ...inGroup('duel', lang)] }, { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'photos', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
