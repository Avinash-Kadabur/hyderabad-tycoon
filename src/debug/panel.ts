// Small HTML helpers for the test overlays (?perf, ?saveprobe, ?soundprobe). Plain DOM, not drawn by Phaser.

const STYLE = `
.dbg { position: fixed; z-index: 1000; font: 12px/1.35 ui-monospace, Menlo, Consolas, monospace; color: #fff;
  background: rgba(20, 16, 30, 0.78); border-radius: 8px; padding: 6px 8px; max-width: min(92vw, 340px);
  white-space: pre-wrap; -webkit-user-select: text; user-select: text; }
.dbg h4 { margin: 0 0 2px; font-size: 12px; opacity: 0.8; }
.dbg button { display: block; min-height: 44px; min-width: 44px; margin-top: 6px; padding: 0 14px; border: 0;
  border-radius: 8px; background: #ff9f5a; color: #3b2f4a; font: 600 13px system-ui, sans-serif; touch-action: manipulation; }
#dbg-dock { position: fixed; z-index: 1000; left: 6px; bottom: 6px; display: flex; flex-direction: column; gap: 6px;
  pointer-events: none; }
#dbg-dock .dbg { position: static; pointer-events: auto; }
`;

let styled = false;
let dock: HTMLElement | null = null;

function addStyle(): void {
  if (styled) return;
  styled = true;
  const el = document.createElement('style');
  el.textContent = STYLE;
  document.head.append(el);
}

export interface Panel {
  el: HTMLElement;
  /** The panel's text (everything but its buttons). */
  setText(text: string): void;
  addButton(label: string, onClick: () => void): HTMLButtonElement;
}

/** Makes a panel. `where: 'top'` floats in the top-left corner; `'dock'` stacks panels at the bottom-left. */
export function createPanel(title: string, where: 'top' | 'dock'): Panel {
  addStyle();
  const el = document.createElement('div');
  el.className = 'dbg';
  const heading = document.createElement('h4');
  heading.textContent = title;
  const body = document.createElement('div');
  el.append(heading, body);
  if (where === 'top') {
    el.style.top = 'calc(6px + env(safe-area-inset-top))';
    el.style.left = '6px';
    document.body.append(el);
  } else {
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'dbg-dock';
      document.body.append(dock);
    }
    dock.append(el);
  }
  return {
    el,
    setText: (text) => {
      body.textContent = text;
    },
    addButton: (label, onClick) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', onClick);
      el.append(button);
      return button;
    },
  };
}

/** Copies text to the clipboard; falls back to the old selection trick. Returns whether it worked. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      // Not allowed here.
    }
    area.remove();
    return ok;
  }
}
