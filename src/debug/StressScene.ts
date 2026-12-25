import Phaser from 'phaser';
import { ART_SCALE, TILE_H, TILE_W } from '../config';
import { tileToWorld } from '../render/iso';
import { makeNoiseCanvas, Recent, STRESS_CAPS, type Quality } from './noise';

export interface StressOptions {
  quality: Quality;
  /** Object sprites in the sorted layer. Default 3,000 (Low's own cap is 2,000). */
  objects?: number;
  /** Capsule movers. Default: the quality's cap (Low 50, High 150). */
  movers?: number;
  /** Fixed camera zoom (the player's zoom, as in CityScene). Default 0.45; 0.40 also works. */
  zoom?: number;
}

const PAGES = 4;
/** Each object picture is a 128 × 128 cut-out of a filler page, drawn at world size. */
const FRAME = 128;
/** Movers cross a tile in this many seconds. */
const SECONDS_PER_TILE = 0.6;
const SKY_DEPTH = 1_000_000;
const KITE_FRAME = 64;

/** One capsule walking from tile (fromX, fromY) to the tile (toX, toY) beside it. */
interface Mover {
  sprite: Phaser.GameObjects.Image;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  /** 0 to 1 along the step. */
  t: number;
}

/**
 * Step 0's `?stress` page: the most things we will ever draw at once. Filler pages full of noise,
 * about 3,000 objects and a crowd of capsule movers in ONE depth-sorted layer, and a kite sky.
 * Never saves anything.
 */
export class StressScene extends Phaser.Scene {
  private readonly quality: Quality;
  private readonly objectCount: number;
  private readonly moverCount: number;
  private readonly userZoom: number;
  private readonly kiteCount: number;
  private readonly pageSize: number;

  private layer!: Phaser.GameObjects.Layer;
  private readonly movers: Mover[] = [];
  /** The grid is side × side tiles. */
  private side = 1;
  private kiteMode = 'none';

  private readonly sortMs = new Recent(60);
  /** Draw-call helper: how often the visible, sorted objects switch picture page (each switch breaks a batch). */
  private batches = 0;
  private visible = 0;
  private frame = 0;

  constructor(options: StressOptions) {
    super('stress');
    const caps = STRESS_CAPS[options.quality];
    this.quality = options.quality;
    this.objectCount = options.objects ?? 3000;
    this.moverCount = options.movers ?? caps.movers;
    this.userZoom = options.zoom ?? 0.45;
    this.kiteCount = caps.kites;
    this.pageSize = caps.pageSize;
  }

  create(): void {
    this.makeFillerPages();
    this.makeMoverTexture();
    this.makeSkyTexture();
    this.layer = this.add.layer();
    this.createObjects();
    this.createMovers();
    this.createKites();

    const pixelRatio = 1 / this.scale.zoom;
    this.cameras.main.setZoom((this.userZoom * pixelRatio) / ART_SCALE);
    this.panCamera(0);
  }

  update(time: number, delta: number): void {
    this.panCamera(time);
    this.moveMovers(delta / 1000);

    // Time only the sort. Phaser would do this same sort just before drawing; doing it here keeps it measurable.
    const start = performance.now();
    this.layer.depthSort();
    this.sortMs.add(performance.now() - start);

    if (this.frame++ % 10 === 0) this.countBatches();
  }

  /** Short lines for the perf overlay. */
  stats(): string[] {
    return [
      `stress ${this.quality}, zoom ${this.userZoom}`,
      `objects ${this.objectCount}`,
      `movers ${this.movers.length}`,
      `kites ${this.kiteCount} (${this.kiteMode})`,
      `pages ${PAGES} x ${this.pageSize}²`,
      `sort ms ${this.sortMs.median().toFixed(2)} med, ${this.sortMs.worst().toFixed(2)} worst`,
      `visible ${this.visible}, batches ~${this.batches}`,
    ];
  }

  // ---- pictures ----

