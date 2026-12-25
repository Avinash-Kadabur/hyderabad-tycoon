// The extra screens the step 2 engine adds: your money pill, the date and speed row, the ✓ / ✗ confirm bar
// and the undo button. They are built here, so with the flag off the page is exactly step 1's.
import { sfx } from '../audio/sfx';
import type { Speed } from '../host/clock';
import { t, type TKey } from '../i18n/en';
import type { Engine2 } from '../engine2/engine2';
import type { PlanSummary } from '../engine2/ghostPlan';
import { formatRupees } from '../sim/format';

/** What the scene does when a button is tapped. */
export interface ScreenActions {
  confirm(): void;
  cancel(): void;
  removeLast(): void;
  undo(): void;
}

const SPEEDS: Speed[] = [1, 2, 3];

export class Screens2 {
  private actions: ScreenActions | null = null;
  private readonly tijori: HTMLElement;
  private readonly budget = document.getElementById('money');
  private readonly date: HTMLElement;
  private readonly pause: HTMLButtonElement;
  private readonly speedButton: HTMLButtonElement;
  private readonly bar: HTMLElement;
  private readonly barText: HTMLElement;
  private readonly yes: HTMLButtonElement;
  private readonly removeButton: HTMLButtonElement;
  private readonly undoButton: HTMLButtonElement;
  private readonly undoCount: HTMLElement;
  /** The speed to go back to when pause is tapped again. */
  private resumeSpeed: Speed = 1;

  constructor(private readonly engine: Engine2) {
    document.body.classList.add('engine2');
    this.budget?.setAttribute('title', t('pill.budget'));

    // Wallet pills: the city budget is step 1's money pill; your Tijori goes beside it.
    this.tijori = div('pill money gold');
    this.tijori.title = t('pill.tijoriHint');
    document.querySelector('#topbar .right')?.prepend(this.tijori);

    // Row 2: the date, pause and the speeds.
    const row = div('');
    row.id = 'clockbar';
    this.date = div('pill date');
    this.pause = button('⏸', t('speed.pause'), () => this.togglePause());
    // One button cycles ×1, ×2, ×3 (chapter 5); the keys 0 to 3 still pick a speed directly.
    this.speedButton = button('×1', t('speed.set', { n: 1 }), () => this.cycleSpeed());
    this.speedButton.classList.add('speed');
    row.append(this.date, this.pause, this.speedButton);
    document.body.append(row);

    // The confirm bar: ✗ on the left, the price in the middle, ✓ on the right.
    this.bar = div('');
    this.bar.id = 'confirmbar';
    this.bar.setAttribute('role', 'group');
    const no = button('✗', t('confirm.no'), () => this.actions?.cancel());
    no.classList.add('no');
    this.barText = div('words');
    this.barText.setAttribute('aria-live', 'polite');
    this.yes = button('✓', t('confirm.yes'), () => this.actions?.confirm());
    this.yes.classList.add('yes');
    this.removeButton = button('↶', t('confirm.removeLast'), () => this.actions?.removeLast());
    this.removeButton.classList.add('remove');
    this.removeButton.textContent = `↶ ${t('confirm.removeLast')}`;
    this.bar.append(no, this.barText, this.yes, this.removeButton);
    document.body.append(this.bar);

    // Undo, bottom-left, with the number of steps it can undo.
    this.undoButton = button('↩', t('undo.button'), () => this.actions?.undo());
    this.undoButton.id = 'undo';
    this.undoButton.title = t('undo.tooltip', { key: 'Ctrl+Z' });
    this.undoCount = span('count');
    this.undoButton.append(this.undoCount);
    document.body.append(this.undoButton);

    document.addEventListener('keydown', (event) => this.onKey(event));

    engine.host.subscribe((e) => {
      if (e.t === 'walletChanged') this.showMoney();
      else if (e.t === 'dateChanged') this.showDate();
      else if (e.t === 'monthStarted') this.showUndo();
    });
    this.showMoney();
    this.showDate();
    this.showSpeed();
    this.showUndo();
    this.showPlan(null);
  }

