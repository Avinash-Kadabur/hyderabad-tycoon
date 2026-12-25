import { describe, expect, it } from 'vitest';
import { fillNoise, pageBytes, probePages, Recent, STRESS_CAPS, totalMiB } from './noise';

describe('fillNoise', () => {
  it('is repeatable and depends on the seed', () => {
    const a = new Uint8ClampedArray(64 * 4);
    const b = new Uint8ClampedArray(64 * 4);
    const c = new Uint8ClampedArray(64 * 4);
    fillNoise(a, 7);
    fillNoise(b, 7);
    fillNoise(c, 8);
    expect(Array.from(a)).toEqual(Array.from(b));
    expect(Array.from(a)).not.toEqual(Array.from(c));
  });

  it('is fully opaque and not flat', () => {
    const a = new Uint8ClampedArray(256 * 4);
    fillNoise(a, 0);
    for (let i = 3; i < a.length; i += 4) expect(a[i]).toBe(255);
    expect(new Set(a).size).toBeGreaterThan(50);
  });
});

describe('page budgets', () => {
  it('High holds about 76 MiB and Low about 22 MiB', () => {
    expect(pageBytes(1024)).toBe(4 * 1024 * 1024);
    expect(totalMiB(probePages('high'))).toBeCloseTo(76.25, 2);
    expect(totalMiB(probePages('low'))).toBeCloseTo(22.25, 2);
  });

  it('double repeats every page with its own name', () => {
    const pages = probePages('high', true);
    expect(pages).toHaveLength(16);
    expect(new Set(pages.map((p) => p.name)).size).toBe(16);
    expect(totalMiB(pages)).toBeCloseTo(152.5, 2);
  });

  it('has the stress caps from chapter 9', () => {
    expect(STRESS_CAPS.low).toMatchObject({ objects: 2000, movers: 50, kites: 24, pageSize: 1024 });
    expect(STRESS_CAPS.high).toMatchObject({ objects: 3000, movers: 150, kites: 80, pageSize: 2048 });
  });
});

describe('Recent', () => {
  it('reports median and worst of the last 60 values only', () => {
    const r = new Recent(60);
    r.add(1000); // falls out of the window below
    for (let i = 1; i <= 60; i++) r.add(i);
    expect(r.worst()).toBe(60);
    expect(r.median()).toBe(30.5);
  });

  it('is zero when empty', () => {
    expect(new Recent().median()).toBe(0);
    expect(new Recent().worst()).toBe(0);
  });
});
