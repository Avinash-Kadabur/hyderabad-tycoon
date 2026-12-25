// Saving for the step 2 engine. Only used when both ?engine=2 and the saving flag are on.
import { createSaveLifecycle } from '../platform/lifecycle';
import type { TKey } from '../i18n/en';
import { createIndexedDbStore, load, save, type SaveStore } from '../save/store';
import type { State } from '../sim/state';
import { Engine2 } from './engine2';

/** Loads the saved city if there is one. `canSave` is false when saving would be unsafe (a newer save, or no storage). */
export async function loadCity(store: SaveStore): Promise<{ state?: State; canSave: boolean; notice?: TKey }> {
  try {
    const result = await load(store);
    if (result.status === 'loaded') return { state: result.state, canSave: true, notice: 'save.loaded' };
    if (result.status === 'tooNew') return { canSave: false, notice: 'save.tooNew' };
    return { canSave: true };
  } catch {
    return { canSave: false, notice: 'save.broken' };
  }
}

/** Makes the engine: loads first when saving is on, then saves after each ✓, each undo and each payday, and on leaving. */
export async function createEngine2(saving: boolean): Promise<{ engine: Engine2; notice?: TKey }> {
  if (!saving) return { engine: new Engine2() };
  const store = createIndexedDbStore();
  const loaded = await loadCity(store);
  const engine = new Engine2(loaded.state);
  if (loaded.canSave) {
    // The lifecycle saves on its own when the page is hidden or closed (saveNow), and on request after changes.
    const lifecycle = createSaveLifecycle(() => save(store, engine.host.state));
    engine.afterChange = () => lifecycle.requestSave();
    engine.host.subscribe((event) => {
      if (event.t === 'monthStarted') lifecycle.requestSave();
    });
  }
  return { engine, notice: loaded.notice };
}
