// Where saves live. A small interface with two implementations: IndexedDB for the browser and a
// plain in-memory one for tests (Vitest runs in Node, which has no IndexedDB).
//
// Slots: 'main' (the save), 'backup' (one rolling copy of the previous main), 'slot:premigration'
// (a copy of the old save, taken before any migration) and a separate quarantine store where a broken
// save is set aside. Nothing here ever deletes from quarantine.
// This file must not import Phaser.
import { migrate, type RawRecord } from './migrations';
import { CURRENT_FORMAT_VERSION, decodeState, encodeState, type SaveRecord } from './saveFormat';
import { validateRecord } from './validate';
import type { State } from '../sim/state';

export const SLOT = { main: 'main', backup: 'backup', premigration: 'slot:premigration' } as const;
export type Slot = (typeof SLOT)[keyof typeof SLOT];

/** A broken save, kept for a later fix to rescue. */
export interface QuarantineEntry {
  at: number;
  slot: Slot;
  errors: string[];
  /** The save exactly as it was found. */
  data: unknown;
}

export interface SaveStore {
  get(slot: Slot): Promise<unknown | null>;
  put(slot: Slot, value: unknown): Promise<void>;
  remove(slot: Slot): Promise<void>;
  addQuarantine(entry: QuarantineEntry): Promise<void>;
  listQuarantine(): Promise<QuarantineEntry[]>;
}

// ---- In memory (tests, and test scenes that must never save) ----

export function createMemoryStore(): SaveStore {
  const slots = new Map<Slot, unknown>();
  const quarantine: QuarantineEntry[] = [];
  return {
    // structuredClone, like IndexedDB: later changes to the caller's object never leak in.
    get: async (slot) => (slots.has(slot) ? structuredClone(slots.get(slot)) : null),
    put: async (slot, value) => void slots.set(slot, structuredClone(value)),
    remove: async (slot) => void slots.delete(slot),
    addQuarantine: async (entry) => void quarantine.push(structuredClone(entry)),
    listQuarantine: async () => structuredClone(quarantine),
  };
}

// ---- IndexedDB ----

const DB_NAME = 'game';
const SAVES = 'saves';
const QUARANTINE = 'quarantine';

function request<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Resolves when the transaction has committed, not just when the request was queued. */
function committed(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export function createIndexedDbStore(name: string = DB_NAME): SaveStore {
  let dbPromise: Promise<IDBDatabase> | null = null;
  const open = (): Promise<IDBDatabase> => {
    dbPromise ??= new Promise((resolve, reject) => {
      const req = indexedDB.open(name, 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore(SAVES);
        req.result.createObjectStore(QUARANTINE, { autoIncrement: true });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  };

  return {
    async get(slot) {
      const db = await open();
      const value = await request(db.transaction(SAVES).objectStore(SAVES).get(slot));
      return value ?? null;
    },
    async put(slot, value) {
      const tx = (await open()).transaction(SAVES, 'readwrite');
      tx.objectStore(SAVES).put(value, slot);
      await committed(tx);
    },
    async remove(slot) {
      const tx = (await open()).transaction(SAVES, 'readwrite');
      tx.objectStore(SAVES).delete(slot);
      await committed(tx);
    },
    async addQuarantine(entry) {
      const tx = (await open()).transaction(QUARANTINE, 'readwrite');
      tx.objectStore(QUARANTINE).add(entry);
      await committed(tx);
    },
    async listQuarantine() {
      const db = await open();
      return request(db.transaction(QUARANTINE).objectStore(QUARANTINE).getAll());
    },
  };
}

// ---- Save and load ----

export type LoadResult =
  /** `source` says which slot was used, so the game can say so plainly. `migrated` is true if a migration ran. */
  | { status: 'loaded'; state: State; source: Slot; migrated: boolean; quarantined: number }
  /** Nothing usable. `quarantined` is how many broken saves were set aside on the way. */
  | { status: 'empty'; quarantined: number }
  /** A save from a newer game (an old cached version is running). It is left untouched. */
  | { status: 'tooNew'; formatVersion: number; quarantined: number };

/**
 * Writes the state to the main slot. The old main save becomes the rolling backup, but only if it is
 * still valid, so a good backup is never replaced by a broken one.
 */
export async function save(store: SaveStore, state: State, now: number = Date.now()): Promise<void> {
  const old = await store.get(SLOT.main);
  if (old !== null && validateRecord(old).ok) await store.put(SLOT.backup, old);
  await store.put(SLOT.main, encodeState(state, now));
}

type Opened =
  | { kind: 'ok'; record: SaveRecord; migrated: boolean }
  | { kind: 'tooNew'; formatVersion: number }
  | { kind: 'broken'; errors: string[] };

/** Migrates (after taking the premigration copy) and validates one raw save. Never touches the main or backup slots. */
async function open(store: SaveStore, raw: unknown): Promise<Opened> {
  const version = (raw as { formatVersion?: unknown } | null)?.formatVersion;
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
    return { kind: 'broken', errors: ['formatVersion must be a whole number, 1 or more'] };
  }
  if (version > CURRENT_FORMAT_VERSION) return { kind: 'tooNew', formatVersion: version };

  let migrated = false;
  let current = raw;
  if (version < CURRENT_FORMAT_VERSION) {
    await store.put(SLOT.premigration, raw); // the old save, before anything changes it
    try {
      current = migrate(raw as RawRecord);
      migrated = true;
    } catch (error) {
      return { kind: 'broken', errors: [`migration failed: ${error instanceof Error ? error.message : String(error)}`] };
    }
  }
  const result = validateRecord(current);
  return result.ok ? { kind: 'ok', record: result.record, migrated } : { kind: 'broken', errors: result.errors };
}

/**
 * Load order: the main save, then the backup. A broken save is moved to quarantine (never deleted) and
 * its slot is cleared. A save newer than this game is refused and left alone; if it is the main save,
 * the premigration copy (older, so this game can read it) is tried before the backup.
 */
export async function load(store: SaveStore, now: number = Date.now()): Promise<LoadResult> {
  let quarantined = 0;
  let tooNew: number | null = null;
  const order: Slot[] = [SLOT.main, SLOT.backup];

  for (let n = 0; n < order.length; n++) {
    const slot = order[n]!;
    const raw = await store.get(slot);
    if (raw === null) continue;
    const opened = await open(store, raw);
    if (opened.kind === 'ok') {
      return { status: 'loaded', state: decodeState(opened.record), source: slot, migrated: opened.migrated, quarantined };
    }
    if (opened.kind === 'tooNew') {
      tooNew ??= opened.formatVersion;
      if (slot === SLOT.main) order.splice(1, 0, SLOT.premigration); // a rolled-back game can read the old copy
      continue;
    }
    await store.addQuarantine({ at: now, slot, errors: opened.errors, data: raw });
    await store.remove(slot);
    quarantined++;
  }
  return tooNew !== null ? { status: 'tooNew', formatVersion: tooNew, quarantined } : { status: 'empty', quarantined };
}
