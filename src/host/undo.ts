// The undo list: the patches that commands return, newest last.
import type { Tool, UndoPatch } from '../sim/commands';

/**
 * How many steps can be undone. Chapter 5 sets no number (the rule is "anything since the last payday"), and a
 * payday is 600 ticks (60 s at x1) away at most, so 100 builds is far more than a player makes in a month, while a
 * patch is a few numbers, so the list stays tiny. When it is full, the oldest step is forgotten.
 */
export const MAX_UNDO = 100;

/** One undoable step. It keeps the command's inputs too, so a later step can add Redo by applying it again. */
export interface UndoRecord {
  tool: Tool;
  x: number;
  y: number;
  patch: UndoPatch;
}

export interface UndoStack {
  push(record: UndoRecord): void;
  /** Takes the newest record off the list, or undefined if there is none. */
  pop(): UndoRecord | undefined;
  /** What the HUD's undo button shows. */
  count(): number;
  /** Empties the list (at payday, your work is locked in). */
  clear(): void;
}

export function createUndoStack(limit: number = MAX_UNDO): UndoStack {
  const records: UndoRecord[] = [];
  return {
    push(record) {
      records.push(record);
      if (records.length > limit) records.shift();
    },
    pop: () => records.pop(),
    count: () => records.length,
    clear() {
      records.length = 0;
    },
  };
}
