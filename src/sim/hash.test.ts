import { describe, expect, it } from 'vitest';
import { createCommand, type Command } from './commands';
import { fingerprint, fingerprintHex } from './hash';
import { createState } from './state';
import { tick } from './tick';

/** A free spot of grass for each index, away from the fixed parts. */
function run(commands: Command[]) {
  const state = createState(1591);
  for (const command of commands) command.apply(state);
  for (let n = 0; n < 200; n++) tick(state, []);
  return state;
}

const script = () => [createCommand('road', 32, 5), createCommand('homes', 33, 5), createCommand('shops', 31, 5)];

describe('fingerprint', () => {
  it('is the same for two runs from the same seed and commands', () => {
    expect(fingerprint(run(script()))).toBe(fingerprint(run(script())));
  });

  it('changes when a command differs', () => {
    const other = script();
    other[2] = createCommand('offices', 31, 5);
    expect(fingerprint(run(other))).not.toBe(fingerprint(run(script())));
  });

  it('changes with the seed and the clock', () => {
    expect(fingerprint(createState(7))).not.toBe(fingerprint(createState(1591)));
    const a = createState(1591);
    const b = createState(1591);
    tick(b, []);
    expect(fingerprint(a)).not.toBe(fingerprint(b));
  });

  it('prints as 8 hex digits', () => {
    expect(fingerprintHex(createState(1591))).toMatch(/^[0-9a-f]{8}$/);
  });
});
