// The whole city as plain numbers and typed arrays: no classes, no hidden state, easy to save and fingerprint.
import { MAP_SEED, MAP_SIZE, START_MONEY } from '../config';
import { placeFixedParts } from './corridors';
import { generateTerrain } from './terrain';
import { generateHeight } from './water';

/** Tile kind codes, stored in `State.kind`. 0 to 7 are step 1's kinds; 8 and up are the fixed parts. */
export const KIND = {
  grass: 0,
  trees: 1,
  water: 2,
  rock: 3,
  road: 4,
  homes: 5,
  shops: 6,
  offices: 7,
  highway: 8,
  substation: 9,
  rail: 10,
} as const;
export type KindCode = (typeof KIND)[keyof typeof KIND];

/** Bits of `State.flags`. FIXED marks the map's fixed parts: nothing can build on them or bulldoze them. */
export const FLAG = { FIXED: 1 } as const;

/** Your own money, the Tijori, at the start. */
export const START_TIJORI = 50_000;

/** Ticks a second, ticks a game day, days a month, months a year. */
export const TICKS_PER_SECOND = 10;
export const TICKS_PER_DAY = 20;
export const DAYS_PER_MONTH = 30;
export const MONTHS_PER_YEAR = 12;

export interface Clock {
  /** Every tick taken since the city was made. */
  tick: number;
  /** 0 until the first home exists; then 1. The calendar below holds still until then. */
  calendarStarted: number;
  /** Ticks into the current day, 0 to 19. */
  dayTick: number;
  /** 1 to 30. */
  day: number;
  /** 1 to 12. */
  month: number;
  /** Starts at 1. */
  year: number;
}

export interface State {
  size: number;
  seed: number;
  /** The city budget, in whole rupees. */
  treasury: number;
  /** Your own money, in whole rupees. */
  tijori: number;
  clock: Clock;
  /** One entry per tile, row by row (index = y * size + x). */
  kind: Uint8Array;
  level: Uint8Array;
  owner: Uint8Array;
  flags: Uint8Array;
  /** How high the ground is, 0 to 255 (hidden; made once, used from step 11). */
  height: Uint8Array;
}

const KIND_BY_NAME: Record<string, KindCode> = {
  grass: KIND.grass,
  trees: KIND.trees,
  water: KIND.water,
  rock: KIND.rock,
  road: KIND.road,
  homes: KIND.homes,
  shops: KIND.shops,
  offices: KIND.offices,
};

const FIXED_KIND = {
  highway: KIND.highway,
  substation: KIND.substation,
  rail: KIND.rail,
} as const;

/** A brand-new city: the current terrain, then the fixed parts on top. */
export function createState(seed: number = MAP_SEED, size: number = MAP_SIZE): State {
  const terrain = generateTerrain(size, seed);
  const count = size * size;
  const kind = new Uint8Array(count);
  for (let i = 0; i < count; i++) kind[i] = KIND_BY_NAME[terrain[i]!]!;
  const flags = new Uint8Array(count);

  const fixed = placeFixedParts(size, seed, (x, y) => kind[y * size + x] === KIND.water);
  for (const { x, y, part } of fixed) {
    const i = y * size + x;
    flags[i] = (flags[i] ?? 0) | FLAG.FIXED;
    // The Musi band keeps its land (it is only kept free); the others replace what was there.
    if (part !== 'band') kind[i] = FIXED_KIND[part];
  }

  return {
    size,
    seed,
    treasury: START_MONEY,
    tijori: START_TIJORI,
    clock: { tick: 0, calendarStarted: 0, dayTick: 0, day: 1, month: 1, year: 1 },
    kind,
    level: new Uint8Array(count),
    owner: new Uint8Array(count),
    flags,
    height: generateHeight(seed, size),
  };
}

/** A full independent copy (handy for tests and tools; commands use small undo patches instead). */
export function cloneState(state: State): State {
  return {
    ...state,
    clock: { ...state.clock },
    kind: state.kind.slice(),
    level: state.level.slice(),
    owner: state.owner.slice(),
    flags: state.flags.slice(),
    height: state.height.slice(),
  };
}
