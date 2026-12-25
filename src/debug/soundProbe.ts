// ?soundprobe: checks sound on a real phone. Unlocks on the first tap, shows the audio session type and the
// sample rate we were actually given, logs every state change, and resumes after calls or Siri on the next tap.
import { perfExtra } from './perf';
import { createPanel } from './panel';

interface AudioSession {
  type: string;
}

const LOG_KEPT = 8;

/** A short rising "pop", like step 1's. */
function beep(ac: AudioContext): void {
  const start = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.frequency.setValueAtTime(520, start);
  osc.frequency.exponentialRampToValueAtTime(900, start + 0.15);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.2, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2);
  osc.connect(gain).connect(ac.destination);
  osc.start(start);
  osc.stop(start + 0.25);
}

export function startSoundProbe(): void {
  const panel = createPanel('?soundprobe', 'dock');
  const log: string[] = [];
  const stamp = (): string => new Date().toLocaleTimeString();
  const note = (message: string): void => {
    log.push(`${stamp()} ${message}`);
    if (log.length > LOG_KEPT) log.shift();
    show();
  };

  // Safari's audio session decides whether the silent switch mutes us. Not every browser has it.
  const session = (navigator as Navigator & { audioSession?: AudioSession }).audioSession;
  let context: AudioContext | null = null;
  let unlocked = false;

  const infoLines = (): string[] => [
    `audioSession: ${session ? session.type : 'not available'}`,
    context
      ? `context: ${context.state}, rate granted ${context.sampleRate} Hz (asked 24000)`
      : 'context: not created yet (tap anywhere)',
    `unlocked: ${unlocked ? 'yes' : 'no'}`,
    'decoded sound memory: n/a (no sounds are decoded yet)',
  ];
  const show = (): void => panel.setText([...infoLines(), ...log].join('\n'));
  perfExtra(() => [...infoLines(), ...log.slice(-3)]);

  const create = (): void => {
    if (context) return;
    const Context =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Context) return note('no Web Audio here');
    try {
      context = new Context({ sampleRate: 24000 });
    } catch (error) {
      note(`24 kHz refused (${String(error)}); using the default`);
      context = new Context();
    }
    note(`created: ${context.state}, ${context.sampleRate} Hz`);
    // The 'interrupted' state is Safari's; the lib types only know suspended, running and closed.
    context.addEventListener('statechange', () => note(`state -> ${context?.state}`));
  };

  /** Called on every tap: unlocks the first time, and resumes after an interruption (call, Siri, lock). */
  const onTap = (): void => {
    create();
    if (!context) return;
    if (!unlocked) {
      unlocked = true;
      note('unlocked by first pointerup');
    }
    if (context.state !== 'running') {
      context.resume().then(
        () => note(`resume ok: ${context?.state}`),
        (error: unknown) => note(`resume failed: ${String(error)}`),
      );
    }
  };
  window.addEventListener('pointerup', onTap);

  panel.addButton('Play test sound', () => {
    // Buttons are taps too, so onTap has already created and resumed the context. We play on the probe's own
    // 24 kHz context (src/audio/sfx.ts keeps its own, so it couldn't show the granted rate).
    if (context) beep(context);
    note(`test sound played (state ${context?.state ?? 'none'})`);
  });
  note('ready: tap anywhere to unlock');
}
