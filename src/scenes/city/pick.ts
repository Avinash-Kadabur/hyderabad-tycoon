// Turning a touch or click into a tile. Pure maths (no Phaser), so it is easy to test.
import { worldToTile, type Point } from '../../render/iso';

/** The parts of a camera that picking needs: where it looks, how big it is and how far it is zoomed. */
export interface CameraView {
  scrollX: number;
  scrollY: number;
  width: number;
  height: number;
  zoom: number;
}

/** The world-pixel position under screen point (sx, sy). */
export function screenToWorld(view: CameraView, sx: number, sy: number): Point {
  return {
    x: view.scrollX + view.width / 2 + (sx - view.width / 2) / view.zoom,
    y: view.scrollY + view.height / 2 + (sy - view.height / 2) / view.zoom,
  };
}

/** The tile under screen point (sx, sy) (may be off the map). */
export function pick(view: CameraView, sx: number, sy: number): Point {
  const world = screenToWorld(view, sx, sy);
  return worldToTile(world.x, world.y);
}
