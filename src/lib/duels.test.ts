import { describe, it, expect } from 'vitest';
import '../i18n/routes'; // loaded first: routes and guides import each other
import { PAGES } from './guides';

describe('written duels: « for whom »', () => {
  const duels = PAGES.filter((p) => p.duel);
  it('one hand-written sentence per bike', () => duels.forEach((p) => expect(p.pourQui?.filter((t) => t.length > 40), p.id).toHaveLength(2)));
  it('no sentence shared between two duels, no fallback sentence', () => { const t = duels.flatMap((p) => p.pourQui ?? []); expect(new Set(t).size).toBe(t.length); expect(t.join(' ')).not.toMatch(/No published figure|test ride/); });
});
