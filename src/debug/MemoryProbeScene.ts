import Phaser from 'phaser';
import { makeNoiseCanvas, pageBytes, probePages, toMiB, type PagePlan, type Quality } from './noise';

export interface MemoryProbeOptions {
  quality: Quality;
  /** Doubles the page count (the iPhone's 2x run). */
  double?: boolean;
}

/** Make a picture file out of a canvas: WebP if the browser can encode it, otherwise PNG. */
async function encode(canvas: HTMLCanvasElement): Promise<{ blob: Blob; format: 'WebP' | 'PNG' }> {
  const toBlob = (type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.8));
  const webp = await toBlob('image/webp');
  if (webp && webp.type === 'image/webp') return { blob: webp, format: 'WebP' };
  const png = await toBlob('image/png');
  if (!png) throw new Error('could not encode a page');
  return { blob: png, format: 'PNG' };
}

/**
 * Step 0's memory probe: noise-filled pages at the quality's full picture budget, held for as long
 * as you leave it running (10 minutes). One sprite from every page is drawn every frame, so none can be dropped.
 */
export class MemoryProbeScene extends Phaser.Scene {
  private readonly quality: Quality;
  private readonly plan: PagePlan[];
  private readonly sprites: Phaser.GameObjects.Image[] = [];
  private format = '...';
  private ready = 0;
  private startedAt = 0;

  constructor(options: MemoryProbeOptions) {
    super('memory-probe');
    this.quality = options.quality;
    this.plan = probePages(options.quality, options.double ?? false);
  }

  create(): void {
    this.startedAt = performance.now();
    void this.buildPages();
  }

  update(_time: number, delta: number): void {
    // A slow spin, so every sprite really changes and is redrawn each frame.
    for (const s of this.sprites) s.angle += delta * 0.03;
  }

  /** Short lines for the perf overlay. */
  stats(): string[] {
    const loaded = this.plan.slice(0, this.ready);
    const mib = toMiB(loaded.reduce((sum, p) => sum + pageBytes(p.size), 0));
    const seconds = Math.floor((performance.now() - this.startedAt) / 1000);
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    return [
      `memory probe ${this.quality}`,
      `pages ${this.ready} of ${this.plan.length} (${this.format})`,
      `decoded ${mib.toFixed(1)} MiB`,
      `elapsed ${mm}:${ss}`,
    ];
  }

  /** One page at a time, so the browser never holds a canvas and a picture of every page together. */
  private async buildPages(): Promise<void> {
    try {
      await this.buildEachPage();
    } catch (error) {
      // Show the failure in ?perf instead of stopping silently.
      this.format = `error: ${error instanceof Error ? error.message : String(error)}`;
    }
  }

  private async buildEachPage(): Promise<void> {
    const perRow = Math.ceil(Math.sqrt(this.plan.length));
    for (let i = 0; i < this.plan.length; i++) {
      const page = this.plan[i];
      const canvas = makeNoiseCanvas(page.size, 500 + i);
      const { blob, format } = await encode(canvas);
      canvas.width = 0; // let go of the canvas's own memory
      this.format = format;

      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.src = url;
      await img.decode();
      URL.revokeObjectURL(url);

      const tex = this.textures.addImage(page.name, img);
      if (!tex) continue;
      // Draw a 64 x 64 corner of the page, in a grid on screen.
      tex.add('probe', 0, 0, 0, 64, 64);
      const x = 80 + (i % perRow) * 90;
      const y = 80 + Math.floor(i / perRow) * 90;
      this.sprites.push(this.add.image(x, y, page.name, 'probe'));
      this.ready = i + 1;
    }
  }
}
