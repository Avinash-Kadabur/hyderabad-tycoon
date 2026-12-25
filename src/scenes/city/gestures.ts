// Touch and mouse: one finger pans or paints, two fingers pinch-zoom, the wheel zooms.
// This works out what the fingers mean; the scene decides what building does.
import Phaser from 'phaser';
import { tileLine, type Point } from '../../render/iso';
import type { Tool } from '../../sim/city';
import type { CityCamera } from './camera';

/** How far (in CSS pixels) a finger has to move before a tap turns into a drag. */
const DRAG_THRESHOLD = 10;

export interface PaintStroke {
  kind: 'paint';
  startX: number;
  startY: number;
  /** The tile the drag last reached, or null while it's still just a tap. */
  last: Point | null;
  lastBuilt: Point | null;
  spent: number;
  built: number;
  /** Only one "you can't do that" message per stroke. */
  warned: boolean;
  /** Step 2 engine only: the tiles this stroke has drawn so far (a ghost, until ✓). */
  tiles: Point[];
}

type Gesture =
  | { kind: 'none' }
  | { kind: 'pan'; lastX: number; lastY: number }
  | PaintStroke
  | { kind: 'pinch'; startDistance: number; startZoom: number; lastMid: Point }
  | { kind: 'wait' }; // after a pinch, ignore fingers until they've all lifted

/** What the gestures need from the scene. */
export interface GestureHost {
  getTool(): Tool;
  hideCursor(): void;
  showCursor(tile: Point, bad: boolean): void;
  hover(pointer: Phaser.Input.Pointer): void;
  build(stroke: PaintStroke, tile: Point): void;
  finishStroke(stroke: PaintStroke): void;
}

export class Gestures {
  private gesture: Gesture = { kind: 'none' };

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly camera: CityCamera,
    private readonly host: GestureHost,
  ) {}

  setUp(): void {
    const input = this.scene.input;
    input.on('pointerdown', this.onPointerDown, this);
    input.on('pointermove', this.onPointerMove, this);
    input.on('pointerup', this.onPointerUp, this);
    input.on('pointerupoutside', this.onPointerUp, this);
    input.on('wheel', this.onWheel, this);
    input.on('gameout', () => this.host.hideCursor());
  }

  private pressedPointers(): Phaser.Input.Pointer[] {
    return this.scene.input.manager.pointers.filter((pointer) => pointer.isDown);
  }

  private onPointerDown(pointer: Phaser.Input.Pointer): void {
    const pressed = this.pressedPointers();
    if (pressed.length >= 2) {
      // A second finger turns whatever was happening into a pinch.
      if (this.gesture.kind === 'paint') this.host.finishStroke(this.gesture);
      const [a, b] = pressed;
      this.gesture = { kind: 'pinch', startDistance: distance(a, b), startZoom: this.camera.userZoom, lastMid: midpoint(a, b) };
      return;
    }
    if (this.host.getTool() === 'pan' || pointer.rightButtonDown() || pointer.middleButtonDown()) {
      this.gesture = { kind: 'pan', lastX: pointer.x, lastY: pointer.y };
    } else {
      this.gesture = {
        kind: 'paint',
        startX: pointer.x,
        startY: pointer.y,
        last: null,
        lastBuilt: null,
        spent: 0,
        built: 0,
        warned: false,
        tiles: [],
      };
    }
    this.host.hideCursor();
  }

  private onPointerMove(pointer: Phaser.Input.Pointer): void {
    const gesture = this.gesture;
    switch (gesture.kind) {
      case 'pinch': {
        const pressed = this.pressedPointers();
        if (pressed.length < 2 || gesture.startDistance === 0) return;
        const [a, b] = pressed;
        const mid = midpoint(a, b);
        this.camera.zoomAt(gesture.lastMid, mid, gesture.startZoom * (distance(a, b) / gesture.startDistance));
        gesture.lastMid = mid;
        return;
      }
      case 'pan': {
        if (!pointer.isDown) return;
        this.camera.panBy(pointer.x - gesture.lastX, pointer.y - gesture.lastY);
        gesture.lastX = pointer.x;
        gesture.lastY = pointer.y;
        return;
      }
      case 'paint': {
        if (!pointer.isDown) return;
        if (gesture.last === null) {
          const moved = Math.hypot(pointer.x - gesture.startX, pointer.y - gesture.startY) * this.scene.scale.zoom;
          if (moved < DRAG_THRESHOLD) return;
          gesture.last = this.camera.tileAt(gesture.startX, gesture.startY);
          this.host.build(gesture, gesture.last);
        }
        const here = this.camera.tileAt(pointer.x, pointer.y);
        if (here.x !== gesture.last.x || here.y !== gesture.last.y) {
          for (const tile of tileLine(gesture.last.x, gesture.last.y, here.x, here.y).slice(1)) this.host.build(gesture, tile);
          gesture.last = here;
        }
        this.host.showCursor(here, false);
        return;
      }
      case 'none':
        this.host.hover(pointer);
        return;
      case 'wait':
        return;
    }
  }

  private onPointerUp(pointer: Phaser.Input.Pointer): void {
    const gesture = this.gesture;
    if (gesture.kind === 'paint') {
      if (gesture.last === null) this.host.build(gesture, this.camera.tileAt(gesture.startX, gesture.startY)); // it was a tap
      this.host.finishStroke(gesture);
    }
    if (pointer.wasTouch) this.host.hideCursor();
    this.gesture = this.pressedPointers().length > 0 ? { kind: 'wait' } : { kind: 'none' };
  }

  private onWheel(pointer: Phaser.Input.Pointer, _over: unknown, _deltaX: number, deltaY: number): void {
    const at = { x: pointer.x, y: pointer.y };
    this.camera.zoomAt(at, at, this.camera.userZoom * Math.exp(-deltaY * 0.0015));
  }
}

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
