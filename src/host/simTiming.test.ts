import { describe, expect, it } from 'vitest';
import { createSimHost } from './simHost';
import { createTimingWindow, setTickTimer } from './simTiming';

describe('simTiming', () => {
  it('averages over the batches it keeps and forgets old ones', () => {
    const w = createTimingWindow(8);
    w.add(4, 4);
    w.add(12, 4);
    expect(w.stats()).toEqual({ avg: 2, worst: 3, ticks: 8 });
    w.add(2, 4);
    expect(w.stats().ticks).toBe(8);
  });

  it('the host reports each batch of ticks only while a timer is set', () => {
    const seen: number[] = [];
    const host = createSimHost();
    host.advance(500);
    expect(seen).toEqual([]);
    setTickTimer((_ms, ticks) => seen.push(ticks));
    const ran = host.advance(200);
    setTickTimer(null);
    host.advance(200);
    expect(seen).toEqual([ran]);
  });
});
