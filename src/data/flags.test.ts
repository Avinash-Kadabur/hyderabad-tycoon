import { describe, expect, it } from 'vitest';
import { SAVE_SWITCH_KEY, isSavingEnabled } from './flags';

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
