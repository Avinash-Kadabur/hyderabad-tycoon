// Pure helpers for the step-0 test scenes (StressScene, MemoryProbeScene): cheap seeded noise,
// noise pages, and the page budgets. Nothing here needs Phaser, so it can be unit-tested.

export type Quality = 'low' | 'high';

/** A noise page's name and its side in pixels (pages are square). */
export interface PagePlan {
  name: string;
  size: number;
}

/**
 * Fills an RGBA buffer with fast seeded noise, fully opaque. The same seed always gives the same bytes.
 * (Writes whole pixels as 32-bit numbers, which assumes a little-endian CPU, as every phone and PC has.)
 */
export function fillNoise(rgba: Uint8ClampedArray, seed: number): void {
  const pixels = new Uint32Array(rgba.buffer, rgba.byteOffset, rgba.byteLength >> 2);
  let s = (Math.imul(seed | 0, 0x9e3779b1) ^ 0x2545f491) | 0 || 1; // never start at 0
  for (let i = 0; i < pixels.length; i++) {
    // xorshift32: three shifts per pixel
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    pixels[i] = (s | 0xff000000) >>> 0;
  }
}

/** A size × size canvas filled with noise. */
export function makeNoiseCanvas(size: number, seed: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is not available');
  const image = ctx.createImageData(size, size);
  fillNoise(image.data, seed);
  ctx.putImageData(image, 0, 0);
  return canvas;
}

/** Bytes a size × size picture takes once decoded (4 bytes a pixel). */
export function pageBytes(size: number): number {
  return size * size * 4;
}

export function toMiB(bytes: number): number {
  return bytes / (1024 * 1024);
}

/** Sum of the pages' decoded sizes, in MiB. */
export function totalMiB(pages: readonly PagePlan[]): number {
  return toMiB(pages.reduce((sum, p) => sum + pageBytes(p.size), 0));
}

/** The picture budget at one quality (chapter 3): 4 object pages, shadow, movers, sky, icons. `double` repeats it all. */
export function probePages(quality: Quality, double = false): PagePlan[] {
  const high = quality === 'high';
  const one: PagePlan[] = [
    ...[0, 1, 2, 3].map((i) => ({ name: `objects-${i}`, size: high ? 2048 : 1024 })),
    { name: 'shadow', size: high ? 1024 : 512 },
    { name: 'movers', size: high ? 1024 : 512 },
    { name: 'sky', size: 256 },
    { name: 'icons', size: 1024 },
  ];
  if (!double) return one;
  return [...one, ...one.map((p) => ({ ...p, name: `${p.name}-2` }))];
}

/** What the stress test draws at each quality. Low's object cap is 2,000; 3,000 is for information. */
export const STRESS_CAPS: Record<Quality, { objects: number; movers: number; kites: number; pageSize: number }> = {
  low: { objects: 2000, movers: 50, kites: 24, pageSize: 1024 },
  high: { objects: 3000, movers: 150, kites: 80, pageSize: 2048 },
};

/** Keeps the last N numbers and reports their median and worst (largest). */
export class Recent {
  private readonly values: number[] = [];
  private next = 0;

  constructor(private readonly keep = 60) {}

  add(value: number): void {
    if (this.values.length < this.keep) this.values.push(value);
    else this.values[this.next] = value;
    this.next = (this.next + 1) % this.keep;
  }

  median(): number {
    if (this.values.length === 0) return 0;
    const sorted = [...this.values].sort((a, b) => a - b);
    const mid = sorted.length >> 1;
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  worst(): number {
    return this.values.length === 0 ? 0 : Math.max(...this.values);
  }
}
