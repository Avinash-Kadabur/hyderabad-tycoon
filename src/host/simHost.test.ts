import { describe, expect, it } from 'vitest';
import { createSimHost, type HostEvent } from './simHost';
import { MAX_GAME_MS_PER_CALL, TICK_MS } from './clock';
import { createUndoStack } from './undo';
import { KIND } from '../sim/state';
import { fingerprint } from '../sim/hash';

/** Plays `seconds` of real time in frames of `frameMs`, returns the ticks run. */
function play(host: ReturnType<typeof createSimHost>, seconds: number, frameMs: number): number {
  let ticks = 0;
  for (let t = 0; t < seconds * 1000 - 1e-6; t += frameMs) ticks += host.advance(frameMs);
  return ticks;
}

/** Finds a plain grass tile. */
function grass(host: ReturnType<typeof createSimHost>): { x: number; y: number } {
  const i = host.state.kind.indexOf(KIND.grass, 2000);
  return { x: i % host.state.size, y: Math.floor(i / host.state.size) };
}

describe('clock through the host', () => {
  it('runs 600 ticks in 60 s at x1, at 60 fps and at 30 fps', () => {
    for (const frameMs of [1000 / 60, 1000 / 30]) {
      const host = createSimHost();
      expect(Math.abs(play(host, 60, frameMs) - 600)).toBeLessThanOrEqual(10);
    }
  });

  it('runs 1,800 ticks in 60 s at x3, and none while paused', () => {
    const fast = createSimHost();
    fast.setSpeed(3);
    expect(Math.abs(play(fast, 60, 1000 / 60) - 1800)).toBeLessThanOrEqual(30);

    const paused = createSimHost();
    paused.setSpeed(0);
    expect(play(paused, 60, 1000 / 60)).toBe(0);
    expect(paused.state.clock.tick).toBe(0);
  });

  it('does not burst after unpausing', () => {
    const host = createSimHost();
    host.setSpeed(0);
    play(host, 30, 100);
    host.setSpeed(1);
    expect(host.advance(16)).toBe(0);
  });

  it('holds the catch-up cap after a 10-minute gap', () => {
    for (const speed of [1, 2, 3] as const) {
      const host = createSimHost();
      host.setSpeed(speed);
      expect(host.advance(10 * 60 * 1000)).toBe(Math.floor(MAX_GAME_MS_PER_CALL / TICK_MS));
    }
  });

  it('reads an injected time source', () => {
    let t = 0;
    const host = createSimHost({ now: () => t });
    t = 1000;
    expect(host.update()).toBe(2); // 1 s gap, capped to a quarter second
    t += 100;
    expect(host.update()).toBe(1);
  });
});

describe('undo', () => {
  it('goes up and down, and undo restores the fingerprint', () => {
    const host = createSimHost();
    const { x, y } = grass(host);
    const before = host.fingerprint();
    expect(host.undoCount()).toBe(0);
    expect(host.undo()).toBe(false);

    expect(host.confirm('road', x, y).ok).toBe(true);
    expect(host.undoCount()).toBe(1);
    expect(host.fingerprint()).not.toBe(before);

    expect(host.undo()).toBe(true);
    expect(host.undoCount()).toBe(0);
    expect(host.fingerprint()).toBe(before);
    expect(host.fingerprint()).toBe(fingerprint(host.state));
  });

  it('does not count refused builds', () => {
    const host = createSimHost();
    const { x, y } = grass(host);
    host.confirm('road', x, y);
    expect(host.confirm('road', x, y).ok).toBe(false);
    expect(host.undoCount()).toBe(1);
  });

  it('forgets the oldest step past its limit', () => {
    const stack = createUndoStack(2);
    const patch = { tiles: [], treasury: 0, tijori: 0 };
    for (let x = 0; x < 3; x++) stack.push({ tool: 'road', x, y: 0, patch });
    expect(stack.count()).toBe(2);
    expect(stack.pop()?.x).toBe(2);
    expect(stack.pop()?.x).toBe(1);
  });

  it('empties at payday', () => {
    const host = createSimHost();
    const { x, y } = grass(host);
    host.confirm('homes', x, y);
    expect(host.undoCount()).toBe(1);
    let months = 0;
    host.subscribe((e) => e.t === 'monthStarted' && months++);
    while (months === 0) host.advance(MAX_GAME_MS_PER_CALL);
    expect(host.undoCount()).toBe(0);
  });
});

describe('preview and confirm', () => {
  it('confirm after preview applies exactly the previewed cost', () => {
    const host = createSimHost();
    const { x, y } = grass(host);
    const preview = host.preview('road', x, y);
    expect(preview.ok).toBe(true);
    const before = host.state.treasury;
    const printBefore = host.fingerprint();
    host.preview('road', x, y);
    expect(host.fingerprint()).toBe(printBefore); // preview changed nothing
    const result = host.confirm('road', x, y);
    expect(result).toEqual(preview);
    expect(before - host.state.treasury).toBe(preview.ok ? preview.cost : -1);
  });

  it('tells listeners about events and date changes', () => {
    const host = createSimHost();
    const heard: HostEvent[] = [];
    const stop = host.subscribe((e) => heard.push(e));
    const { x, y } = grass(host);
    host.confirm('homes', x, y);
    expect(heard.map((e) => e.t)).toEqual(['tileChanged', 'walletChanged']);
    host.advance(TICK_MS);
    expect(heard.map((e) => e.t)).toContain('calendarStarted');
    expect(heard.map((e) => e.t)).toContain('dateChanged');
    stop();
    const count = heard.length;
    host.undo();
    expect(heard.length).toBe(count);
  });
});
