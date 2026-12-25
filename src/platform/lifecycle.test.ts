import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SAVE_INTERVAL_MS, createSaveLifecycle, type LifecycleTargets } from './lifecycle';

function fakeTargets() {
  const page = new EventTarget();
  const doc = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  return { page, doc, targets: { page, doc } as LifecycleTargets };
}

describe('createSaveLifecycle', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('requestSave saves at most once every 2 s', () => {
    const save = vi.fn();
    const { targets } = fakeTargets();
    const life = createSaveLifecycle(save, targets);

    life.requestSave(); // first one goes straight away
    expect(save).toHaveBeenCalledTimes(1);
    for (let i = 0; i < 10; i++) {
      vi.advanceTimersByTime(100);
      life.requestSave(); // a burst inside the 2 s
    }
    expect(save).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(SAVE_INTERVAL_MS); // the waiting one fires, once
    expect(save).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(10 * SAVE_INTERVAL_MS); // nothing more was asked for
    expect(save).toHaveBeenCalledTimes(2);

    life.requestSave(); // long enough since the last save: immediate again
    expect(save).toHaveBeenCalledTimes(3);
    life.dispose();
  });

  it('saveNow saves at once and cancels a waiting save', () => {
    const save = vi.fn();
    const { targets } = fakeTargets();
    const life = createSaveLifecycle(save, targets);
    life.requestSave();
    life.requestSave(); // waiting
    life.saveNow();
    expect(save).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(5000);
    expect(save).toHaveBeenCalledTimes(2);
    life.dispose();
  });

  it('saves on pagehide and when the page turns hidden, not when it turns visible', () => {
    const save = vi.fn();
    const { page, doc, targets } = fakeTargets();
    const life = createSaveLifecycle(save, targets);
    page.dispatchEvent(new Event('pagehide'));
    expect(save).toHaveBeenCalledTimes(1);
    doc.visibilityState = 'visible';
    doc.dispatchEvent(new Event('visibilitychange'));
    expect(save).toHaveBeenCalledTimes(1);
    doc.visibilityState = 'hidden';
    doc.dispatchEvent(new Event('visibilitychange'));
    expect(save).toHaveBeenCalledTimes(2);
    life.dispose();
    page.dispatchEvent(new Event('pagehide'));
    expect(save).toHaveBeenCalledTimes(2);
  });

  it('a failing save does not throw', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { targets } = fakeTargets();
    const life = createSaveLifecycle(() => Promise.reject(new Error('disk full')), targets);
    expect(() => life.saveNow()).not.toThrow();
    await vi.advanceTimersByTimeAsync(0);
    expect(warn).toHaveBeenCalled();
    life.dispose();
    warn.mockRestore();
  });
});
