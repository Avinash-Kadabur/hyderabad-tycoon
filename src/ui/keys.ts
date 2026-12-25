// Keyboard shortcuts. Each function adds one listener to the page.
import { sfx } from '../audio/sfx';
import type { Speed } from '../host/clock';
import type { Tool } from '../sim/city';
import type { ToolInfo } from './toolbar';

/** Tool keys (1 to 6, or letters with the step 2 engine), and Escape for the move or look tool. */
export function bindToolKeys(tools: ToolInfo[], select: (tool: Tool) => void): void {
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const match = tools.find((info) => info.key === event.key || info.key === event.key.toLowerCase());
    if (match) select(match.tool);
    else if (event.key === 'Escape') select('pan');
  });
}

/** What the step 2 engine's keys can do. */
export interface EngineKeyActions {
  undo(): void;
  confirm(): void;
  cancel(): void;
  setSpeed(speed: Speed): void;
  togglePause(): void;
  /** The ✓ / ✗ bar is showing. */
  barShown(): boolean;
  /** ✓ can be tapped right now. */
  canConfirm(): boolean;
}

/** Ctrl+Z undo, 0 to 3 for speeds, space to pause, Enter for ✓ and Escape for ✗. */
export function bindEngineKeys(actions: EngineKeyActions): void {
  document.addEventListener('keydown', (event) => {
    if (event.altKey) return;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      actions.undo();
      return;
    }
    if (event.ctrlKey || event.metaKey) return;
    if (event.key >= '0' && event.key <= '3') {
      actions.setSpeed(Number(event.key) as Speed);
      sfx.click();
    } else if (event.key === ' ') {
      event.preventDefault();
      actions.togglePause();
    } else if (event.key === 'Enter' && actions.canConfirm() && actions.barShown()) {
      actions.confirm();
    } else if (event.key === 'Escape' && actions.barShown()) {
      actions.cancel();
    }
  });
}
