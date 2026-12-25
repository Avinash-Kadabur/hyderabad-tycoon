// Migrations: `migrations[n]` turns a record of version n into version n + 1.
// Each one is a pure function (no clock, no randomness, no storage) with its own test and fixture.
// Version 1 is the first format, so the list is empty. To add version 2:
//   1. bump CURRENT_FORMAT_VERSION in saveFormat.ts to 2,
//   2. add `1: (record) => ({ ...record, formatVersion: 2, ...the changes })` below,
//   3. commit a fixture of a real v1 city and a test that it migrates and validates.
// This file must not import Phaser.
import { CURRENT_FORMAT_VERSION } from './saveFormat';

/** An old record, before validation: its shape is only known to the migration that reads it. */
export type RawRecord = Record<string, unknown> & { formatVersion: number };
export type Migration = (record: RawRecord) => RawRecord;

export const migrations: Record<number, Migration> = {};

/**
 * Runs the steps from the record's version up to the current one. Throws if a step is missing or
 * does not move the version up by exactly one.
 */
export function migrate(
  record: RawRecord,
  steps: Record<number, Migration> = migrations,
  target: number = CURRENT_FORMAT_VERSION,
): RawRecord {
  let current = record;
  while (current.formatVersion < target) {
    const from = current.formatVersion;
    const step = steps[from];
    if (!step) throw new Error(`no migration from format ${from}`);
    current = step(current);
    if (current.formatVersion !== from + 1) {
      throw new Error(`migration from format ${from} produced format ${current.formatVersion}`);
    }
  }
  return current;
}
