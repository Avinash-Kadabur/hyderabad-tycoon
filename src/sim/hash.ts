import type { State } from './state';

/** FNV-1a, 32 bit: feed it numbers one at a time. */
const FNV_OFFSET = 0x811c9dc5;
const FNV_PRIME = 0x01000193;

function addByte(hash: number, byte: number): number {
  return Math.imul(hash ^ (byte & 0xff), FNV_PRIME) >>> 0;
}

/** Adds a whole number as 4 bytes (negative numbers are fine). */
function addNumber(hash: number, value: number): number {
  let h = hash;
  for (let shift = 0; shift < 32; shift += 8) h = addByte(h, value >>> shift);
  return h;
}

/**
 * A stable fingerprint of the whole State. It walks the fields in one fixed order, so the same city
 * always gives the same number, whatever order things happened in.
 */
export function fingerprint(state: State): number {
  let h = FNV_OFFSET;
  const { clock } = state;
  for (const n of [
    state.size,
    state.seed,
    state.treasury,
    state.tijori,
    clock.tick,
    clock.calendarStarted,
    clock.dayTick,
    clock.day,
    clock.month,
    clock.year,
  ]) {
    h = addNumber(h, n);
  }
  for (const layer of [state.kind, state.level, state.owner, state.flags, state.height]) {
    h = addNumber(h, layer.length);
    for (let i = 0; i < layer.length; i++) h = addByte(h, layer[i]!);
  }
  return h;
}

/** The fingerprint as 8 hex digits, for logs and test failures. */
export function fingerprintHex(state: State): string {
  return fingerprint(state).toString(16).padStart(8, '0');
}
