// The step 2 engine, in one place: the SimHost, the city view the scene reads, the ghost plan and the undo steps.
// No Phaser and no page here; the screens and the scene plug into it.
import { createSimHost, type SimHost } from '../host/simHost';
import type { BuildTool } from '../sim/city';
import type { Point } from '../render/iso';
import type { State } from '../sim/state';
import { GhostPlan } from './ghostPlan';
import { HostCity } from './hostCity';

export interface UndoResult {
  /** Tiles put back. */
  tiles: number;
  /** Rupees returned to the city budget. */
  refund: number;
}

export class Engine2 {
  readonly host: SimHost;
  readonly city: HostCity;
  readonly plan: GhostPlan;
  /** Called after the city changed because of the player (a ✓ or an undo), so saving can follow. */
  afterChange: () => void = () => {};
  /** Tiles per ✓, newest last. The player undoes a whole ✓ at a time; the host undoes one tile at a time. */
  private batches: number[] = [];

  constructor(state?: State, now?: () => number) {
    this.host = createSimHost({ state, now });
    this.city = new HostCity(this.host);
    this.plan = new GhostPlan(this.city);
    // Payday locks in the work, so there is nothing left to undo.
    this.host.subscribe((event) => {
      if (event.t === 'monthStarted') this.batches = [];
    });
  }

  /** What the undo button shows: how many ✓ steps can be undone. */
  undoCount(): number {
    return this.batches.length;
  }

  /** Adds a finished stroke to the ghost. */
  addStroke(tool: BuildTool, tiles: readonly Point[]): void {
    this.plan.add(tool, tiles);
  }

  /** ✓: builds the plan as one undoable step. */
  confirmPlan(): { tool: BuildTool; built: Point[]; spent: number } | null {
    const done = this.plan.confirm();
    if (!done) return null;
    this.batches.push(done.built.length);
    this.trim();
    this.afterChange();
    return done;
  }

  /** Undoes the newest ✓ step. */
  undo(): UndoResult | null {
    const count = this.batches.pop();
    if (count === undefined) return null;
    const before = this.host.state.treasury;
    for (let n = 0; n < count; n++) this.host.undo();
    this.afterChange();
    return { tiles: count, refund: this.host.state.treasury - before };
  }

  /** The host forgets its oldest steps past its limit; forget the same ones here, so the two stay in step. */
  private trim(): void {
    let held = this.batches.reduce((a, b) => a + b, 0);
    while (this.batches.length > 1 && held > this.host.undoCount()) held -= this.batches.shift()!;
  }
}
