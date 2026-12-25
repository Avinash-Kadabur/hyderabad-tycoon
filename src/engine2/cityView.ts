// What the city scene uses from a city. Step 1's `City` already fits it, and so does `HostCity` (backed by SimHost).
import type { Attempt, BuildTool, TileKind } from '../sim/city';

/** Step 1's kinds, plus the map's fixed parts (only the step 2 engine has those). */
export type ViewKind = TileKind | 'highway' | 'substation' | 'rail';

export interface CityView {
  readonly size: number;
  /** The city budget. */
  readonly money: number;
  inBounds(x: number, y: number): boolean;
  get(x: number, y: number): ViewKind | undefined;
  neighbourMask(x: number, y: number, test: (kind: ViewKind) => boolean): number;
  /** What a tool would do and cost on one tile. Changes nothing. */
  check(tool: BuildTool, x: number, y: number): Attempt;
  /** Does it now. */
  apply(tool: BuildTool, x: number, y: number): Attempt;
  onChange(listener: (x: number, y: number) => void): () => void;
}
