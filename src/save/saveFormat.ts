// Save format 1: a State as a plain, JSON-safe record.
//
// Typed arrays are stored as base64 strings (one string per layer). That is compact, survives JSON and
// IndexedDB alike, and is the same encoding chapter 7 picks for backup files later.
// This file must not import Phaser.
import type { Clock, State } from '../sim/state';

/** The format this game writes. Bump once per release and add a migration (migrations.ts). */
export const CURRENT_FORMAT_VERSION = 1;

/** The five tile layers, in a fixed order. */
export const LAYERS = ['kind', 'level', 'owner', 'flags', 'height'] as const;
export type LayerName = (typeof LAYERS)[number];

export interface SavedState {
  size: number;
  seed: number;
  treasury: number;
  tijori: number;
  clock: Clock;
  /** Each layer as base64 of its bytes. */
  layers: Record<LayerName, string>;
}

export interface SaveRecord {
  formatVersion: number;
  /** Date.now() when written. */
  savedAt: number;
  /** Stamped on every save; picks the newest save after a rollback (chapter 7). */
  lastSeenAt: number;
  state: SavedState;
}

// ---- base64 (btoa/atob exist in browsers and in Node) ----

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000; // keeps String.fromCharCode's argument list small
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/** Throws if the text is not valid base64. */
export function base64ToBytes(text: string): Uint8Array {
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

// ---- State <-> record ----

export function encodeState(state: State, now: number = Date.now()): SaveRecord {
  return {
    formatVersion: CURRENT_FORMAT_VERSION,
    savedAt: now,
    lastSeenAt: now,
    state: {
      size: state.size,
      seed: state.seed,
      treasury: state.treasury,
      tijori: state.tijori,
      clock: { ...state.clock },
      layers: {
        kind: bytesToBase64(state.kind),
        level: bytesToBase64(state.level),
        owner: bytesToBase64(state.owner),
        flags: bytesToBase64(state.flags),
        height: bytesToBase64(state.height),
      },
    },
  };
}

/** Turns a record back into a State. Run `validateRecord` first: this trusts the record's shape. */
export function decodeState(record: SaveRecord): State {
  const s = record.state;
  return {
    size: s.size,
    seed: s.seed,
    treasury: s.treasury,
    tijori: s.tijori,
    clock: { ...s.clock },
    kind: base64ToBytes(s.layers.kind),
    level: base64ToBytes(s.layers.level),
    owner: base64ToBytes(s.layers.owner),
    flags: base64ToBytes(s.layers.flags),
    height: base64ToBytes(s.layers.height),
  };
}
