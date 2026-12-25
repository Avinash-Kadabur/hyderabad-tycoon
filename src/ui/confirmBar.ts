// The ✗ / price / ✓ bar that waits for a plan, and the undo button beside it.
import { t } from '../i18n/en';
import type { PlanSummary } from '../engine2/ghostPlan';
import { formatRupees } from '../sim/format';
import { div, roundButton, span } from './el';

/** What the scene does when a button is tapped. */
export interface ConfirmActions {
  confirm(): void;
  cancel(): void;
  removeLast(): void;
}

export class ConfirmBar {
  private readonly bar: HTMLElement;
  private readonly barText: HTMLElement;
  private readonly yes: HTMLButtonElement;
  private readonly removeButton: HTMLButtonElement;

  /** `strokeCount` says how many strokes the waiting plan has (Remove last needs two or more). */
  constructor(
    private readonly actions: () => ConfirmActions | null,
    private readonly strokeCount: () => number,
  ) {
    // The confirm bar: ✗ on the left, the price in the middle, ✓ on the right.
    this.bar = div('');
    this.bar.id = 'confirmbar';
    this.bar.setAttribute('role', 'group');
    const no = roundButton('✗', t('confirm.no'), () => this.actions()?.cancel());
    no.classList.add('no');
    this.barText = div('words');
    this.barText.setAttribute('aria-live', 'polite');
    this.yes = roundButton('✓', t('confirm.yes'), () => this.actions()?.confirm());
    this.yes.classList.add('yes');
    this.removeButton = roundButton('↶', t('confirm.removeLast'), () => this.actions()?.removeLast());
    this.removeButton.classList.add('remove');
    this.removeButton.textContent = `↶ ${t('confirm.removeLast')}`;
    this.bar.append(no, this.barText, this.yes, this.removeButton);
    document.body.append(this.bar);
  }

  /** Shows the plan's price in the confirm bar, or hides the bar when there is no plan. */
  showPlan(summary: PlanSummary | null): void {
    this.bar.classList.toggle('show', summary !== null);
    if (!summary) return;
    this.removeButton.hidden = this.strokeCount() < 2;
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
  pulse(): void {
    this.bar.classList.remove('pulse');
    void this.bar.offsetWidth;
    this.bar.classList.add('pulse');
  }

  isShown(): boolean {
    return this.bar.classList.contains('show');
  }

  canConfirm(): boolean {
    return !this.yes.disabled;
  }
}

/** Undo, bottom-left, with the number of steps it can undo. */
export class UndoButton {
  private readonly button: HTMLButtonElement;
  private readonly count: HTMLElement;

  constructor(onUndo: () => void) {
    this.button = roundButton('↩', t('undo.button'), onUndo);
    this.button.id = 'undo';
    this.button.title = t('undo.tooltip', { key: 'Ctrl+Z' });
    this.count = span('count');
    this.button.append(this.count);
    document.body.append(this.button);
  }

  show(n: number): void {
    this.count.textContent = String(n);
    this.button.classList.toggle('empty', n === 0);
    this.button.setAttribute('aria-label', `${t('undo.button')} (${n})`);
  }
}
