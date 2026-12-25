import { describe, expect, it } from 'vitest';
import { createCommand } from './commands';
import { createState, KIND, TICKS_PER_DAY, DAYS_PER_MONTH, MONTHS_PER_YEAR, TICKS_PER_SECOND } from './state';
import { tick } from './tick';
import type { SimEvent } from './commands';

const TICKS_PER_MONTH = TICKS_PER_DAY * DAYS_PER_MONTH;

function withHome() {
  const state = createState(1591);
  // Find a spot of grass and zone it.
  const i = state.kind.indexOf(KIND.grass, 2000);
  createCommand('homes', i % state.size, Math.floor(i / state.size)).apply(state);
  return state;
}

describe('tick', () => {
  it('keeps the calendar still until the first home exists', () => {
    const state = createState(1591);
    const out: SimEvent[] = [];
    for (let n = 0; n < 500; n++) tick(state, out);
    expect(state.clock.tick).toBe(500);
    expect(state.clock).toMatchObject({ calendarStarted: 0, day: 1, month: 1, year: 1 });
    expect(out).toEqual([]);
  });

  it('starts the calendar at Year 1, January 1 on the first tick after a home', () => {
    const state = withHome();
    const out: SimEvent[] = [];
    tick(state, out);
    expect(out).toEqual([{ t: 'calendarStarted' }]);
    expect(state.clock).toMatchObject({ calendarStarted: 1, day: 1, month: 1, year: 1 });
  });

  it('runs 20 ticks a day, 30 days a month, 12 months a year', () => {
    const state = withHome();
    const out: SimEvent[] = [];
    tick(state, out); // calendar starts
    for (let n = 0; n < TICKS_PER_DAY; n++) tick(state, out);
    expect(state.clock).toMatchObject({ day: 2, dayTick: 0 });
    for (let n = 0; n < TICKS_PER_MONTH - TICKS_PER_DAY; n++) tick(state, out);
    expect(state.clock).toMatchObject({ day: 1, month: 2, year: 1 });
    for (let n = 0; n < TICKS_PER_MONTH * (MONTHS_PER_YEAR - 1); n++) tick(state, out);
    expect(state.clock).toMatchObject({ day: 1, month: 1, year: 2 });
    expect(out.filter((e) => e.t === 'monthStarted')).toHaveLength(MONTHS_PER_YEAR);
  });

  it('makes a game month 60 seconds at 10 ticks a second', () => {
    expect(TICKS_PER_MONTH / TICKS_PER_SECOND).toBe(60);
  });
});
