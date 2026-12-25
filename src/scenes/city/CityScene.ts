import Phaser from 'phaser';
import { sfx } from '../../audio/sfx';
import { COLORS } from '../../config';
import { mapCorners, tileToWorld, type Point } from '../../render/iso';
import { GhostLayer } from '../../render/ghost';
import { createFixedTextures, createTextures, textureOriginY, tileTexture } from '../../render/textures';
import type { CityView } from '../../engine2/cityView';
import type { Engine2 } from '../../engine2/engine2';
import { t } from '../../i18n/en';
import type { Tool } from '../../sim/city';
import { formatRupees } from '../../sim/format';
import type { Hud } from '../../ui/hud';
import type { Screens2 } from '../../ui/screens2';
import { CityCamera } from './camera';
import { DEPTH, Effects } from './effects';
import { Gestures, type PaintStroke } from './gestures';

/** The step 2 engine and its screens. Only given to the scene with ?engine=2. */
export interface Engine2Parts {
  engine: Engine2;
  screens: Screens2;
}

export class CityScene extends Phaser.Scene {
  private readonly city: CityView;
  private readonly hud: Hud;
  /** Set only with ?engine=2. Every new path below checks it, so without it the scene is step 1's. */
  private readonly e2: Engine2Parts | undefined;
  private ghost!: GhostLayer;
  private ghostDirty = false;
  private liveStroke: Point[] = [];
  private tool: Tool = 'pan';
  private readonly tiles: Phaser.GameObjects.Image[] = [];
  private readonly waterTiles: Point[] = [];
  private cursor!: Phaser.GameObjects.Image;
  private camera!: CityCamera;
  private effects!: Effects;
  private gestures!: Gestures;

  constructor(city: CityView, hud: Hud, e2?: Engine2Parts) {
    super('city');
    this.city = city;
    this.hud = hud;
    this.e2 = e2;
  }

  create(): void {
    createTextures(this);
    if (this.e2) createFixedTextures(this);
    this.drawIsland();
    this.createTiles();
    this.ghost = new GhostLayer(this, this.city);
    this.effects = new Effects(this);
    this.effects.createClouds(this.city.size);

    this.cursor = this.add.image(0, 0, 'cursor').setDepth(DEPTH.cursor).setVisible(false);
    this.tweens.add({ targets: this.cursor, alpha: 0.55, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.time.addEvent({ delay: 200, loop: true, callback: () => this.effects.twinkleWater(this.waterTiles) });

    this.camera = new CityCamera(this, this.city.size);
    this.camera.setUp();
    this.gestures = new Gestures(this, this.camera, {
      getTool: () => this.tool,
      hideCursor: () => this.cursor.setVisible(false),
      showCursor: (tile, bad) => this.showCursor(tile, bad),
      hover: (pointer) => this.hover(pointer),
      build: (stroke, tile) => this.build(stroke, tile),
      finishStroke: (stroke) => this.finishStroke(stroke),
    });
    this.gestures.setUp();

    this.city.onChange((x, y) => this.onTileChanged(x, y));
    this.hud.onToolChange = (tool) => this.setTool(tool);
    this.hud.setMoney(this.city.money);

    if (this.e2) {
      this.e2.screens.bind({
        confirm: () => this.confirmPlan(),
        cancel: () => this.dropPlan(),
        removeLast: () => this.removeLastStroke(),
        undo: () => this.undoLast(),
      });
    }

    if (new URLSearchParams(window.location.search).has('demo')) this.buildDemo();
  }

  update(_time: number, delta: number): void {
    if (this.e2) {
      this.e2.engine.host.update(); // the sim's ticks run here, at the speed the player chose
      if (this.ghostDirty) this.drawGhost();
    }
    this.effects.updateClouds(delta, this.camera.userZoom, this.camera.bounds);
  }

  private setTool(tool: Tool): void {
    // A waiting plan never vanishes without a word: the bar pulses until the player taps ✓ or ✗. Look mode is always allowed.
    if (this.e2 && !this.e2.engine.plan.isEmpty && tool !== 'pan' && tool !== this.e2.engine.plan.tool) {
      this.hud.showPicked(this.tool);
      this.e2.screens.pulseBar();
      this.hud.toast(t('confirm.pulse'));
      return;
    }
    this.tool = tool;
    this.cursor.setVisible(false);
  }

  // ---- the map ----

  /** The map sits on a little slab of earth, like a toy diorama. */
  private drawIsland(): void {
    const c = mapCorners(this.city.size);
    const v = (p: Point, drop = 0) => new Phaser.Math.Vector2(p.x, p.y + drop);
    const thickness = 56;
    const g = this.add.graphics().setDepth(DEPTH.island);
    g.fillStyle(0x6b4a2b, 0.1);
    g.fillEllipse(0, (c.top.y + c.bottom.y) / 2 + 120, (c.right.x - c.left.x) * 1.04, (c.bottom.y - c.top.y) * 1.04);
    g.fillStyle(COLORS.islandLight, 1);
    g.fillPoints([v(c.left), v(c.bottom), v(c.bottom, thickness), v(c.left, thickness)], true);
    g.fillStyle(COLORS.islandDark, 1);
    g.fillPoints([v(c.bottom), v(c.right), v(c.right, thickness), v(c.bottom, thickness)], true);
    g.fillStyle(COLORS.grassDark, 1);
    g.fillPoints([v(c.left), v(c.bottom), v(c.bottom, 10), v(c.left, 10)], true);
    g.fillPoints([v(c.bottom), v(c.right), v(c.right, 10), v(c.bottom, 10)], true);
  }

  private createTiles(): void {
    const { size } = this.city;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const p = tileToWorld(x, y);
        const key = tileTexture(this.city, x, y);
        this.tiles.push(this.add.image(p.x, p.y, key).setOrigin(0.5, textureOriginY(key)).setDepth(x + y));
        if (this.city.get(x, y) === 'water') this.waterTiles.push({ x, y });
      }
    }
  }

