// Checks the device can run the game, before anything starts (chapter 7's boot order, step 3).
import { t } from '../i18n/en';

/** The bit of a canvas this check needs, so a test can pass a fake one. */
export interface CanvasLike {
  getContext(id: string): unknown;
}

/** True when the browser can make a WebGL drawing surface. `Phaser.WEBGL` throws without one. */
export function hasWebGL(makeCanvas: () => CanvasLike = () => document.createElement('canvas')): boolean {
  try {
    const canvas = makeCanvas();
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Shows a friendly card in the page's style instead of the game. */
export function showCantRunCard(): void {
  document.body.classList.add('cant-run');
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.id = 'cant-run';
  const card = document.createElement('div');
  card.className = 'card';
  const face = document.createElement('div');
  face.className = 'hello';
  face.textContent = '🙈';
  const title = document.createElement('h1');
  title.textContent = t('device.noWebglTitle');
  const text = document.createElement('p');
  text.textContent = t('device.noWebglText');
  const hint = document.createElement('p');
  hint.className = 'hint';
  hint.textContent = t('device.noWebglHint');
  card.append(face, title, text, hint);
  overlay.append(card);
  document.body.append(overlay);
}
