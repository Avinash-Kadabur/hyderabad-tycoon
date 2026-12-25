// When to save: soon after changes (but not more than every 2 s) and always as the page goes away.
// The save function is passed in, so this file knows nothing about storage and is easy to test.

/** The least time between two saves from `requestSave`. */
export const SAVE_INTERVAL_MS = 2000;

export interface LifecycleTargets {
  /** Gets `pagehide`. */
  page: Pick<EventTarget, 'addEventListener' | 'removeEventListener'>;
  /** Gets `visibilitychange`, and says whether the page is hidden. */
  doc: Pick<EventTarget, 'addEventListener' | 'removeEventListener'> & { visibilityState: string };
}

export interface SaveLifecycle {
  /** "Something changed": saves now if the last save was 2 s ago or more, otherwise once, when the 2 s are up. */
  requestSave(): void;
  /** Saves right now, whatever the throttle says. */
  saveNow(): void;
  /** Removes the listeners and any waiting save. */
  dispose(): void;
}

export function createSaveLifecycle(
  save: () => void | Promise<void>,
  targets: LifecycleTargets = { page: window, doc: document },
): SaveLifecycle {
  let lastSave = -Infinity;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const run = (): void => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    lastSave = Date.now();
    // A failed save must not break the game; the next request tries again.
    const failed = (error: unknown): void => console.warn('save failed', error);
    try {
      void Promise.resolve(save()).catch(failed);
    } catch (error) {
      failed(error);
    }
  };

  const requestSave = (): void => {
    if (timer !== null) return; // one is already waiting
    const wait = lastSave + SAVE_INTERVAL_MS - Date.now();
    if (wait <= 0) run();
    else timer = setTimeout(run, wait);
  };

  const onHide = (): void => run();
  const onVisibility = (): void => {
    if (targets.doc.visibilityState === 'hidden') run();
  };
  targets.page.addEventListener('pagehide', onHide);
  targets.doc.addEventListener('visibilitychange', onVisibility);

  return {
    requestSave,
    saveNow: run,
    dispose() {
      if (timer !== null) clearTimeout(timer);
      timer = null;
      targets.page.removeEventListener('pagehide', onHide);
      targets.doc.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
