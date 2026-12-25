import {
  DAYS_PER_MONTH,
  KIND,
  MONTHS_PER_YEAR,
  TICKS_PER_DAY,
  type State,
} from './state';
import type { SimEvent } from './commands';

/** True if any tile is a home. */
function hasHome(state: State): boolean {
  return state.kind.includes(KIND.homes);
}

/**
 * Advances the clock by one tick. Speeds and pause belong to the host; this takes one tick at a time.
 * The calendar waits for the first home: until one exists, only `clock.tick` counts.
 */
export function tick(state: State, out: SimEvent[]): void {
  const clock = state.clock;
  clock.tick++;

  if (!clock.calendarStarted) {
    if (!hasHome(state)) return;
    clock.calendarStarted = 1;
    clock.dayTick = 0;
    out.push({ t: 'calendarStarted' });
    return;
  }

  clock.dayTick++;
  if (clock.dayTick < TICKS_PER_DAY) return;
  clock.dayTick = 0;
  clock.day++;
  if (clock.day <= DAYS_PER_MONTH) return;
  clock.day = 1;
  clock.month++;
  if (clock.month > MONTHS_PER_YEAR) {
    clock.month = 1;
    clock.year++;
  }
  out.push({ t: 'monthStarted', month: clock.month, year: clock.year });
}
