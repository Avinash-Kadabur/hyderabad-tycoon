// The little extras on the map: clouds, twinkling water, sparkles, puffs, flashes and floating prices.
import Phaser from 'phaser';
import { sfx } from '../../audio/sfx';
import { mapCorners, tileToWorld, type Point } from '../../render/iso';

/** Drawing order. Tiles use x + y (0 to 126); everything else sits below or above them. */
export const DEPTH = { island: -10, cloudShadows: 5_000, clouds: 9_000, effects: 9_200, cursor: 9_500 };

interface Cloud {
  cloud: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Image;
  speed: number;
}

export class Effects {
  private readonly clouds: Cloud[] = [];
  private lastSoundAt = 0;

  constructor(private readonly scene: Phaser.Scene) {}

  createClouds(size: number): void {
    const c = mapCorners(size);
    for (let i = 0; i < 6; i++) {
      const x = between(c.left.x, c.right.x);
      const y = between(c.top.y, c.bottom.y);
      const scale = between(1.2, 2.2);
      const shadow = this.scene.add
        .image(x + 60, y + 220, 'cloud')
        .setScale(scale)
        .setTint(0x2c4a3a)
        .setAlpha(0.1)
        .setDepth(DEPTH.cloudShadows);
      const cloud = this.scene.add.image(x, y, 'cloud').setScale(scale).setAlpha(0.8).setDepth(DEPTH.clouds);
      this.clouds.push({ cloud, shadow, speed: between(10, 24) });
    }
  }

  /** Clouds drift slowly east, and fade away when you zoom in close. */
  updateClouds(delta: number, userZoom: number, bounds: { left: number; right: number }): void {
    const fade = Phaser.Math.Clamp((1.4 - userZoom) / 0.6, 0, 1);
    for (const c of this.clouds) {
      c.cloud.x += (c.speed * delta) / 1000;
      if (c.cloud.x > bounds.right + 300) c.cloud.x = bounds.left - 300;
      c.shadow.setPosition(c.cloud.x + 60, c.cloud.y + 220);
      c.cloud.setAlpha(0.8 * fade);
    }
  }

  twinkleWater(waterTiles: readonly Point[]): void {
    if (waterTiles.length === 0) return;
    const tile = waterTiles[Math.floor(Math.random() * waterTiles.length)];
    const p = tileToWorld(tile.x, tile.y);
    const spark = this.scene.add
      .image(p.x + between(-30, 30), p.y + between(-10, 10), 'spark')
      .setScale(0)
      .setDepth(tile.x + tile.y + 0.5);
    this.scene.tweens.add({
      targets: spark,
      scale: 0.6,
      duration: 450,
      yoyo: true,
      ease: 'Sine.easeInOut',
      onComplete: () => spark.destroy(),
    });
  }

  sparkle(tile: Point, step: number): void {
    const p = tileToWorld(tile.x, tile.y);
    this.flash(tile, 'cursor');
    for (let i = 0; i < 4; i++) {
      const star = this.scene.add
        .image(p.x + between(-34, 34), p.y + between(-14, 10), 'spark')
        .setDepth(DEPTH.effects)
        .setScale(between(0.5, 0.9))
        .setTint(i % 2 === 0 ? 0xffffff : 0xfff2a8);
      this.scene.tweens.add({
        targets: star,
        y: star.y - between(40, 80),
        scale: 0,
        duration: between(450, 750),
        ease: 'Cubic.easeOut',
        onComplete: () => star.destroy(),
      });
    }
    this.playThrottled(() => sfx.pop(step - 1));
  }

  puff(tile: Point): void {
    const p = tileToWorld(tile.x, tile.y);
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      const dust = this.scene.add.image(p.x, p.y - 10, 'puff').setDepth(DEPTH.effects).setScale(0.6).setTint(0xf3e4cc);
      this.scene.tweens.add({
        targets: dust,
        x: p.x + Math.cos(angle) * 56,
        y: p.y - 22 + Math.sin(angle) * 26,
        scale: 1.6,
        alpha: 0,
        duration: 560,
        ease: 'Cubic.easeOut',
        onComplete: () => dust.destroy(),
      });
    }
    this.playThrottled(() => sfx.poof());
  }

  flash(tile: Point, key: 'cursor' | 'cursor-bad'): void {
    const p = tileToWorld(tile.x, tile.y);
    const flash = this.scene.add.image(p.x, p.y, key).setDepth(DEPTH.effects).setAlpha(0.9);
    this.scene.tweens.add({
      targets: flash,
      alpha: 0,
      scale: 1.15,
      duration: 360,
      ease: 'Quad.easeOut',
      onComplete: () => flash.destroy(),
    });
  }

  floatText(tile: Point, text: string): void {
    const p = tileToWorld(tile.x, tile.y);
    const label = this.scene.add
      .text(p.x, p.y - 40, text, {
        fontFamily: '"Baloo 2", system-ui, sans-serif',
        fontSize: '40px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#e0862f',
        strokeThickness: 10,
      })
      .setOrigin(0.5)
      .setDepth(DEPTH.effects);
    this.scene.tweens.add({
      targets: label,
      y: label.y - 90,
      alpha: 0,
      duration: 1200,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }

  /** Plays a sound unless one just played, so fast drags don't turn into noise. */
  private playThrottled(play: () => void): void {
    if (this.scene.time.now - this.lastSoundAt < 45) return;
    this.lastSoundAt = this.scene.time.now;
    play();
  }
}

function between(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
