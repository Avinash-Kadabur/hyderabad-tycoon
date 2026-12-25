import { COSTS } from './city';
import { FLAG, KIND, type State } from './state';

/** Step 1's actions. */
export type Tool = 'road' | 'homes' | 'shops' | 'offices' | 'bulldoze';

/** Things the sim reports; the host drains them. They never live inside State. */
export type SimEvent =
  | { t: 'tileChanged'; i: number }
  | { t: 'walletChanged' }
  | { t: 'calendarStarted' }
  | { t: 'monthStarted'; month: number; year: number };

/** What a command would do. `reason` is a message key (never text); null with ok:false means "nothing to do". */
export type Preview = { ok: true; cost: number; reason: null } | { ok: false; cost: 0; reason: string | null };

/**
 * An undo patch: the old value of everything a command changed. Plain data, so it can be saved.
 * Undo with `applyUndo` (patches are undone newest first).
 */
export interface UndoPatch {
  tiles: { i: number; kind: number; level: number; owner: number; flags: number }[];
  treasury: number;
  tijori: number;
}

export interface Command {
  t: Tool;
  x: number;
  y: number;
  /** What this would do and cost, changing nothing. */
  preview(state: State): Preview;
  /** Does it (if allowed and affordable). Returns the events and the patch that undoes it. */
  apply(state: State): { events: SimEvent[]; undo: UndoPatch };
}

const NOTHING: Preview = { ok: false, cost: 0, reason: null };
const refuse = (reason: string): Preview => ({ ok: false, cost: 0, reason });

const NOTHING_UNDO = (state: State): UndoPatch => ({ tiles: [], treasury: state.treasury, tijori: state.tijori });

function previewTool(state: State, tool: Tool, x: number, y: number): Preview {
  const { size } = state;
  if (x < 0 || y < 0 || x >= size || y >= size) return NOTHING;
  const i = y * size + x;
  const kind = state.kind[i]!;
  const target = tool === 'bulldoze' ? KIND.grass : KIND[tool];

  // Fixed parts of the map can't be built over or bulldozed.
  if (state.flags[i]! & FLAG.FIXED) return refuse('toast.fixed');

  let cost: number;
  if (tool === 'bulldoze') {
    if (kind === KIND.grass) return NOTHING;
    if (kind === KIND.water) return refuse('toast.cantBulldozeWater');
    cost = kind === KIND.rock ? COSTS.clearRocks : COSTS.bulldoze;
  } else {
    if (kind === target) return NOTHING;
    if (kind === KIND.water) return refuse('toast.water');
    if (kind === KIND.rock) return refuse('toast.rocks');
    if (tool === 'road') {
      if (kind !== KIND.grass && kind !== KIND.trees) return refuse('toast.bulldozeZoneFirst');
      cost = COSTS.road;
    } else {
      if (kind === KIND.road) return refuse('toast.zoneBesideRoad');
      cost = COSTS.zone;
    }
  }
  if (cost > state.treasury) return refuse('toast.outOfMoney');
  return { ok: true, cost, reason: null };
}

/** Builds a command for step 1's tools. */
export function createCommand(tool: Tool, x: number, y: number): Command {
  return {
    t: tool,
    x,
    y,
    preview: (state) => previewTool(state, tool, x, y),
    apply(state) {
      const attempt = previewTool(state, tool, x, y);
      if (!attempt.ok) return { events: [], undo: NOTHING_UNDO(state) };
      const i = y * state.size + x;
      const undo: UndoPatch = {
        tiles: [{ i, kind: state.kind[i]!, level: state.level[i]!, owner: state.owner[i]!, flags: state.flags[i]! }],
        treasury: state.treasury,
        tijori: state.tijori,
      };
      state.treasury -= attempt.cost;
      state.kind[i] = tool === 'bulldoze' ? KIND.grass : KIND[tool];
      state.level[i] = 0;
      state.owner[i] = 0;
      return { events: [{ t: 'tileChanged', i }, { t: 'walletChanged' }], undo };
    },
  };
}

/** Puts back exactly what a patch recorded. Returns the events for what changed. */
export function applyUndo(state: State, patch: UndoPatch): SimEvent[] {
  const events: SimEvent[] = [];
  for (let n = patch.tiles.length - 1; n >= 0; n--) {
    const tile = patch.tiles[n]!;
    state.kind[tile.i] = tile.kind;
    state.level[tile.i] = tile.level;
    state.owner[tile.i] = tile.owner;
    state.flags[tile.i] = tile.flags;
    events.push({ t: 'tileChanged', i: tile.i });
  }
  state.treasury = patch.treasury;
  state.tijori = patch.tijori;
  events.push({ t: 'walletChanged' });
  return events;
}
