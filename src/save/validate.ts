// Checks a loaded record before the game trusts it: shape, sizes and value ranges.
// Returns every problem found, in plain words, so a quarantined save says what was wrong.
// This file must not import Phaser.
import { DAYS_PER_MONTH, FLAG, KIND, MONTHS_PER_YEAR, TICKS_PER_DAY } from '../sim/state';
import { LAYERS, base64ToBytes, type SaveRecord } from './saveFormat';

export type Validation = { ok: true; record: SaveRecord } | { ok: false; errors: string[] };

const MAX_SIZE = 256;
const MAX_MONEY = 1e12;
const MAX_KIND = Math.max(...Object.values(KIND));

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isInt = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v);

export function validateRecord(raw: unknown): Validation {
  const errors: string[] = [];
  if (!isRecord(raw)) return { ok: false, errors: ['the save is not an object'] };

  for (const key of ['formatVersion', 'savedAt', 'lastSeenAt']) {
    if (!isInt(raw[key]) || (raw[key] as number) < 0) errors.push(`${key} must be a whole number, 0 or more`);
  }

  const state = raw.state;
  if (!isRecord(state)) return { ok: false, errors: [...errors, 'state is missing'] };

  const size = state.size;
  if (!isInt(size) || size < 1 || size > MAX_SIZE) errors.push(`state.size must be a whole number from 1 to ${MAX_SIZE}`);
  if (!isInt(state.seed)) errors.push('state.seed must be a whole number');
  for (const key of ['treasury', 'tijori']) {
    const v = state[key];
    if (!isInt(v) || Math.abs(v) > MAX_MONEY) errors.push(`state.${key} must be whole rupees, within ${MAX_MONEY}`);
  }

  const clock = state.clock;
  if (!isRecord(clock)) {
    errors.push('state.clock is missing');
  } else {
    const range = (key: string, min: number, max: number) => {
      const v = clock[key];
      if (!isInt(v) || v < min || v > max) errors.push(`state.clock.${key} must be a whole number from ${min} to ${max}`);
    };
    range('tick', 0, Number.MAX_SAFE_INTEGER);
    range('calendarStarted', 0, 1);
    range('dayTick', 0, TICKS_PER_DAY - 1);
    range('day', 1, DAYS_PER_MONTH);
    range('month', 1, MONTHS_PER_YEAR);
    range('year', 1, 100_000);
  }

  const layers = state.layers;
  if (!isRecord(layers)) {
    errors.push('state.layers is missing');
  } else if (isInt(size) && size >= 1 && size <= MAX_SIZE) {
    for (const name of LAYERS) {
      const text = layers[name];
      if (typeof text !== 'string') {
        errors.push(`layer ${name} must be a base64 string`);
        continue;
      }
      let bytes: Uint8Array;
      try {
        bytes = base64ToBytes(text);
      } catch {
        errors.push(`layer ${name} is not valid base64`);
        continue;
      }
      if (bytes.length !== size * size) {
        errors.push(`layer ${name} has ${bytes.length} tiles, expected ${size * size}`);
        continue;
      }
      if (name === 'kind' && bytes.some((b) => b > MAX_KIND)) errors.push(`layer kind has a code above ${MAX_KIND}`);
      if (name === 'flags' && bytes.some((b) => (b & ~FLAG.FIXED) !== 0)) errors.push('layer flags has an unknown bit set');
    }
  }

  return errors.length === 0 ? { ok: true, record: raw as unknown as SaveRecord } : { ok: false, errors };
}
