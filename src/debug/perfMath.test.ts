import { describe, expect, it } from 'vitest';
import { estimateRefreshHz, median, percentile } from './perfMath';

describe('median', () => {
  it('handles empty, odd and even lists', () => {
    expect(median([])).toBe(0);
    expect(median([5, 1, 3])).toBe(3);
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });
  it('does not change its input', () => {
    const list = [3, 1, 2];
    median(list);
    expect(list).toEqual([3, 1, 2]);
  });
});

describe('percentile', () => {
  const hundred = Array.from({ length: 100 }, (_, i) => i + 1);
  it('gives the slowest-5% threshold', () => {
    expect(percentile(hundred, 0.95)).toBe(95);
    expect(percentile(hundred, 1)).toBe(100);
  });
  it('copes with tiny and empty lists', () => {
    expect(percentile([], 0.95)).toBe(0);
    expect(percentile([7], 0.95)).toBe(7);
    expect(percentile([1, 2, 3], 0)).toBe(1);
  });
});

describe('estimateRefreshHz', () => {
  const steady = (ms: number) => Array.from({ length: 60 }, () => ms);
  it('reads 60, 90 and 120 Hz screens', () => {
    expect(estimateRefreshHz(steady(16.7))).toBe(60);
    expect(estimateRefreshHz(steady(11.1))).toBe(90);
    expect(estimateRefreshHz(steady(8.3))).toBe(120);
  });
  it('ignores stalls and needs enough samples', () => {
    expect(estimateRefreshHz([...steady(8.3), 500, 900])).toBe(120);
    expect(estimateRefreshHz([16.7, 16.7])).toBeNull();
  });
});
