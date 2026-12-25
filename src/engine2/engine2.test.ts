import { describe, expect, it } from 'vitest';
import { Engine2 } from './engine2';
import { KIND } from '../sim/state';
import { START_MONEY } from '../config';

/** A row of `n` plain grass tiles. */
function grassRow(engine: Engine2, n: number, startAt = 2000): { x: number; y: number }[] {
  const { size, kind } = engine.host.state;
  const tiles: { x: number; y: number }[] = [];
  for (let i = startAt; i < size * size && tiles.length < n; i++) {
    const x = i % size;
    if (kind[i] === KIND.grass && x + n < size) {
      const row = Array.from({ length: n }, (_, k) => ({ x: x + k, y: Math.floor(i / size) }));
      if (row.every((p) => kind[p.y * size + p.x] === KIND.grass)) return row;
    }
  }
  return tiles;
}

describe('engine2', () => {
  it('Remove last takes the newest stroke out of the plan', () => {
    const engine = new Engine2();
    const row = grassRow(engine, 6);
    engine.addStroke('road', row.slice(0, 3));
    engine.addStroke('road', row.slice(2)); // overlaps one tile: only 3 new ones
    expect(engine.plan.strokeCount).toBe(2);
    expect(engine.plan.tiles).toHaveLength(6);
    expect(engine.plan.removeLast()).toBe(true);
    expect(engine.plan.tiles).toHaveLength(3);
    expect(engine.plan.removeLast()).toBe(true);
    expect(engine.plan.isEmpty).toBe(true);
    expect(engine.plan.tool).toBeNull();
    expect(engine.plan.removeLast()).toBe(false);
  });

  it('builds nothing until the plan is confirmed, then builds it as one undoable step', () => {
    const engine = new Engine2();
    const fp = engine.host.fingerprint();
    const row = grassRow(engine, 5);
    engine.addStroke('road', row);

    expect(engine.host.fingerprint()).toBe(fp); // a ghost changes nothing
    const summary = engine.plan.summary();
    expect(summary).toMatchObject({ count: 5, total: 10_000, short: false });

    const done = engine.confirmPlan()!;
    expect(done.built).toHaveLength(5);
    expect(engine.city.money).toBe(START_MONEY - 10_000);
    expect(engine.city.get(row[0]!.x, row[0]!.y)).toBe('road');
    expect(engine.undoCount()).toBe(1);

    expect(engine.undo()).toEqual({ tiles: 5, refund: 10_000 });
    expect(engine.host.fingerprint()).toBe(fp);
    expect(engine.undoCount()).toBe(0);
    expect(engine.undo()).toBeNull();
  });

  it('cancelling the plan builds nothing', () => {
    const engine = new Engine2();
    const fp = engine.host.fingerprint();
    engine.addStroke('homes', grassRow(engine, 3));
    engine.plan.clear();
    expect(engine.plan.isEmpty).toBe(true);
    expect(engine.confirmPlan()).toBeNull();
    expect(engine.host.fingerprint()).toBe(fp);
  });

  it('leaves out tiles that cannot take the tool, and says why', () => {
    const engine = new Engine2();
    const { size, kind } = engine.host.state;
    const water = kind.indexOf(KIND.water);
    engine.addStroke('road', [{ x: water % size, y: Math.floor(water / size) }, ...grassRow(engine, 2)]);
    const summary = engine.plan.summary();
    expect(summary.count).toBe(2);
    expect(summary.leftOut).toBe(1);
    expect(summary.reason).toContain('water');
  });

  it('refuses a plan the city budget cannot pay for', () => {
    const engine = new Engine2();
    engine.host.state.treasury = 3_000;
    engine.addStroke('road', grassRow(engine, 3));
    expect(engine.plan.summary()).toMatchObject({ short: true, shortBy: 3_000 });
    expect(engine.confirmPlan()).toBeNull();
  });

  it('a new stroke adds to the plan, without doubling tiles', () => {
    const engine = new Engine2();
    const row = grassRow(engine, 4);
    engine.addStroke('road', row.slice(0, 3));
    engine.addStroke('road', row.slice(2));
    expect(engine.plan.tiles).toHaveLength(4);
  });

  it('payday clears the undo steps; the clock runs through update', () => {
    let now = 0;
    const engine = new Engine2(undefined, () => now);
    engine.addStroke('road', grassRow(engine, 2));
    engine.confirmPlan();
    expect(engine.undoCount()).toBe(1);
    engine.host.state.clock.month = 1;
    engine.host.state.clock.day = 30;
    engine.host.state.clock.dayTick = 19;
    engine.host.state.clock.calendarStarted = 1;
    for (let n = 0; n < 5 && engine.undoCount() > 0; n++) {
      now += 250;
      engine.host.update();
    }
    expect(engine.undoCount()).toBe(0);
  });
});
