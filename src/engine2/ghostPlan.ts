// The plan a player is drawing: tiles shown as a ghost, with a total price, until they tap ✓ (or ✗).
// Nothing here touches Phaser or the page, so it is easy to test.
import type { BuildTool } from '../sim/city';
import type { Point } from '../render/iso';
import type { CityView } from './cityView';

export interface GhostTile extends Point {
  /** True if the tool can go here. False tiles are shown red and left out. */
  ok: boolean;
  cost: number;
  /** Why not (words), or null for "nothing to do here". */
  reason: string | null;
}

export interface PlanSummary {
  /** Tiles that will be built. */
  count: number;
  total: number;
  /** Tiles refused for a reason the player should hear about (not the "already built" ones). */
  leftOut: number;
  /** The first refusal's words, for the bar. */
  reason: string | null;
  /** The city budget can't pay the total. */
  short: boolean;
  shortBy: number;
}

export class GhostPlan {
  tool: BuildTool | null = null;
  private planned: Point[] = [];
  /** How many new tiles each stroke added, newest last, so Remove last can take the newest stroke back. */
  private strokes: number[] = [];

  constructor(private readonly city: CityView) {}

  get tiles(): readonly Point[] {
    return this.planned;
  }

  get isEmpty(): boolean {
    return this.planned.length === 0;
  }

  /** How each tile would fare right now. */
  evaluate(tool: BuildTool, tiles: readonly Point[]): GhostTile[] {
    return tiles.map((tile) => {
      const attempt = this.city.check(tool, tile.x, tile.y);
      return attempt.ok
        ? { ...tile, ok: true, cost: attempt.cost, reason: null }
        : { ...tile, ok: false, cost: 0, reason: attempt.reason };
    });
  }

  /** Adds a finished stroke to the plan (a new stroke adds to it: one plan, one total, one ✓). */
  add(tool: BuildTool, tiles: readonly Point[]): void {
    if (this.tool !== tool) {
      this.planned = [];
      this.strokes = [];
    }
    this.tool = tool;
    const before = this.planned.length;
    const seen = new Set(this.planned.map((p) => p.y * this.city.size + p.x));
    for (const tile of tiles) {
      const key = tile.y * this.city.size + tile.x;
      if (seen.has(key)) continue;
      seen.add(key);
      this.planned.push({ x: tile.x, y: tile.y });
    }
    if (this.planned.length > before) this.strokes.push(this.planned.length - before);
  }

  /** How many strokes make up the plan. */
  get strokeCount(): number {
    return this.strokes.length;
  }

  /** Takes the newest stroke back out of the plan. Returns false if there was nothing to remove. */
  removeLast(): boolean {
    const n = this.strokes.pop();
    if (n === undefined) return false;
    this.planned.length -= n;
    if (this.planned.length === 0) this.tool = null;
    return true;
  }

  clear(): void {
    this.planned = [];
    this.strokes = [];
    this.tool = null;
  }

  summary(): PlanSummary {
    const shown = this.tool ? this.evaluate(this.tool, this.planned) : [];
    const good = shown.filter((tile) => tile.ok);
    const refused = shown.filter((tile) => !tile.ok && tile.reason !== null);
    const total = good.reduce((sum, tile) => sum + tile.cost, 0);
    const shortBy = Math.max(0, total - this.city.money);
    return {
      count: good.length,
      total,
      leftOut: refused.length,
      reason: refused[0]?.reason ?? null,
      short: shortBy > 0,
      shortBy,
    };
  }

  /** Builds every tile that can be built, in order. Returns what was built. The plan is emptied. */
  confirm(): { tool: BuildTool; built: Point[]; spent: number } | null {
    const tool = this.tool;
    if (!tool || this.summary().short) return null;
    const built: Point[] = [];
    let spent = 0;
    for (const tile of this.planned) {
      const attempt = this.city.apply(tool, tile.x, tile.y);
      if (!attempt.ok) continue;
      built.push(tile);
      spent += attempt.cost;
    }
    this.clear();
    return built.length > 0 ? { tool, built, spent } : null;
  }
}
