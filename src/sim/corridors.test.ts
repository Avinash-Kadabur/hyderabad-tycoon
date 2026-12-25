import { describe, expect, it } from 'vitest';
import { placeFixedParts } from './corridors';

const none = () => false;

describe('placeFixedParts', () => {
  const parts = placeFixedParts(64, 1591, none);
  const of = (part: string) => parts.filter((p) => p.part === part);

  it('gives the same answer every time, and a different one for another seed', () => {
    expect(placeFixedParts(64, 1591, none)).toEqual(parts);
    expect(placeFixedParts(64, 7, none)).not.toEqual(parts);
  });

  it('runs the rail edge to edge on one row', () => {
    const rail = of('rail');
    expect(rail.map((t) => t.x)).toEqual(Array.from({ length: 64 }, (_, x) => x));
    expect(new Set(rail.map((t) => t.y)).size).toBe(1);
  });

  it('brings the highway in from the north edge with a substation beside it', () => {
    const highway = of('highway');
    expect(highway[0]!.y).toBe(0);
    expect(new Set(highway.map((t) => t.x)).size).toBe(1);
    const [sub] = of('substation');
    expect(sub!.x).toBe(highway[0]!.x - 1);
  });

  it('keeps a band at the west edge around the river rows', () => {
    const river = (x: number, y: number) => x === 0 && y >= 30 && y <= 31;
    const band = placeFixedParts(64, 1591, river).filter((t) => t.part === 'band');
    expect(band.every((t) => t.x < 4)).toBe(true);
    const rows = band.map((t) => t.y);
    expect(Math.min(...rows)).toBe(28);
    expect(Math.max(...rows)).toBe(33);
  });
});
