import { describe, expect, it } from 'vitest';
import { City, COSTS, type BuildTool, type TileKind } from './city';
import { applyUndo, createCommand, type Tool } from './commands';
import { fingerprint } from './hash';
import { createRng } from './rng';
import { FLAG, KIND, cloneState, createState, type State } from './state';
import { generateTerrain } from './terrain';
import { START_MONEY } from '../config';

const NAMES: TileKind[] = ['grass', 'trees', 'water', 'rock', 'road', 'homes', 'shops', 'offices'];
const TOOLS: Tool[] = ['road', 'homes', 'shops', 'offices', 'bulldoze'];

/** Finds a tile of `kind` that is not fixed. */
function find(state: State, kind: number): { x: number; y: number } {
  for (let i = 0; i < state.kind.length; i++) {
    if (state.kind[i] === kind && !(state.flags[i]! & FLAG.FIXED)) return { x: i % state.size, y: Math.floor(i / state.size) };
  }
  throw new Error('no such tile');
}

describe('commands', () => {
  it('previews without changing anything', () => {
    const state = createState(1591);
    const before = fingerprint(state);
    const { x, y } = find(state, KIND.grass);
    expect(createCommand('road', x, y).preview(state)).toEqual({ ok: true, cost: COSTS.road, reason: null });
    expect(fingerprint(state)).toBe(before);
  });

  it('charges step 1 prices and sets the tile', () => {
    const state = createState(1591);
    const { x, y } = find(state, KIND.grass);
    const i = y * state.size + x;
    createCommand('road', x, y).apply(state);
    expect(state.kind[i]).toBe(KIND.road);
    createCommand('bulldoze', x, y).apply(state);
    expect(state.kind[i]).toBe(KIND.grass);
    expect(state.treasury).toBe(START_MONEY - COSTS.road - COSTS.bulldoze);
    const rock = find(state, KIND.rock);
    expect(createCommand('bulldoze', rock.x, rock.y).preview(state)).toMatchObject({ ok: true, cost: COSTS.clearRocks });
  });

  it('refuses water, rocks, roads under zones and the unaffordable', () => {
    const state = createState(1591);
    const water = find(state, KIND.water);
    const rock = find(state, KIND.rock);
    expect(createCommand('road', water.x, water.y).preview(state).reason).toBe('toast.water');
    expect(createCommand('homes', rock.x, rock.y).preview(state).reason).toBe('toast.rocks');
    expect(createCommand('bulldoze', water.x, water.y).preview(state).reason).toBe('toast.cantBulldozeWater');
    const grass = find(state, KIND.grass);
    createCommand('road', grass.x, grass.y).apply(state);
    expect(createCommand('shops', grass.x, grass.y).preview(state).reason).toBe('toast.zoneBesideRoad');
    state.treasury = 100;
    const other = find(state, KIND.grass);
    expect(createCommand('road', other.x, other.y).preview(state).reason).toBe('toast.outOfMoney');
  });

  it('never builds over or bulldozes the fixed parts', () => {
    const state = createState(1591);
    const before = fingerprint(state);
    for (let i = 0; i < state.kind.length; i++) {
      if (!(state.flags[i]! & FLAG.FIXED)) continue;
      const x = i % state.size;
      const y = Math.floor(i / state.size);
      for (const tool of TOOLS) {
        const command = createCommand(tool, x, y);
        expect(command.preview(state).ok).toBe(false);
        command.apply(state);
      }
    }
    expect(fingerprint(state)).toBe(before);
  });

  it('does nothing, quietly, off the map or on grass', () => {
    const state = createState(1591);
    expect(createCommand('road', -1, 0).preview(state)).toEqual({ ok: false, cost: 0, reason: null });
    const grass = find(state, KIND.grass);
    expect(createCommand('bulldoze', grass.x, grass.y).preview(state).reason).toBeNull();
  });
});

describe('undo', () => {
  it('restores the exact previous state, including a chain of commands', () => {
    const state = createState(1591);
    const start = cloneState(state);
    const rng = createRng(5);
    const patches = [];
    const mid: number[] = [];
    for (let n = 0; n < 60; n++) {
      const tool = TOOLS[Math.floor(rng() * TOOLS.length)]!;
      const { undo } = createCommand(tool, Math.floor(rng() * state.size), Math.floor(rng() * state.size)).apply(state);
      patches.push(undo);
      mid.push(fingerprint(state));
    }
    for (let n = patches.length - 1; n >= 0; n--) {
      // Before undoing patch n, the state must match what it was after command n.
      expect(fingerprint(state)).toBe(mid[n]);
      applyUndo(state, patches[n]!);
    }
    expect(state).toEqual(start);
  });

  it('keeps the patch small', () => {
    const state = createState(1591);
    const { x, y } = find(state, KIND.grass);
    const { undo } = createCommand('road', x, y).apply(state);
    expect(undo.tiles).toHaveLength(1);
  });
});

describe('parity with the old City', () => {
  it('gives the same tiles and money for the same actions', () => {
    const size = 64;
    const state = createState(1591, size);
    const city = new City(size, generateTerrain(size, 1591), START_MONEY);
    const rng = createRng(99);
    for (let n = 0; n < 4000; n++) {
      const tool = TOOLS[Math.floor(rng() * TOOLS.length)]!;
      const x = Math.floor(rng() * size);
      const y = Math.floor(rng() * size);
      // The old map has no fixed parts, so only act where the new map has none either.
      if (state.flags[y * size + x]! & FLAG.FIXED) continue;
      const preview = createCommand(tool, x, y).preview(state);
      const old = city.check(tool as BuildTool, x, y);
      // City.check ignores money (City.apply handles it), so fold affordability in here.
      if (old.ok) expect(preview.ok).toBe(old.cost <= state.treasury);
      else expect(preview.ok).toBe(false);
      if (preview.ok && old.ok) expect(preview.cost).toBe(old.cost);
      createCommand(tool, x, y).apply(state);
      city.apply(tool as BuildTool, x, y);
    }
    expect(state.treasury).toBe(city.money);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        if (state.flags[i]! & FLAG.FIXED) continue;
        expect(NAMES[state.kind[i]!]).toBe(city.get(x, y));
      }
    }
  });
});