  /** Picks tile (x, y)'s picture again after it, or a neighbour, changed. */
  private repaint(x: number, y: number): void {
    if (!this.city.inBounds(x, y)) return;
    const key = tileTexture(this.city, x, y);
    this.tiles[y * this.city.size + x].setTexture(key).setOrigin(0.5, textureOriginY(key));
  }

  private onTileChanged(x: number, y: number): void {
    this.repaint(x, y);
    // Neighbours may need a new road joint or shoreline.
    this.repaint(x, y - 1);
    this.repaint(x + 1, y);
    this.repaint(x, y + 1);
    this.repaint(x - 1, y);
    this.hud.setMoney(this.city.money);
  }


  /** With a mouse, show which tile you're pointing at, and tint it red if the tool can't go there. */
  private hover(pointer: Phaser.Input.Pointer): void {
    const tool = this.tool;
    const tile = this.camera.tileAt(pointer.x, pointer.y);
    if (tool === 'pan' || pointer.wasTouch || !this.city.inBounds(tile.x, tile.y)) {
      this.cursor.setVisible(false);
      return;
    }
    const attempt = this.city.check(tool, tile.x, tile.y);
    this.showCursor(tile, !attempt.ok && attempt.reason !== null);
  }

  private showCursor(tile: Point, bad: boolean): void {
    if (!this.city.inBounds(tile.x, tile.y)) {
      this.cursor.setVisible(false);
      return;
    }
    const p = tileToWorld(tile.x, tile.y);
    this.cursor.setTexture(bad ? 'cursor-bad' : 'cursor').setPosition(p.x, p.y).setVisible(true);
  }

  // ---- building, with a little celebration (or a gentle "no") ----

