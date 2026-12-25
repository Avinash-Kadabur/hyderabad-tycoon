// The map's fixed parts, worked out from the seed with whole numbers only (no floats, no random calls),
// so every machine gets the same map. This file only says WHERE; state.ts writes them onto the tiles.

export type FixedPartKind = 'highway' | 'substation' | 'rail' | 'band';

export interface FixedTile {
  x: number;
  y: number;
  part: FixedPartKind;
}

/** A small integer hash: the same (seed, n) always gives the same 32-bit number. */
function mix(seed: number, n: number): number {
  let h = (Math.imul(seed | 0, 0x9e3779b1) ^ Math.imul(n + 1, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

/** A whole number from `low` up to (not including) `high`, chosen by the seed. */
function pick(seed: number, n: number, low: number, high: number): number {
  return low + (mix(seed, n) % Math.max(1, high - low));
}

/**
 * The highway comes in from the north edge with a substation beside it, a rail line runs from the west
 * edge to the east edge in the south, and a band at the west edge (where the Musi enters) is kept free.
 * `isWater(x, y)` says where the river is, so the band can sit around it.
 */
export function placeFixedParts(size: number, seed: number, isWater: (x: number, y: number) => boolean): FixedTile[] {
  const tiles: FixedTile[] = [];

  // Rail: the whole width of the map, on a row in the south that the river never reaches.
  const railY = pick(seed, 1, Math.floor((size * 3) / 4), Math.floor((size * 3) / 4) + Math.max(1, size >> 4));
  for (let x = 0; x < size; x++) tiles.push({ x, y: railY, part: 'rail' });

  // Highway: a straight run from the north edge, a little way in; the substation sits just beside it.
  const highwayX = pick(seed, 2, Math.floor((size * 5) / 8), Math.floor((size * 7) / 8));
  const highwayLength = Math.max(2, size >> 3);
  for (let y = 0; y < highwayLength; y++) tiles.push({ x: highwayX, y, part: 'highway' });
  tiles.push({ x: highwayX - 1, y: highwayLength >> 1, part: 'substation' });

  // Musi band: the first few columns, over the rows where the river enters, with two rows of margin.
  let first = -1;
  let last = -1;
  for (let y = 0; y < size; y++) {
    if (!isWater(0, y)) continue;
    if (first < 0) first = y;
    last = y;
  }
  if (first < 0) {
    first = Math.floor((size * 3) / 5);
    last = first + 1;
  }
  const bandWidth = Math.max(2, size >> 4);
  for (let y = Math.max(0, first - 2); y <= Math.min(size - 1, last + 2); y++) {
    for (let x = 0; x < bandWidth; x++) tiles.push({ x, y, part: 'band' });
  }
  return tiles;
}
