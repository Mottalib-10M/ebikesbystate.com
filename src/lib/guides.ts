/** Directory of pages: each file in `src/content/pages/`, `modeles/`, `duels/`, `marques/` and `etats/`. */
import type { PageDef, Group } from './guide-types';
const mods = import.meta.glob<{ default: PageDef }>(['../content/pages/*.ts', '../content/modeles/*.ts', '../content/etats/*.ts', '../content/duels/*.ts', '../content/marques/*.ts'], { eager: true });
export const PAGES: PageDef[] = Object.entries(mods).map(([file, m]) => {
  const g = m.default;
  const base = file.split('/').pop()!.replace(/\.ts$/, '');
  if (g.id !== base) throw new Error(`${file}: id « ${g.id} » ≠ file name`);
  return g;
}).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const GROUPS: Group[] = ['outils', 'argent', 'velos', 'lois'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
