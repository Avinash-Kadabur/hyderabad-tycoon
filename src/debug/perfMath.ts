// The maths behind ?perf. Plain functions, no browser needed.

/** Median of a list (0 for an empty list). */
export function median(values: readonly number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

/**
 * The value that `fraction` of the list is at or below (nearest-rank method). `percentile(times, 0.95)` is the
 * frame time that only the slowest 5% of frames exceed.
 */
export function percentile(values: readonly number[], fraction: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const rank = Math.ceil(fraction * sorted.length);
  return sorted[Math.min(sorted.length - 1, Math.max(0, rank - 1))]!;
}

/**
 * Estimates the screen's refresh rate (Hz) from requestAnimationFrame gaps in milliseconds. Gaps over 100 ms
 * (tab in the background, a stall) are ignored. The median keeps the odd slow frame from skewing it.
 * Returns null until there are at least `minSamples` usable gaps.
 */
export function estimateRefreshHz(gaps: readonly number[], minSamples = 20): number | null {
  const usable = gaps.filter((g) => g > 1 && g <= 100);
  if (usable.length < minSamples) return null;
  return Math.round(1000 / median(usable));
}