  /** 4 noise pages, cut into FRAME-sized squares. */
  private makeFillerPages(): void {
    for (let p = 0; p < PAGES; p++) {
      const tex = this.textures.addCanvas(`filler-${p}`, makeNoiseCanvas(this.pageSize, 1000 + p));
      if (!tex) throw new Error('could not make a filler page');
      const perRow = Math.floor(this.pageSize / FRAME);
      for (let i = 0; i < perRow * perRow; i++) {
        tex.add(`f${i}`, 0, (i % perRow) * FRAME, Math.floor(i / perRow) * FRAME, FRAME, FRAME);
      }
    }
  }

  /** A small pink capsule. */
  private makeMoverTexture(): void {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ff7aa8';
    ctx.beginPath();
    ctx.roundRect(4, 4, 24, 56, 12);
    ctx.fill();
    this.textures.addCanvas('capsule', canvas);
  }

  /** A 256² sky page with 16 kites (4 × 4 frames), each a coloured diamond. */
  private makeSkyTexture(): void {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    for (let i = 0; i < 16; i++) {
      const x = (i % 4) * KITE_FRAME + KITE_FRAME / 2;
      const y = Math.floor(i / 4) * KITE_FRAME + KITE_FRAME / 2;
      ctx.fillStyle = `hsl(${i * 22}, 85%, 65%)`;
      ctx.beginPath();
      ctx.moveTo(x, y - 28);
      ctx.lineTo(x + 18, y);
      ctx.lineTo(x, y + 28);
      ctx.lineTo(x - 18, y);
      ctx.closePath();
      ctx.fill();
    }
    const tex = this.textures.addCanvas('sky', canvas);
    if (!tex) return;
    for (let i = 0; i < 16; i++) tex.add(`k${i}`, 0, (i % 4) * KITE_FRAME, Math.floor(i / 4) * KITE_FRAME, KITE_FRAME, KITE_FRAME);
  }

  // ---- things ----

  /** Objects fill an isometric grid, row by row. Depth is x + y, like the city's tiles. */
  private createObjects(): void {
    this.side = Math.ceil(Math.sqrt(this.objectCount));
    const rng = new Phaser.Math.RandomDataGenerator(['stress']);
    const framesPerPage = Math.floor(this.pageSize / FRAME) ** 2;
    for (let i = 0; i < this.objectCount; i++) {
      const tx = i % this.side;
      const ty = Math.floor(i / this.side);
      const p = tileToWorld(tx, ty);
      const page = i % PAGES; // neighbours alternate pages, which is the worst case for batching
      const frame = `f${rng.between(0, framesPerPage - 1)}`;
      const img = new Phaser.GameObjects.Image(this, p.x, p.y, `filler-${page}`, frame);
      img.setOrigin(0.5, 0.75).setDepth(tx + ty);
      this.layer.add(img);
    }
  }

  private createMovers(): void {
    for (let i = 0; i < this.moverCount; i++) {
      const fromX = Phaser.Math.Between(0, this.side - 1);
      const fromY = Phaser.Math.Between(0, this.side - 1);
      const sprite = new Phaser.GameObjects.Image(this, 0, 0, 'capsule');
      sprite.setOrigin(0.5, 0.9);
      this.layer.add(sprite);
      const mover: Mover = { sprite, fromX, fromY, toX: fromX, toY: fromY, t: Math.random() };
      this.chooseNextTile(mover);
      this.movers.push(mover);
      this.placeMover(mover);
      sprite.setDepth(fromX + fromY + 0.5);
    }
  }

