// A hook for ?simprof: tells a listener how long the sim took for each batch of ticks. Off (and free) until a listener is set.
// No DOM, no Phaser. The batch is timed as a whole (not tick by tick) because Safari's timer is too coarse for one tick.

/** Called with the real milliseconds a batch took and how many ticks were in it. */
export type TickTimer = (ms: number, ticks: number) => void;

let timer: TickTimer | null = null;

export function setTickTimer(next: TickTimer | null): void {
  timer = next;
}

export function getTickTimer(): TickTimer | null {
  return timer;
}

/** Keeps the last `keep` ticks' worth of timings and answers with the average and the slowest batch average. */
export function createTimingWindow(keep = 600) {
  const batches: { ms: number; ticks: number }[] = [];
  let ticksKept = 0;
  return {
    add(ms: number, ticks: number): void {
      if (ticks <= 0) return;
      batches.push({ ms, ticks });
      ticksKept += ticks;
      while (batches.length > 1 && ticksKept - batches[0]!.ticks >= keep) ticksKept -= batches.shift()!.ticks;
    },
    /** Average milliseconds per tick, the worst batch's per-tick average, and how many ticks that covers. */
    stats(): { avg: number; worst: number; ticks: number } {
      let ms = 0;
      let worst = 0;
      for (const b of batches) {
        ms += b.ms;
        worst = Math.max(worst, b.ms / b.ticks);
      }
      return { avg: ticksKept > 0 ? ms / ticksKept : 0, worst, ticks: ticksKept };
    },
  };
}