  private build(stroke: PaintStroke, tile: Point): void {
    const tool = this.tool;
    if (tool === 'pan') return;
    if (this.e2) {
      // With the step 2 engine a stroke only draws a ghost; nothing is built until ✓.
      stroke.tiles.push(tile);
      this.liveStroke = stroke.tiles;
      this.ghostDirty = true;
      return;
    }
    const attempt = this.city.apply(tool, tile.x, tile.y);
    if (attempt.ok) {
      stroke.spent += attempt.cost;
      stroke.built += 1;
      stroke.lastBuilt = tile;
      if (tool === 'bulldoze') this.effects.puff(tile);
      else this.effects.sparkle(tile, stroke.built);
      return;
    }
    if (attempt.reason === null || stroke.warned) return;
    stroke.warned = true;
    this.hud.toast(attempt.reason, 'error');
    this.effects.flash(tile, 'cursor-bad');
    sfx.bonk();
  }

  private finishStroke(stroke: PaintStroke): void {
    if (this.e2) {
      // The stroke (or a second finger arriving) freezes it as part of the ghost.
      if (this.tool !== 'pan' && stroke.tiles.length > 0) this.e2.engine.addStroke(this.tool, stroke.tiles);
      this.liveStroke = [];
      this.ghostDirty = true;
      this.updateBar();
      return;
    }
    if (!stroke.lastBuilt || stroke.spent === 0) return;
    this.effects.floatText(stroke.lastBuilt, `-${formatRupees(stroke.spent)}`);
    sfx.coin();
  }

  // ---- the step 2 engine: ghost, ✓ / ✗ and undo ----

  private updateBar(): void {
    if (!this.e2) return;
    const { plan } = this.e2.engine;
    this.e2.screens.showPlan(plan.isEmpty ? null : plan.summary());
  }

  /** Draws the plan, plus the stroke still being drawn, as see-through tiles. */
  private drawGhost(): void {
    this.ghostDirty = false;
    if (!this.e2) return;
    this.ghost.draw(this.e2.engine.plan, this.tool, this.liveStroke);
  }

  /** ✓: builds the whole plan as one step, with step 1's pops, puffs and sounds. */
  private confirmPlan(): void {
    if (!this.e2) return;
    const done = this.e2.engine.confirmPlan();
    if (!done) {
      this.updateBar();
      return;
    }
    done.built.slice(0, 30).forEach((tile, n) => (done.tool === 'bulldoze' ? this.effects.puff(tile) : this.effects.sparkle(tile, n + 1)));
    this.effects.floatText(done.built[done.built.length - 1], `-${formatRupees(done.spent)}`);
    sfx.coin();
    this.ghostDirty = true;
    this.updateBar();
    this.e2.screens.showUndo();
  }

  /** Remove last: takes the newest stroke out of the waiting plan. */
  private removeLastStroke(): void {
    if (!this.e2) return;
    this.e2.engine.plan.removeLast();
    this.ghostDirty = true;
    this.updateBar();
  }

  /** ✗: drops the plan. */
  private dropPlan(): void {
    if (!this.e2) return;
    this.e2.engine.plan.clear();
    this.liveStroke = [];
    this.ghostDirty = true;
    this.updateBar();
    this.hud.toast(t('confirm.dropped'));
  }

  private undoLast(): void {
    if (!this.e2) return;
    const undone = this.e2.engine.undo();
    this.e2.screens.showUndo();
    if (!undone) {
      this.hud.toast(t('undo.nothing'));
      return;
    }
    this.hud.toast(t('undo.done', { count: undone.tiles, price: formatRupees(undone.refund) }));
    sfx.poof();
    this.hud.setMoney(this.city.money);
  }

  /** `?demo` in the address starts with a small neighbourhood already built. Handy for screenshots. */
  private buildDemo(): void {
    const c = Math.floor(this.city.size / 2) - 5;
    for (let i = 0; i < 11; i++) this.city.apply('road', c + i, c + 2);
    for (let i = 0; i < 9; i++) this.city.apply('road', c + 5, c - 2 + i);
    for (let i = 0; i < 5; i++) {
      this.city.apply('homes', c + i, c + 1);
      this.city.apply('shops', c + 6 + i, c + 1);
      this.city.apply('offices', c + i, c + 3);
      this.city.apply('homes', c + 6 + i, c + 3);
    }
  }
}
