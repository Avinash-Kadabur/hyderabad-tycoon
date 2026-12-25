// The hidden height map (chapter 2): how high the ground is, 0 to 255 on every tile. The map looks flat on screen;
// from step 11 floods and "low ground" warnings read these numbers. It is made once, when the city is made, and saved.
// Whole-number maths only: the same seed gives the same bytes on every device. This file must not import Phaser.

/** Tiles on a side of one drainage block (chapter 2 cuts the map into 4x4-tile blocks). */
export const BLOCK = 4;
const MIN_HOLLOWS = 6;
const MAX_HOLLOWS = 12;
/** How far below its lowest neighbour a hollow block sits. */
const HOLLOW_DEPTH = 12;
/** Value-noise layers: [cell size in tiles, weight]. Big gentle hills first, then smaller bumps. */
const OCTAVES: readonly (readonly [number, number])[] = [
  [32, 4],
  [16, 2],
  [8, 1],
];
const WEIGHT_SUM = 7;

/** A 32-bit whole-number hash of a few numbers (no floats, no Math.random). */
function hash(seed: number, a: number, b: number, salt: number): number {
  let h = (seed ^ Math.imul(a + 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15, 0xc2b2ae35) ^ Math.imul(salt + 1, 0x27d4eb2f)) | 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return (h ^ (h >>> 16)) >>> 0;
}

/** One layer of smooth value noise at tile (x, y), 0 to 255, using whole-number smoothstep blending. */
function noiseAt(seed: number, x: number, y: number, cell: number, salt: number): number {
  const gx = Math.floor(x / cell);
  const gy = Math.floor(y / cell);
  const fx = x - gx * cell;
  const fy = y - gy * cell;
  const corner = (cx: number, cy: number) => hash(seed, cx, cy, salt) >>> 24;
  // Smoothstep 3t^2 - 2t^3, scaled to 0..1024 with whole numbers.
  const cube = cell * cell * cell;
  const ease = (f: number) => Math.floor((f * f * (3 * cell - 2 * f) * 1024) / cube);
  const sx = ease(fx);
  const sy = ease(fy);
  const top = corner(gx, gy) * (1024 - sx) + corner(gx + 1, gy) * sx;
  const bottom = corner(gx, gy + 1) * (1024 - sx) + corner(gx + 1, gy + 1) * sx;
  return Math.floor((top * (1024 - sy) + bottom * sy) / (1024 * 1024));
}

/** The 4x4 blocks that hold a hollow: 6 to 12 of them (fewer on a tiny map), never touching each other. */
export function pickHollows(seed: number, size: number): { bx: number; by: number }[] {
  const blocks = Math.floor(size / BLOCK);
  // Keep a one-block border free so every hollow has all 8 neighbours.
  const room = blocks - 2;
  if (room < 1) return [];
  const want = MIN_HOLLOWS + (hash(seed, 0, 0, 100) % (MAX_HOLLOWS - MIN_HOLLOWS + 1));
  const picked: { bx: number; by: number }[] = [];
  for (let attempt = 0; attempt < 200 && picked.length < want; attempt++) {
    const bx = 1 + (hash(seed, attempt, 1, 101) % room);
    const by = 1 + (hash(seed, attempt, 2, 102) % room);
    if (picked.some((p) => Math.abs(p.bx - bx) <= 1 && Math.abs(p.by - by) <= 1)) continue;
    picked.push({ bx, by });
  }
  return picked;
}

/** The height of every tile (index = y * size + x), 0 to 255, with a few real dips ("hollows") for water to collect in. */
export function generateHeight(seed: number, size: number): Uint8Array {
  const height = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let sum = 0;
      OCTAVES.forEach(([cell, weight], n) => {
        sum += noiseAt(seed, x, y, cell, n) * weight;
      });
      // Keep the land in 40..215 so a hollow always has room to dip below its surroundings.
      height[y * size + x] = 40 + Math.floor((sum * 175) / (WEIGHT_SUM * 255));
    }
  }
  for (const { bx, by } of pickHollows(seed, size)) {
    let rim = 255;
    for (let y = (by - 1) * BLOCK; y < (by + 2) * BLOCK; y++) {
      for (let x = (bx - 1) * BLOCK; x < (bx + 2) * BLOCK; x++) rim = Math.min(rim, height[y * size + x]!);
    }
    const floor = Math.max(0, rim - HOLLOW_DEPTH);
    for (let y = by * BLOCK; y < (by + 1) * BLOCK; y++) {
      for (let x = bx * BLOCK; x < (bx + 1) * BLOCK; x++) height[y * size + x] = floor;
    }
  }
  return height;
}
