import { isMuted, setMuted, sfx } from '../audio/sfx';
import { COLORS } from '../config';
import { t, type TKey } from '../i18n/en';
import { COSTS, type Tool } from '../sim/city';
import { formatRupees } from '../sim/format';

interface ToolInfo {
  tool: Tool;
  icon: string;
  labelKey: TKey;
  /** Keyboard shortcut. */
  key: string;
  cost?: number;
  /** Colour of the zone on the map, shown under the button. */
  swatch?: number;
}

/** With the step 2 engine, the Move tool becomes Look mode, and the number keys are for speeds, so tools use letters. */
const ENGINE2_TOOLS: Partial<Record<Tool, Pick<ToolInfo, 'icon' | 'labelKey' | 'key'>>> = {
  pan: { icon: '👀', labelKey: 'tool.look', key: 'l' },
  road: { icon: '🛣️', labelKey: 'tool.road', key: 'r' },
  homes: { icon: '🏠', labelKey: 'tool.homes', key: 'h' },
  shops: { icon: '🛍️', labelKey: 'tool.shops', key: 's' },
  offices: { icon: '💻', labelKey: 'tool.offices', key: 'o' },
  bulldoze: { icon: '🚜', labelKey: 'tool.bulldoze', key: 'x' },
};

const STEP1_TOOLS: ToolInfo[] = [
  { tool: 'pan', icon: '✋', labelKey: 'tool.move', key: '1' },
  { tool: 'road', icon: '🛣️', labelKey: 'tool.road', key: '2', cost: COSTS.road },
  { tool: 'homes', icon: '🏠', labelKey: 'tool.homes', key: '3', cost: COSTS.zone, swatch: COLORS.homes },
  { tool: 'shops', icon: '🛍️', labelKey: 'tool.shops', key: '4', cost: COSTS.zone, swatch: COLORS.shops },
  { tool: 'offices', icon: '💻', labelKey: 'tool.offices', key: '5', cost: COSTS.zone, swatch: COLORS.offices },
  { tool: 'bulldoze', icon: '🚜', labelKey: 'tool.bulldoze', key: '6', cost: COSTS.bulldoze },
];

const TOOLS_FOR = (engine2: boolean): ToolInfo[] =>
  engine2 ? STEP1_TOOLS.map((info) => ({ ...info, ...ENGINE2_TOOLS[info.tool] })) : STEP1_TOOLS;

/** The HTML around the map: money, the toolbar, little messages and the welcome card. */
export class Hud {
  /** Set by the city scene so it hears about tool changes. */
  onToolChange: (tool: Tool) => void = () => {};

  private readonly money = byId('money');
  private readonly toastBox = byId('toast');
  private readonly buttons = new Map<Tool, HTMLButtonElement>();
  private toastTimer = 0;
  private shownMoney: number | null = null;

  constructor(options: { engine2?: boolean } = {}) {
    const TOOLS = TOOLS_FOR(options.engine2 === true);
    const toolbar = byId('toolbar');
    for (const info of TOOLS) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tool';
      const label = t(info.labelKey);
      button.title = t('tool.tooltip', { label, key: info.key });
      button.append(span('icon', info.icon), span('label', label));
      if (info.cost !== undefined) button.append(span('cost', formatRupees(info.cost)));
      if (info.swatch !== undefined) {
        const swatch = span('swatch', '');
        swatch.style.background = `#${info.swatch.toString(16).padStart(6, '0')}`;
        button.append(swatch);
      }
      button.addEventListener('click', () => {
        sfx.click();
        this.selectTool(info.tool);
      });
      toolbar.append(button);
      this.buttons.set(info.tool, button);
    }
    this.markPressed('pan');

    document.addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const match = TOOLS.find((info) => info.key === event.key || info.key === event.key.toLowerCase());
      if (match) this.selectTool(match.tool);
      else if (event.key === 'Escape') this.selectTool('pan');
    });

    const sound = byId('sound');
    const showSound = () => {
      sound.textContent = isMuted() ? '🔇' : '🔊';
      sound.setAttribute('aria-label', isMuted() ? t('sound.on') : t('sound.off'));
    };
    sound.addEventListener('click', () => {
      setMuted(!isMuted());
      showSound();
      sfx.click();
    });
    showSound();

    byId('start').addEventListener('click', () => {
      this.hideWelcome();
      sfx.coin();
      this.selectTool('road');
    });
  }

  selectTool(tool: Tool): void {
    this.markPressed(tool);
    this.onToolChange(tool);
  }

  /** Shows which tool is really picked (the scene may refuse a change while a plan waits). */
  showPicked(tool: Tool): void {
    this.markPressed(tool);
  }

  setMoney(amount: number): void {
    this.money.textContent = formatRupees(amount);
    if (this.shownMoney !== null && amount !== this.shownMoney) {
      // Restart the little bounce animation.
      this.money.classList.remove('bump');
      void this.money.offsetWidth;
      this.money.classList.add('bump');
    }
    this.shownMoney = amount;
  }

  toast(message: string, kind: 'info' | 'error' = 'info'): void {
    this.toastBox.textContent = message;
    this.toastBox.classList.toggle('error', kind === 'error');
    this.toastBox.classList.add('show');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastBox.classList.remove('show'), 2400);
  }

  hideWelcome(): void {
    byId('welcome').classList.add('hidden');
  }

  private markPressed(tool: Tool): void {
    for (const [name, button] of this.buttons) button.setAttribute('aria-pressed', String(name === tool));
  }
}

function byId(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`index.html is missing #${id}`);
  return element;
}

function span(className: string, text: string): HTMLSpanElement {
  const element = document.createElement('span');
  element.className = className;
  element.textContent = text;
  return element;
}
