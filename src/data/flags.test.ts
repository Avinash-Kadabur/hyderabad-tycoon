import { describe, expect, it } from 'vitest';
import { SAVE_SWITCH_KEY, isEngine2Enabled, isSavingEnabled } from './flags';

const storage = (value: string | null) => ({ getItem: (k: string) => (k === SAVE_SWITCH_KEY ? value : null) });

describe('saving flag', () => {
  it('is off by default', () => {
    expect(isSavingEnabled({ search: '', storage: storage(null) })).toBe(false);
    expect(isSavingEnabled({ search: '?demo', storage: null })).toBe(false);
  });
  it('is on with ?save or the localStorage switch', () => {
    expect(isSavingEnabled({ search: '?demo&save', storage: null })).toBe(true);
    expect(isSavingEnabled({ search: '', storage: storage('1') })).toBe(true);
    expect(isSavingEnabled({ search: '?saveprobe', storage: null })).toBe(false);
  });
});

describe('engine2 flag', () => {
  it('is off unless ?engine=2 is in the address', () => {
    expect(isEngine2Enabled({ search: '', storage: null })).toBe(false);
    expect(isEngine2Enabled({ search: '?demo&engine=1', storage: null })).toBe(false);
    expect(isEngine2Enabled({ search: '?engine=22', storage: null })).toBe(false);
    expect(isEngine2Enabled({ search: '?demo&engine=2', storage: null })).toBe(true);
    expect(isEngine2Enabled({ search: '?engine=2&save', storage: null })).toBe(true);
  });
});
