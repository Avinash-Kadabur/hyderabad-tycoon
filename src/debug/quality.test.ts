import { describe, expect, it } from 'vitest';
import { chooseQuality } from './quality';

describe('chooseQuality', () => {
  it('obeys ?quality=low and ?quality=high', () => {
    expect(chooseQuality({ search: '?quality=low', deviceMemory: 8 })).toBe('low');
    expect(chooseQuality({ search: '?quality=high', deviceMemory: 1 })).toBe('high');
    expect(chooseQuality({ search: '?perf&quality=low', deviceMemory: undefined })).toBe('low');
  });
  it('starts phones with 2 GB or less on Low', () => {
    expect(chooseQuality({ search: '', deviceMemory: 2 })).toBe('low');
    expect(chooseQuality({ search: '', deviceMemory: 0.5 })).toBe('low');
  });
  it('starts everything else on High, including browsers that do not report memory', () => {
    expect(chooseQuality({ search: '', deviceMemory: 4 })).toBe('high');
    expect(chooseQuality({ search: '', deviceMemory: undefined })).toBe('high');
  });
  it('ignores unknown quality values', () => {
    expect(chooseQuality({ search: '?quality=ultra', deviceMemory: 2 })).toBe('low');
    expect(chooseQuality({ search: '?quality=', deviceMemory: 8 })).toBe('high');
  });
});
