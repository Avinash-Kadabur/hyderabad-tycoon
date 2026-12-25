// The game's one shared AudioContext and its one effects channel (a gain node). Every sound goes through the channel.
// The context is unlocked by the first `pointerup` and paused while the page is hidden. The browser objects are passed
// in, so the unlock, hide and resume logic is easy to test with fakes.

/** The part of an AudioContext this file uses. */
export interface ContextLike {
  state: string;
  destination: unknown;
  resume(): Promise<void>;
  suspend(): Promise<void>;
  createGain(): { connect(node: unknown): unknown };
}

type Listenable = Pick<EventTarget, 'addEventListener' | 'removeEventListener'>;

export interface EffectsTargets {
  /** Gets `pointerup`. */
  page: Listenable;
  /** Gets `visibilitychange`, and says whether the page is hidden. */
  doc: Listenable & { visibilityState: string };
}

export interface EffectsChannel<C extends ContextLike> {
  /** The shared context, made on first use, or null if the browser has none. */
  context(): C | null;
  /** The node every sound connects to (the effects channel), or null if there is no context. */
  output(): ReturnType<C['createGain']> | null;
  /** Removes the listeners. */
  dispose(): void;
}

export function createEffectsChannel<C extends ContextLike>(
  make: () => C | null,
  targets: EffectsTargets = { page: window, doc: document },
): EffectsChannel<C> {
  let ctx: C | null = null;
  let channel: ReturnType<C['createGain']> | null = null;
  let wasRunning = false; // was the context running when the page was hidden?

  const context = (): C | null => {
    if (!ctx) {
      ctx = make();
      if (ctx) {
        channel = ctx.createGain() as ReturnType<C['createGain']>;
        channel.connect(ctx.destination);
      }
    }
    return ctx;
  };

  // The first tap anywhere unlocks sound: make the context (if no sound has yet) and resume it.
  const unlock = (): void => {
    targets.page.removeEventListener('pointerup', unlock);
    if (targets.doc.visibilityState === 'hidden') return;
    void context()?.resume().catch(() => {});
  };

  const onVisibility = (): void => {
    if (!ctx) return;
    if (targets.doc.visibilityState === 'hidden') {
      wasRunning = ctx.state === 'running';
      if (wasRunning) void ctx.suspend().catch(() => {});
    } else if (wasRunning) {
      wasRunning = false;
      void ctx.resume().catch(() => {});
    }
  };

  targets.page.addEventListener('pointerup', unlock);
  targets.doc.addEventListener('visibilitychange', onVisibility);

  return {
    context,
    output: () => (context() ? channel : null),
    dispose() {
      targets.page.removeEventListener('pointerup', unlock);
      targets.doc.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
