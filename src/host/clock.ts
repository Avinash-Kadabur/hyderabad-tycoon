// The fixed-step clock: turns real elapsed time into a whole number of sim ticks.
// Pure and unit-tested; it never touches the DOM or Phaser, and its time source can be swapped for tests.
import { TICKS_PER_SECOND } from '../sim/state';

export type Speed = 0 | 1 | 2 | 3;

/** Game time one tick covers at x1: 100 ms (10 ticks a second). */
export const TICK_MS = 1000 / TICKS_PER_SECOND;

/**
 * The most game time one call may add (chapter 7: "no frame runs more than a quarter of a second of game time").
 * After a stutter, a long gap or a tab that was hidden, the game slows down a little instead of racing to catch up,
 * which would freeze the screen. Long absences are the job of an offline summary, never of running ticks.
 * The cap applies after the speed multiplier, so it is at most 2 ticks per call, whatever the speed.
 */
export const MAX_GAME_MS_PER_CALL = 250;

/** Where "now" comes from, in milliseconds. The real one is `performance.now`; tests pass their own. */
export type TimeSource = () => number;

export interface Clock {
  speed: Speed;
  /** Takes real elapsed milliseconds and returns how many ticks to run now. */
  advance(realMs: number): number;
  /** Reads the time source, advances by the time since the last call (or since creation). */
  update(): number;
  /** Forget the gap: the next `update()` counts from now. Use it after resuming from the background. */
  reset(): void;
  /** How far into the next tick we are, 0 up to (not including) 1, for smooth movers. */
  alpha(): number;
}

export function createClock(now: TimeSource = () => performance.now()): Clock {
  let acc = 0; // game ms waiting to become a tick, always below TICK_MS after advance()
  let lastMs = now();

  const clock: Clock = {
    speed: 1,
    advance(realMs) {
      if (clock.speed === 0) return 0; // paused: nothing is stored, so unpausing doesn't burst
      acc += Math.min(Math.max(0, realMs) * clock.speed, MAX_GAME_MS_PER_CALL);
      const ticks = Math.floor(acc / TICK_MS);
      acc -= ticks * TICK_MS;
      return ticks;
    },
    update() {
      const t = now();
      const realMs = t - lastMs;
      lastMs = t;
      return clock.advance(realMs);
    },
    reset() {
      lastMs = now();
      acc = 0;
    },
    alpha: () => acc / TICK_MS,
  };
  return clock;
}
