import Phaser from 'phaser';
import { CityScene } from './scenes/CityScene';
import { flags as featureFlags } from './data/flags';
import { createEngine2 } from './engine2/saving';
import { t } from './i18n/en';
import { hasWebGL, showCantRunCard } from './platform/device';
import { City } from './sim/city';
import { Hud } from './ui/hud';
import { Screens2 } from './ui/screens2';
import { startPerf } from './debug/perf';
import { startSimProf } from './debug/simprof';
import { startSaveProbe } from './debug/saveProbe';
import { startSoundProbe } from './debug/soundProbe';
import { perfExtra } from './debug/perf';
import { currentQuality } from './debug/quality';
import { StressScene } from './debug/StressScene';
import { MemoryProbeScene } from './debug/MemoryProbeScene';

/** Draw at the screen's real pixel density so the art stays crisp, capped at 2x so older phones stay smooth. */
function pixelRatio(): number {
  return Math.min(window.devicePixelRatio || 1, 2);
}

const flags = new URLSearchParams(window.location.search);
const hud = new Hud({ engine2: featureFlags.engine2() && !flags.has('stress') && !flags.has('memprobe') });
if (flags.has('demo')) hud.hideWelcome();
if (flags.has('simprof')) startSimProf(); // an overlay only: milliseconds the sim takes per tick

/** A positive number from the address, such as ?objects=2000, or undefined when it's missing or not a number. */
function numberFlag(name: string): number | undefined {
  const value = Number(flags.get(name));
  return flags.has(name) && Number.isFinite(value) && value > 0 ? value : undefined;
}

// Step 0's stress and memory tests replace the city with a test scene; the game itself never starts there.
const testScene = flags.has('stress')
  ? new StressScene({
      quality: currentQuality(),
      objects: numberFlag('objects'),
      movers: numberFlag('movers'),
      zoom: numberFlag('zoom'),
    })
  : flags.has('memprobe')
    ? new MemoryProbeScene({ quality: currentQuality(), double: flags.has('double') })
    : undefined;
if (testScene) {
  hud.hideWelcome();
  document.body.classList.add('test-page');
}

/** Starts Phaser with the given scene, then the test pages and the resize handling. */
function startGame(scene: Phaser.Scene): void {
  const ratio = pixelRatio();
  const game = new Phaser.Game({
    type: Phaser.WEBGL,
    parent: 'game',
    transparent: true,
    disableContextMenu: true,
    input: { activePointers: 2 }, // two fingers, for pinch-zoom
    scale: {
      mode: Phaser.Scale.ScaleModes.NONE,
      width: Math.round(window.innerWidth * ratio),
      height: Math.round(window.innerHeight * ratio),
      zoom: 1 / ratio,
    },
    scene,
  });

  // Step 0's test pages. Each is off unless its flag is in the address. ?quality=low|high is read inside ?perf.
  if (flags.has('perf')) {
    startPerf(game);
    if (testScene) perfExtra(() => testScene.stats());
  }
  if (flags.has('saveprobe')) void startSaveProbe();
  if (flags.has('soundprobe')) startSoundProbe();

  function fitToWindow(): void {
    const r = pixelRatio();
    game.scale.setZoom(1 / r);
    game.scale.resize(Math.round(window.innerWidth * r), Math.round(window.innerHeight * r));
  }
  window.addEventListener('resize', fitToWindow);
}

const canRun = hasWebGL();
if (!canRun) {
  showCantRunCard(); // Phaser.WEBGL would throw here, so the game never starts
} else if (featureFlags.engine2() && !testScene) {
  // The step 2 engine (?engine=2): the same scene, driven by SimHost. Loads a saved city first when ?save is on too.
  void createEngine2(featureFlags.saving()).then(({ engine, notice }) => {
    const screens = new Screens2(engine);
    startGame(new CityScene(engine.city, hud, { engine, screens }));
    if (notice) hud.toast(t(notice));
  });
} else {
  startGame(testScene ?? new CityScene(City.create(), hud));
}

// Stop iPhone Safari from zooming the whole page when you pinch the map.
document.addEventListener('gesturestart', (event) => event.preventDefault());
