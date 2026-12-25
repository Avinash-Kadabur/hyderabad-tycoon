// The camera: where it looks, pan limits and the player's zoom (pinch, wheel and screen resizes).
import Phaser from 'phaser';
import { ART_SCALE, MAX_ZOOM, MIN_ZOOM } from '../../config';
import { mapCorners, tileToWorld, type Point } from '../../render/iso';
import { pick, screenToWorld } from './pick';

export class CityCamera {
  /** The zoom the player chose; the camera's real zoom also allows for screen sharpness. */
  userZoom = 1;
  bounds = { left: 0, right: 0, top: 0, bottom: 0 };

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly mapSize: number,
  ) {}

  private get cam(): Phaser.Cameras.Scene2D.Camera {
    return this.scene.cameras.main;
  }

  setUp(): void {
    const scene = this.scene;
    const c = mapCorners(this.mapSize);
    this.bounds = { left: c.left.x, right: c.right.x, top: c.top.y, bottom: c.bottom.y };
    const shortSide = Math.min(scene.scale.width, scene.scale.height) * scene.scale.zoom; // in CSS pixels
    this.userZoom = Phaser.Math.Clamp(shortSide / 800, 0.45, 1.1);
    this.applyZoom();
    const middle = tileToWorld(this.mapSize / 2, this.mapSize / 2);
    scene.cameras.main.centerOn(middle.x, middle.y);
    scene.scale.on('resize', () => {
      this.applyZoom();
      this.clamp();
    });
  }

  /** Camera zoom = the player's zoom × screen sharpness ÷ the size the art is drawn at. */
  private applyZoom(): void {
    const pixelRatio = 1 / this.scene.scale.zoom;
    this.cam.setZoom((this.userZoom * pixelRatio) / ART_SCALE);
  }

  /** Zooms so the world point under screen point `from` ends up under `to` (pass the same point to zoom in place). */
  zoomAt(from: Point, to: Point, userZoom: number): void {
    const anchor = this.screenToWorld(from.x, from.y);
    this.userZoom = Phaser.Math.Clamp(userZoom, MIN_ZOOM, MAX_ZOOM);
    this.applyZoom();
    const cam = this.cam;
    cam.scrollX = anchor.x - cam.width / 2 - (to.x - cam.width / 2) / cam.zoom;
    cam.scrollY = anchor.y - cam.height / 2 - (to.y - cam.height / 2) / cam.zoom;
    this.clamp();
  }

  /** Drags the view by a finger's movement, in screen pixels. */
  panBy(dx: number, dy: number): void {
    const cam = this.cam;
    cam.scrollX -= dx / cam.zoom;
    cam.scrollY -= dy / cam.zoom;
    this.clamp();
  }

  /** Keeps the middle of the screen over the map, so you can't get lost in the sky. */
  private clamp(): void {
    const cam = this.cam;
    const x = Phaser.Math.Clamp(cam.scrollX + cam.width / 2, this.bounds.left, this.bounds.right);
    const y = Phaser.Math.Clamp(cam.scrollY + cam.height / 2, this.bounds.top, this.bounds.bottom);
    cam.scrollX = x - cam.width / 2;
    cam.scrollY = y - cam.height / 2;
  }

  screenToWorld(sx: number, sy: number): Point {
    return screenToWorld(this.cam, sx, sy);
  }

  /** The tile under a screen point. */
  tileAt(sx: number, sy: number): Point {
    return pick(this.cam, sx, sy);
  }
}
