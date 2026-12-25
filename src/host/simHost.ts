// The host: owns the State and is the only way the game talks to the sim. No DOM, no Phaser.
import { applyUndo, createCommand, type Preview, type SimEvent, type Tool } from '../sim/commands';
import { fingerprint } from '../sim/hash';
import { createState, type State } from '../sim/state';
import { tick } from '../sim/tick';
import { getTickTimer } from './simTiming';
import { createClock, type Clock, type Speed, type TimeSource } from './clock';
import { createUndoStack, MAX_UNDO } from './undo';

/** What listeners hear: the sim's events, plus `dateChanged` when the day, month, year or calendar start moves. */
export type HostEvent = SimEvent | { t: 'dateChanged' };
export type Listener = (event: HostEvent) => void;

export interface SimHost {
  readonly state: State;
  /** What a build would do and cost. Changes nothing. */
  preview(tool: Tool, x: number, y: number): Preview;
  /** Applies the command, remembers how to undo it, tells listeners. Returns the preview it acted on. */
  confirm(tool: Tool, x: number, y: number): Preview;
  /** Undoes the newest step. False if there was nothing to undo. */
  undo(): boolean;
  undoCount(): number;
  /** Runs the ticks that `ms` of real time is worth, at the current speed. Returns how many ran. */
  advance(ms: number): number;
  /** Like `advance`, but measures the time itself with the clock's time source. */
  update(): number;
  setSpeed(speed: Speed): void;
  getSpeed(): Speed;
  clock: Clock;
  /** Returns a function that stops listening. */
  subscribe(listener: Listener): () => void;
  fingerprint(): number;
}

export interface SimHostOptions {
  state?: State;
  now?: TimeSource;
  undoLimit?: number;
}

export function createSimHost(options: SimHostOptions = {}): SimHost {
  const state = options.state ?? createState();
  const clock = createClock(options.now);
  const undoStack = createUndoStack(options.undoLimit ?? MAX_UNDO);
  const listeners = new Set<Listener>();

  const emit = (events: HostEvent[]): void => {
    for (const event of events) for (const listener of [...listeners]) listener(event);
  };

  function run(ticks: number): number {
    const c = state.clock;
    const before = [c.calendarStarted, c.day, c.month, c.year];
    const events: HostEvent[] = [];
    const timer = ticks > 0 ? getTickTimer() : null;
    const started = timer ? performance.now() : 0;
    for (let n = 0; n < ticks; n++) {
      const out: SimEvent[] = [];
      tick(state, out);
      // A new month is payday: your work is locked in, so there is nothing left to undo.
      if (out.some((e) => e.t === 'monthStarted')) undoStack.clear();
      events.push(...out);
    }
    if (timer) timer(performance.now() - started, ticks);
    if ([c.calendarStarted, c.day, c.month, c.year].some((v, i) => v !== before[i])) events.push({ t: 'dateChanged' });
    emit(events);
    return ticks;
  }

  return {
    state,
    clock,
    preview: (tool, x, y) => createCommand(tool, x, y).preview(state),
    confirm(tool, x, y) {
      const command = createCommand(tool, x, y);
      const preview = command.preview(state);
      if (!preview.ok) return preview;
      const { events, undo } = command.apply(state);
      undoStack.push({ tool, x, y, patch: undo });
      emit(events);
      return preview;
    },
    undo() {
      const record = undoStack.pop();
      if (!record) return false;
      emit(applyUndo(state, record.patch));
      return true;
    },
    undoCount: () => undoStack.count(),
    advance: (ms) => run(clock.advance(ms)),
    update: () => run(clock.update()),
    setSpeed(speed) {
      clock.speed = speed;
    },
    getSpeed: () => clock.speed,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    fingerprint: () => fingerprint(state),
  };
}
