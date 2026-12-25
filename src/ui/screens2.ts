// The extra screens the step 2 engine adds: your money pill, the date and speed row, the ✓ / ✗ confirm bar
// and the undo button. They are built here, so with the flag off the page is exactly step 1's.
import type { Speed } from '../host/clock';
import { t, type TKey } from '../i18n/en';
import type { Engine2 } from '../engine2/engine2';
import type { PlanSummary } from '../engine2/ghostPlan';
import { formatRupees } from '../sim/format';
import { ConfirmBar, UndoButton } from './confirmBar';
import { div, roundButton } from './el';
import { bindEngineKeys } from './keys';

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
  private readonly bar: ConfirmBar;
  private readonly undoButton: UndoButton;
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
    this.pause = roundButton('⏸', t('speed.pause'), () => this.togglePause());
    // One button cycles ×1, ×2, ×3 (chapter 5); the keys 0 to 3 still pick a speed directly.
    this.speedButton = roundButton('×1', t('speed.set', { n: 1 }), () => this.cycleSpeed());
    this.speedButton.classList.add('speed');
    row.append(this.date, this.pause, this.speedButton);
    document.body.append(row);

    this.bar = new ConfirmBar(
      () => this.actions,
      () => this.engine.plan.strokeCount,
    );
    this.undoButton = new UndoButton(() => this.actions?.undo());

    bindEngineKeys({
      undo: () => this.actions?.undo(),
      confirm: () => this.actions?.confirm(),
      cancel: () => this.actions?.cancel(),
      setSpeed: (speed) => this.setSpeed(speed),
      togglePause: () => this.togglePause(),
      barShown: () => this.bar.isShown(),
      canConfirm: () => this.bar.canConfirm(),
    });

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
    this.undoButton.show(this.engine.undoCount());
  }

  /** Shows the plan's price in the confirm bar, or hides the bar when there is no plan. */
  showPlan(summary: PlanSummary | null): void {
    this.bar.showPlan(summary);
  }

  /** A little wobble to say "deal with this first". */
  pulseBar(): void {
    this.bar.pulse();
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
}
