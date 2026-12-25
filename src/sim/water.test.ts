import { describe, expect, it } from 'vitest';
import { BLOCK, generateHeight, pickHollows } from './water';

describe('generateHeight', () => {
  it('is the same every time for a seed, and differs between seeds', () => {
    expect(generateHeight(1591, 64)).toEqual(generateHeight(1591, 64));
    expect(generateHeight(1591, 64)).not.toEqual(generateHeight(7, 64));
  });

  it('gives one byte per tile', () => {
    const h = generateHeight(1591, 40);
    expect(h).toBeInstanceOf(Uint8Array);
    expect(h.length).toBe(1600);
  });

  it('makes 6 to 12 hollows on the real map, each lower than all 8 neighbouring blocks', () => {
    const size = 64;
    for (const seed of [1591, 1, 2, 99]) {
      const h = generateHeight(seed, size);
      const hollows = pickHollows(seed, size);
      expect(hollows.length).toBeGreaterThanOrEqual(6);
      expect(hollows.length).toBeLessThanOrEqual(12);
      for (const { bx, by } of hollows) {
        const at = (x: number, y: number) => h[y * size + x]!;
        const inside = at(bx * BLOCK, by * BLOCK);
        for (let y = (by - 1) * BLOCK; y < (by + 2) * BLOCK; y++) {
          for (let x = (bx - 1) * BLOCK; x < (bx + 2) * BLOCK; x++) {
            const own = x >= bx * BLOCK && x < (bx + 1) * BLOCK && y >= by * BLOCK && y < (by + 1) * BLOCK;
            if (!own) expect(at(x, y)).toBeGreaterThan(inside);
          }
        }
      }
    }
  });

  it('copes with tiny maps', () => {
    expect(generateHeight(1, 1).length).toBe(1);
    expect(generateHeight(1, 8).length).toBe(64);
  });
});
