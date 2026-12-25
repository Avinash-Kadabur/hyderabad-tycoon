// The row of tool buttons, and which tools exist (step 1's numbers, or step 2's letters).
import { sfx } from '../audio/sfx';
import { COLORS } from '../config';
import { t, type TKey } from '../i18n/en';
import { COSTS, type Tool } from '../sim/city';
import { formatRupees } from '../sim/format';
import { byId, span } from './el';

export interface ToolInfo {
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

export const toolsFor = (engine2: boolean): ToolInfo[] =>
  engine2 ? STEP1_TOOLS.map((info) => ({ ...info, ...ENGINE2_TOOLS[info.tool] })) : STEP1_TOOLS;

export class Toolbar {
  private readonly buttons = new Map<Tool, HTMLButtonElement>();

  constructor(
    readonly tools: ToolInfo[],
    onPick: (tool: Tool) => void,
  ) {
    const toolbar = byId('toolbar');
    for (const info of tools) {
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
        onPick(info.tool);
      });
      toolbar.append(button);
      this.buttons.set(info.tool, button);
    }
  }

  markPressed(tool: Tool): void {
    for (const [name, button] of this.buttons) button.setAttribute('aria-pressed', String(name === tool));
  }
}