  /** Called by the scene once it can do things. */
  bind(actions: ScreenActions): void {
    this.actions = actions;
  }

  showMoney(): void {
    this.tijori.textContent = `${t('pill.tijori')} ${formatRupees(this.engine.city.tijori)}`;
  }

  showUndo(): void {
    const n = this.engine.undoCount();
    this.undoCount.textContent = String(n);
    this.undoButton.classList.toggle('empty', n === 0);
    this.undoButton.setAttribute('aria-label', `${t('undo.button')} (${n})`);
  }

  /** Shows the plan's price in the confirm bar, or hides the bar when there is no plan. */
  showPlan(summary: PlanSummary | null): void {
    this.bar.classList.toggle('show', summary !== null);
    if (!summary) return;
    this.removeButton.hidden = this.engine.plan.strokeCount < 2;
    const price = formatRupees(summary.total);
    let words = summary.count === 1 ? t('confirm.one', { price }) : t('confirm.many', { count: summary.count, price });
    if (summary.count === 0) words = summary.reason ?? t('confirm.dropped');
    else if (summary.leftOut > 0) words += ` · ${t('confirm.leftOut', { count: summary.leftOut })}`;
    if (summary.short) words = t('confirm.short', { price: formatRupees(summary.shortBy) });
    this.barText.textContent = words;
    this.barText.classList.toggle('red', summary.short);
    this.yes.disabled = summary.count === 0 || summary.short;
  }

  /** A little wobble to say "deal with this first". */
  pulseBar(): void {
    this.bar.classList.remove('pulse');
    void this.bar.offsetWidth;
    this.bar.classList.add('pulse');
  }

  private showDate(): void {
    const c = this.engine.host.state.clock;
    this.date.textContent =
      c.calendarStarted === 0
        ? `🏠⏱ ${t('date.waiting')}`
        : t('date.shown', { year: c.year, month: t(`month.${c.month}` as TKey), day: c.day });
  }

  private showSpeed(): void {
    const speed = this.engine.host.getSpeed();
    this.pause.setAttribute('aria-pressed', String(speed === 0));
    const shown = speed > 0 ? speed : this.resumeSpeed;
    this.speedButton.textContent = `×${shown}`;
    this.speedButton.setAttribute('aria-label', t('speed.set', { n: shown }));
    this.speedButton.title = t('speed.set', { n: shown });
  }

  private cycleSpeed(): void {
    const current = this.engine.host.getSpeed() === 0 ? this.resumeSpeed : (this.engine.host.getSpeed() as Speed);
    this.setSpeed(SPEEDS[(SPEEDS.indexOf(current) + 1) % SPEEDS.length]);
  }

  private setSpeed(speed: Speed): void {
    if (speed > 0) this.resumeSpeed = speed;
    this.engine.host.setSpeed(speed);
    this.showSpeed();
  }

  private togglePause(): void {
    this.setSpeed(this.engine.host.getSpeed() === 0 ? this.resumeSpeed : 0);
  }

  private onKey(event: KeyboardEvent): void {
    if (event.altKey) return;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      this.actions?.undo();
      return;
    }
    if (event.ctrlKey || event.metaKey) return;
    if (event.key >= '0' && event.key <= '3') {
      this.setSpeed(Number(event.key) as Speed);
      sfx.click();
    } else if (event.key === ' ') {
      event.preventDefault();
      this.togglePause();
    } else if (event.key === 'Enter' && !this.yes.disabled && this.bar.classList.contains('show')) {
      this.actions?.confirm();
    } else if (event.key === 'Escape' && this.bar.classList.contains('show')) {
      this.actions?.cancel();
    }
  }
}

function div(className: string): HTMLDivElement {
  const element = document.createElement('div');
  element.className = className;
  return element;
}

function span(className: string): HTMLSpanElement {
  const element = document.createElement('span');
  element.className = className;
  return element;
}

function button(text: string, label: string, onClick: () => void): HTMLButtonElement {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = 'round';
  element.textContent = text;
  element.setAttribute('aria-label', label);
  element.title = label;
  element.addEventListener('click', () => {
    sfx.click();
    onClick();
  });
  return element;
}
