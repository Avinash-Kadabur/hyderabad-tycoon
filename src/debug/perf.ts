// The ?perf overlay: an HTML box on top of the page with frame and memory numbers, plus a "Copy results" button.
import type Phaser from 'phaser';
import { currentQuality, reportedDeviceMemory } from './quality';
import { copyText, createPanel } from './panel';
import { estimateRefreshHz, median, percentile } from './perfMath';

type ExtraLines = () => string[];
const extras = new Set<ExtraLines>();

/** Lets a scene or probe add its own lines to ?perf and Copy results. Returns a function that removes them. */
export function perfExtra(lines: ExtraLines): () => void {
  extras.add(lines);
  return () => extras.delete(lines);
}

const FRAMES_KEPT = 600; // about 10 seconds at 60 fps
const REFRESH_GAPS_KEPT = 120;

/** Counts the WebGL draw calls Phaser makes. Phaser 4 has no counter, so we wrap the two draw functions. */
function countDrawCalls(game: Phaser.Game): () => number | null {
  const renderer = game.renderer as Phaser.Renderer.WebGL.WebGLRenderer | Phaser.Renderer.Canvas.CanvasRenderer;
  const gl = (renderer as Phaser.Renderer.WebGL.WebGLRenderer).gl as WebGL2RenderingContext | undefined;
  if (!gl) return () => null; // canvas renderer: no draw calls to count
  let thisFrame = 0;
  let lastFrame = 0;
  for (const name of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'] as const) {
    const original = gl[name] as (...args: unknown[]) => void;
    (gl as unknown as Record<string, unknown>)[name] = (...args: unknown[]) => {
      thisFrame++;
      original.apply(gl, args);
    };
  }
  game.events.on('prerender', () => {
    thisFrame = 0;
  });
  game.events.on('postrender', () => {
    lastFrame = thisFrame;
  });
  return () => lastFrame;
}

/** Counts drawn objects in the running scenes, looking inside containers and layers. */
function countSprites(game: Phaser.Game): number {
  const walk = (items: readonly Phaser.GameObjects.GameObject[]): number => {
    let n = 0;
    for (const item of items) {
      const inner = (item as { list?: unknown }).list;
      n += Array.isArray(inner) ? walk(inner as Phaser.GameObjects.GameObject[]) : 1;
    }
    return n;
  };
  return game.scene.getScenes(true).reduce((sum, scene) => sum + walk(scene.children.list), 0);
}

function heapMiB(): string {
  const memory = (performance as Performance & { memory?: { usedJSHeapSize: number } }).memory;
  return memory ? `${(memory.usedJSHeapSize / 1048576).toFixed(1)} MiB` : 'n/a (not offered by this browser)';
}

/** Shows the overlay. Call once, after the Phaser game has been created. */
export function startPerf(game: Phaser.Game): void {
  const panel = createPanel('?perf', 'top');
  const frameTimes: number[] = [];
  const stamps: number[] = []; // when each of the last frames finished, for fps
  let last = performance.now();
  game.events.on('postrender', () => {
    const now = performance.now();
    frameTimes.push(now - last);
    if (frameTimes.length > FRAMES_KEPT) frameTimes.shift();
    stamps.push(now);
    while (stamps.length > 0 && now - stamps[0]! > 1000) stamps.shift();
    last = now;
  });

  // Our own animation-frame loop, separate from Phaser's, so a capped game still shows the screen's real rate.
  const gaps: number[] = [];
  let lastRaf = performance.now();
  const raf = (t: number): void => {
    gaps.push(t - lastRaf);
    if (gaps.length > REFRESH_GAPS_KEPT) gaps.shift();
    lastRaf = t;
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  const drawCalls = countDrawCalls(game);

  const lines = (): string[] => {
    const loop = game.loop;
    const hz = estimateRefreshHz(gaps);
    const calls = drawCalls();
    const ms = (v: number): string => v.toFixed(1);
    const memory = reportedDeviceMemory();
    const out = [
      `fps: ${stamps.length}, cap: ${loop.hasFpsLimit ? loop.fpsLimit : 'none'}`,
      `screen refresh: ${hz === null ? 'measuring...' : `~${hz} Hz`}`,
      `frame ms: median ${ms(median(frameTimes))}, slowest 5% ${ms(percentile(frameTimes, 0.95))}`,
      `draw calls: ${calls === null ? 'n/a (canvas renderer)' : calls}`,
      `sprites: ${countSprites(game)}`,
      `quality: ${currentQuality()}, pixel ratio: ${(1 / game.scale.zoom).toFixed(2)}`,
      `deviceMemory: ${memory === undefined ? 'not reported' : `${memory} GB`}`,
      `JS heap: ${heapMiB()}`,
    ];
    for (const extra of extras) {
      try {
        out.push(...extra());
      } catch {
        out.push('(an extra line failed)');
      }
    }
    return out;
  };

  const copyButton = panel.addButton('Copy results', () => {
    const text = [
      `Hyderabad Tycoon ${__APP_VERSION__}`,
      `date: ${new Date().toISOString()}`,
      `page: ${window.location.search || '(no flags)'}`,
      ...lines(),
      `user agent: ${navigator.userAgent}`,
    ].join('\n');
    void copyText(text).then((ok) => {
      copyButton.textContent = ok ? 'Copied!' : 'Copy failed';
      setTimeout(() => (copyButton.textContent = 'Copy results'), 1500);
    });
  });

  const refresh = (): void => panel.setText(`v${__APP_VERSION__}\n${lines().join('\n')}`);
  refresh();
  setInterval(refresh, 500);
}
