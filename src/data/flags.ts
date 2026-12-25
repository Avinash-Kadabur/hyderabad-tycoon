// Feature flags: switches that hide half-built features so the live game stays playable.
// This file is plain data and small helpers; it must not import Phaser.

/** The localStorage key that turns saving on in one browser (set it to "1"). */
export const SAVE_SWITCH_KEY = 'flag:save';

/** What a flag check looks at. Passed in so tests need no browser. */
export interface FlagEnv {
  /** The address's query string, like "?demo&save". */
  search: string;
  /** localStorage, or null if the browser has none (or refuses it). */
  storage: { getItem(key: string): string | null } | null;
}

// src/data is type-checked without the DOM, so the browser's globals are described by hand.
interface BrowserGlobals {
  location?: { search?: string };
  localStorage?: FlagEnv['storage'];
}

function browserEnv(): FlagEnv {
  const g = globalThis as unknown as BrowserGlobals;
  let storage: FlagEnv['storage'] = null;
  try {
    storage = g.localStorage ?? null;
  } catch {
    storage = null; // some browsers throw when storage is blocked
  }
  return { search: g.location?.search ?? '', storage };
}

/**
 * Saving is off for everyone except when `?save` is in the address or the localStorage switch is set.
 * It stays that way until 0.2.0 (chapter 9, step 2).
 */
export function isSavingEnabled(env: FlagEnv = browserEnv()): boolean {
  if (/[?&]save(?:[=&]|$)/.test(env.search)) return true; // `?save`, but not `?saveprobe`
  try {
    return env.storage?.getItem(SAVE_SWITCH_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * The step 2 engine (State, commands, SimHost, ✓ to build, undo, the new pills) is on only with `?engine=2`.
 * Without it the game is exactly step 1's.
 */
export function isEngine2Enabled(env: FlagEnv = browserEnv()): boolean {
  return /[?&]engine=2(?:&|$)/.test(env.search);
}

/** All flags in one place, so the rest of the game asks `flags.saving()` and never reads the address itself. */
export const flags = {
  saving: (env?: FlagEnv): boolean => isSavingEnabled(env),
  engine2: (env?: FlagEnv): boolean => isEngine2Enabled(env),
};
