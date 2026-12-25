import { describe, expect, it } from 'vitest';
import { tileToWorld } from '../../render/iso';
import { pick, screenToWorld, type CameraView } from './pick';

const view: CameraView = { scrollX: -215, scrollY: -450, width: 430, height: 900, zoom: 1 };

describe('pick', () => {
  it('maps the screen middle to the world point the camera centres on', () => {
    expect(screenToWorld(view, 215, 450)).toEqual({ x: 0, y: 0 });
  });

  it('finds the tile whose centre is on screen, at any scroll and zoom', () => {
    for (const zoom of [0.5, 1, 2.5]) {
      for (const [tx, ty] of [[0, 0], [5, 9], [31, 2], [14, 14]]) {
        const cam: CameraView = { scrollX: 120, scrollY: 80, width: 430, height: 900, zoom };
        const w = tileToWorld(tx, ty);
        const sx = (w.x - (cam.scrollX + cam.width / 2)) * zoom + cam.width / 2;
        const sy = (w.y - (cam.scrollY + cam.height / 2)) * zoom + cam.height / 2;
        expect(pick(cam, sx, sy)).toEqual({ x: tx, y: ty });
      }
    }
  });

  it('gives the same tile for points inside one tile', () => {
    const w = tileToWorld(3, 4);
    const sx = w.x - view.scrollX;
    const sy = w.y - view.scrollY;
    expect(pick(view, sx + 10, sy + 3)).toEqual({ x: 3, y: 4 });
    expect(pick(view, sx - 10, sy - 3)).toEqual({ x: 3, y: 4 });
  });

  it('can point off the map', () => {
    expect(pick(view, 0, 0).x).toBeLessThan(0);
  });
});
