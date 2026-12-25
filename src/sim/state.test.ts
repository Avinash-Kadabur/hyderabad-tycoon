import { describe, expect, it } from 'vitest';
import { START_MONEY } from '../config';
import { FLAG, KIND, START_TIJORI, cloneState, createState } from './state';

describe('createState', () => {
  const state = createState(1591);

  it('starts with the city budget and your Tijori', () => {
    expect(state.treasury).toBe(START_MONEY);
    expect(state.tijori).toBe(START_TIJORI);
  });

  it('has one entry per tile in every layer', () => {
    const n = state.size * state.size;
    for (const layer of [state.kind, state.level, state.owner, state.flags]) expect(layer.length).toBe(n);
  });

  it('places the fixed parts and flags them', () => {
    const count = (code: number) => state.kind.filter((k) => k === code).length;
    expect(count(KIND.highway)).toBeGreaterThan(0);
    expect(count(KIND.substation)).toBe(1);
    expect(count(KIND.rail)).toBe(state.size);
    for (let i = 0; i < state.kind.length; i++) {
      if (state.kind[i]! >= KIND.highway) expect(state.flags[i]! & FLAG.FIXED).toBe(FLAG.FIXED);
    }
  });

  it('is the same for the same seed and different for another', () => {
    expect(createState(1591)).toEqual(state);
    expect(createState(7).kind).not.toEqual(state.kind);
  });

  it('starts with the calendar waiting', () => {
    expect(state.clock).toEqual({ tick: 0, calendarStarted: 0, dayTick: 0, day: 1, month: 1, year: 1 });
  });

  it('clones independently', () => {
    const copy = cloneState(state);
    copy.kind[0] = KIND.road;
    copy.clock.tick = 9;
    expect(state.kind[0]).not.toBe(KIND.road);
    expect(state.clock.tick).toBe(0);
  });
});
