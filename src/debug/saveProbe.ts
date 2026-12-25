// ?saveprobe: does a save made as the page closes really reach the phone's database?
//
// A counter goes up every second. Each tick writes it to localStorage (instant, so it is the truth) and to
// IndexedDB (the real thing under test). IndexedDB is also written on pagehide and visibilitychange. On the next
// load, seconds lost = localStorage counter - IndexedDB counter. The probe uses its own keys and never touches
// the game's saves.
import { createPanel } from './panel';
import { perfExtra } from './perf';

const LS_COUNTER = 'saveprobe:counter';
const LS_HISTORY = 'saveprobe:history';
const DB_NAME = 'saveprobe';
const STORE = 'kv';
const KEEP = 10;

export interface ProbeResult {
  lost: number;
  date: string;
}

/** Seconds of play that never reached IndexedDB. Never negative. */
export function secondsLost(localCounter: number, idbCounter: number): number {
  return Math.max(0, localCounter - idbCounter);
}

/** Adds a result and keeps only the newest `keep`. */
export function addResult(history: readonly ProbeResult[], result: ProbeResult, keep = KEEP): ProbeResult[] {
  return [...history, result].slice(-keep);
}

/** One line per try, plus the worst so far. */
export function describeHistory(history: readonly ProbeResult[]): string[] {
  if (history.length === 0) return ['tries: none yet (close and reopen the page)'];
  const worst = Math.max(...history.map((r) => r.lost));
  return [`last ${history.length} tries, seconds lost: ${history.map((r) => r.lost).join(', ')} (worst ${worst})`];
}

// ---- IndexedDB (small promise wrappers) ----

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function idbRead(db: IDBDatabase): Promise<number | null> {
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE).objectStore(STORE).get('counter');
    request.onsuccess = () => resolve(typeof request.result === 'number' ? request.result : null);
    request.onerror = () => reject(request.error);
  });
}

function idbWrite(db: IDBDatabase, value: number): void {
  try {
    db.transaction(STORE, 'readwrite').objectStore(STORE).put(value, 'counter');
  } catch {
    // The database can be closed by the browser; the next tick tries again.
  }
}

function readHistory(): ProbeResult[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(LS_HISTORY) ?? '[]');
    return Array.isArray(parsed) ? (parsed as ProbeResult[]) : [];
  } catch {
    return [];
  }
}

/** Starts the probe. Shows a panel and adds lines to ?perf. */
export async function startSaveProbe(): Promise<void> {
  const panel = createPanel('?saveprobe', 'dock');
  let counter = 0;
  let history = readHistory();
  let status = 'starting...';

  const lines = (): string[] => [`save probe: counter ${counter} s, ${status}`, ...describeHistory(history)];
  const show = (): void => panel.setText(lines().join('\n'));
  perfExtra(lines);
  panel.addButton('Clear history', () => {
    history = [];
    localStorage.setItem(LS_HISTORY, '[]');
    show();
  });
  show();

  let db: IDBDatabase;
  let before: number | null;
  try {
    db = await openDb();
    before = await idbRead(db);
  } catch (error) {
    status = `IndexedDB failed: ${String(error)}`;
    show();
    return;
  }

  // Compare what the last run wrote to each place, then start a fresh run.
  const localBefore = Number(localStorage.getItem(LS_COUNTER));
  if (before !== null && localBefore > 0) {
    const lost = secondsLost(localBefore, before);
    history = addResult(history, { lost, date: new Date().toISOString() });
    localStorage.setItem(LS_HISTORY, JSON.stringify(history));
    status = `last run lost ${lost} s`;
  } else {
    status = 'first run: close and reopen the page to get a result';
  }

  const save = (): void => idbWrite(db, counter);
  const tick = (): void => {
    counter++;
    localStorage.setItem(LS_COUNTER, String(counter)); // instant: the ground truth
    save();
    show();
  };
  counter = 0;
  localStorage.setItem(LS_COUNTER, '0');
  save();
  setInterval(tick, 1000);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', save);
  show();
}
