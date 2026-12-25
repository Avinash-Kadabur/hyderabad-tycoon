import { isMuted, setMuted, sfx } from '../audio/sfx';
import { t } from '../i18n/en';
import type { Tool } from '../sim/city';
import { formatRupees } from '../sim/format';
import { byId } from './el';
import { bindToolKeys } from './keys';
import { Toolbar, toolsFor } from './toolbar';

/** The HTML around the map: money, the toolbar, little messages and the welcome card. */
export class Hud {
  /** Set by the city scene so it hears about tool changes. */
  onToolChange: (tool: Tool) => void = () => {};

  private readonly money = byId('money');
  private readonly toastBox = byId('toast');
  private readonly toolbar: Toolbar;
  private toastTimer = 0;
  private shownMoney: number | null = null;

  constructor(options: { engine2?: boolean } = {}) {
    const tools = toolsFor(options.engine2 === true);
    this.toolbar = new Toolbar(tools, (tool) => this.selectTool(tool));
    this.markPressed('pan');

    bindToolKeys(tools, (tool) => this.selectTool(tool));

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
    this.toolbar.markPressed(tool);
  }
}
