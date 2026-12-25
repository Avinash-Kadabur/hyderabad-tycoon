// The ?simprof overlay: how long the simulation takes. The day slots (chapter 2) don't exist yet, so this shows
// milliseconds per TICK, averaged over about the last 600 ticks (one minute at x1), plus the slowest batch.
// When the day slots arrive, time each one here instead. Measured in src/host/simHost.ts around the tick loop.
import { createTimingWindow, setTickTimer } from '../host/simTiming';
import { createPanel } from './panel';

export function startSimProf(): void {
  const window600 = createTimingWindow(600);
  setTickTimer((ms, ticks) => window600.add(ms, ticks));
  const panel = createPanel('simprof', 'dock');
  const show = () => {
    const { avg, worst, ticks } = window600.stats();
    panel.setText(
      ticks === 0
        ? 'Sim: waiting for ticks (is the game paused?)'
        : `Sim per tick: ${avg.toFixed(3)} ms avg, ${worst.toFixed(3)} ms worst\nover the last ${ticks} ticks (day slots: not built yet)`,
    );
  };
  show();
  setInterval(show, 500);
}
