// Draws the waiting plan as see-through tiles on the map (red where the tool can't go).
import Phaser from 'phaser';
import type { CityView } from '../engine2/cityView';
import type { GhostPlan } from '../engine2/ghostPlan';
import type { Tool } from '../sim/city';
import { tileToWorld, type Point } from './iso';
import { textureOriginY } from './textures';

export class GhostLayer {
  private readonly sprites: Phaser.GameObjects.Image[] = [];

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly city: CityView,
  ) {}

  /** Draws the plan, plus the stroke still being drawn, using `current` (the player's tool) or the plan's own tool. */
  draw(plan: GhostPlan, current: Tool, liveStroke: readonly Point[]): void {
    const tool = current === 'pan' ? plan.tool : current;
    const tiles = tool ? plan.evaluate(tool, dedupe([...plan.tiles, ...liveStroke], this.city.size)) : [];
    const roads = new Set(tiles.filter((tile) => tile.ok).map((tile) => tile.y * this.city.size + tile.x));
    const near = (x: number, y: number) => (this.city.inBounds(x, y) && roads.has(y * this.city.size + x) ? 1 : 0);

    tiles.forEach((tile, n) => {
      let sprite = this.sprites[n];
      if (!sprite) {
        sprite = this.scene.add.image(0, 0, 'cursor');
        this.sprites.push(sprite);
      }
      let key: string = 'cursor-bad';
      if (tile.ok) {
        if (tool === 'road') {
          // Joins up with neighbouring road tiles, built or planned.
          const mask =
            this.city.neighbourMask(tile.x, tile.y, (k) => k === 'road') |
            (near(tile.x, tile.y - 1) ? 1 : 0) |
            (near(tile.x + 1, tile.y) ? 2 : 0) |
            (near(tile.x, tile.y + 1) ? 4 : 0) |
            (near(tile.x - 1, tile.y) ? 8 : 0);
          key = `road-${mask}`;
        } else {
          key = tool === 'bulldoze' ? 'grass-0' : (tool ?? 'cursor');
        }
      }
      const p = tileToWorld(tile.x, tile.y);
      sprite
        .setTexture(key)
        .setOrigin(0.5, textureOriginY(key))
        .setPosition(p.x, p.y)
        .setDepth(tile.x + tile.y + 0.4)
        .setAlpha(tile.ok ? 0.6 : tile.reason === null ? 0 : 0.9)
        .setTint(tile.ok && tool === 'bulldoze' ? 0xffd0c0 : 0xffffff)
        .setVisible(true);
    });
    for (let n = tiles.length; n < this.sprites.length; n++) this.sprites[n].setVisible(false);
  }
}

function dedupe(tiles: Point[], size: number): Point[] {
  const seen = new Set<number>();
  return tiles.filter((tile) => !seen.has(tile.y * size + tile.x) && seen.add(tile.y * size + tile.x));
}