  /** Kites: one SpriteGPULayer (a single draw call) if this Phaser build has it, else ordinary sprites. */
  private createKites(): void {
    const mapW = this.side * TILE_W;
    const center = tileToWorld(this.side / 2, this.side / 2);
    const rng = new Phaser.Math.RandomDataGenerator(['kites']);
    const spots = Array.from({ length: this.kiteCount }, (_, i) => ({
      x: center.x + rng.between(-mapW / 2, mapW / 2),
      y: center.y + rng.between(-this.side * TILE_H * 0.5, this.side * TILE_H * 0.5) - 300,
      frame: `k${i % 16}`,
      scale: 0.8 + rng.frac() * 0.8,
      seconds: 4 + rng.frac() * 4,
    }));

    const gpu = this.textures.exists('sky') && typeof this.add.spriteGPULayer === 'function';
    if (gpu) {
      // Each kite bobs up and down and sways, all on the GPU: no per-frame JavaScript.
      const kites = this.add.spriteGPULayer('sky', this.kiteCount).setDepth(SKY_DEPTH);
      for (const k of spots) {
        kites.addMember({
          x: { base: k.x, amplitude: 60, duration: k.seconds * 1000, ease: 'Sine.easeInOut', yoyo: true },
          y: { base: k.y, amplitude: 40, duration: k.seconds * 700, ease: 'Sine.easeInOut', yoyo: true },
          scaleX: k.scale,
          scaleY: k.scale,
          frame: k.frame,
        });
      }
      this.kiteMode = 'gpu';
      return;
    }
    // Fallback: plain sprites, swaying with a tween each. (Not used with Phaser 4.2.1.)
    for (const k of spots) {
      const kite = this.add.image(k.x, k.y, 'sky', k.frame).setScale(k.scale).setDepth(SKY_DEPTH);
      this.tweens.add({ targets: kite, y: k.y - 40, duration: k.seconds * 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    }
    this.kiteMode = 'sprites';
  }

  // ---- movement ----

  /** Pick a neighbouring tile, staying on the grid. */
  private chooseNextTile(m: Mover): void {
    m.fromX = m.toX;
    m.fromY = m.toY;
    const options: Array<[number, number]> = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ].filter(([dx, dy]) => m.fromX + dx >= 0 && m.fromX + dx < this.side && m.fromY + dy >= 0 && m.fromY + dy < this.side) as Array<[number, number]>;
    const [dx, dy] = options[Phaser.Math.Between(0, options.length - 1)];
    m.toX = m.fromX + dx;
    m.toY = m.fromY + dy;
  }

  private moveMovers(seconds: number): void {
    for (const m of this.movers) {
      const before = m.t;
      m.t += seconds / SECONDS_PER_TILE;
      if (m.t >= 1) {
        m.t -= 1;
        this.chooseNextTile(m);
      }
      this.placeMover(m);
      // Halfway along a step the capsule is in the new tile: that is when its depth changes.
      if (before < 0.5 !== m.t < 0.5 || m.t < before) {
        const tileX = m.t < 0.5 ? m.fromX : m.toX;
        const tileY = m.t < 0.5 ? m.fromY : m.toY;
        m.sprite.setDepth(tileX + tileY + 0.5);
      }
    }
  }

  private placeMover(m: Mover): void {
    const a = tileToWorld(m.fromX, m.fromY);
    const b = tileToWorld(m.toX, m.toY);
    m.sprite.setPosition(a.x + (b.x - a.x) * m.t, a.y + (b.y - a.y) * m.t);
  }

  /** A slow drift around the middle of the grid (one lap about every 90 s), so the numbers include movement. */
  private panCamera(timeMs: number): void {
    const center = tileToWorld(this.side / 2, this.side / 2);
    const lap = timeMs / 90_000 * Math.PI * 2;
    const reachX = this.side * TILE_W * 0.25;
    const reachY = this.side * TILE_H * 0.25;
    this.cameras.main.centerOn(center.x + Math.sin(lap) * reachX, center.y + Math.sin(lap * 2) * reachY);
  }

  /** Counts visible objects and how many times the sorted, visible list switches picture page. */
  private countBatches(): void {
    const view = this.cameras.main.worldView;
    let visible = 0;
    let breaks = 0;
    let last: Phaser.Textures.Texture | null = null;
    for (const obj of this.layer.list as Phaser.GameObjects.Image[]) {
      const pad = FRAME;
      if (obj.x < view.x - pad || obj.x > view.right + pad || obj.y < view.y - pad || obj.y > view.bottom + pad * 2) continue;
      visible++;
      if (obj.texture !== last) {
        breaks++;
        last = obj.texture;
      }
    }
    this.visible = visible;
    this.batches = breaks;
  }
}
