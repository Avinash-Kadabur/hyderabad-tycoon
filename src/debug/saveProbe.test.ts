import { describe, expect, it } from 'vitest';
import { addResult, describeHistory, secondsLost } from './saveProbe';

describe('save probe maths', () => {
  it('counts seconds lost and never goes negative', () => {
    expect(secondsLost(120, 118)).toBe(2);
    expect(secondsLost(5, 5)).toBe(0);
    expect(secondsLost(5, 9)).toBe(0);
  });
  it('keeps the last 10 results', () => {
    let history = addResult([], { lost: 0, date: 'd0' });
    for (let i = 1; i <= 12; i++) history = addResult(history, { lost: i, date: `d${i}` });
    expect(history).toHaveLength(10);
    expect(history[0]!.lost).toBe(3);
    expect(history.at(-1)!.lost).toBe(12);
  });
  it('describes the history, with the worst try', () => {
    expect(describeHistory([])[0]).toContain('none yet');
    expect(describeHistory([{ lost: 1, date: 'a' }, { lost: 3, date: 'b' }])[0]).toContain('worst 3');
  });
});
