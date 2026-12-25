import { describe, expect, it } from 'vitest';
import { createEffectsChannel, type ContextLike, type EffectsTargets } from './effects';

class FakeContext implements ContextLike {
  state = 'suspended';
  destination = { name: 'destination' };
  gains: { connected: unknown }[] = [];
  resumes = 0;
  suspends = 0;
  resume(): Promise<void> {
    this.resumes++;
    this.state = 'running';
    return Promise.resolve();
  }
  suspend(): Promise<void> {
    this.suspends++;
    this.state = 'suspended';
    return Promise.resolve();
  }
  createGain() {
    const gain = {
      connected: undefined as unknown,
      connect(node: unknown) {
        gain.connected = node;
        return node;
      },
    };
    this.gains.push(gain);
    return gain;
  }
}

function setup() {
  const page = new EventTarget();
  const doc = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  const made: FakeContext[] = [];
  const channel = createEffectsChannel(() => {
    const c = new FakeContext();
    made.push(c);
    return c;
  }, { page, doc } as EffectsTargets);
  const hide = (hidden: boolean): void => {
    doc.visibilityState = hidden ? 'hidden' : 'visible';
    doc.dispatchEvent(new Event('visibilitychange'));
  };
  return { page, channel, made, hide };
}

describe('createEffectsChannel', () => {
  it('makes one context with one gain node wired to the destination', () => {
    const { channel, made } = setup();
    expect(channel.context()).toBe(channel.context());
    expect(made).toHaveLength(1);
    expect(made[0].gains).toHaveLength(1);
    expect(made[0].gains[0].connected).toBe(made[0].destination);
    expect(channel.output()).toBe(made[0].gains[0]);
  });

  it('is null without a context', () => {
    const channel = createEffectsChannel(() => null, {
      page: new EventTarget(),
      doc: Object.assign(new EventTarget(), { visibilityState: 'visible' }),
    });
    expect(channel.context()).toBeNull();
    expect(channel.output()).toBeNull();
  });

  it('unlocks on the first pointerup only', () => {
    const { page, channel, made } = setup();
    page.dispatchEvent(new Event('pointerdown'));
    expect(made).toHaveLength(0); // a touch-down does not count
    page.dispatchEvent(new Event('pointerup'));
    expect(made).toHaveLength(1);
    expect(made[0].resumes).toBe(1);
    expect(made[0].state).toBe('running');
    page.dispatchEvent(new Event('pointerup'));
    expect(made[0].resumes).toBe(1);
    expect(channel.context()).toBe(made[0]);
  });

  it('suspends when hidden and resumes when shown, if it was running', () => {
    const { page, hide, made } = setup();
    page.dispatchEvent(new Event('pointerup'));
    hide(true);
    expect(made[0].suspends).toBe(1);
    expect(made[0].state).toBe('suspended');
    hide(false);
    expect(made[0].resumes).toBe(2);
    expect(made[0].state).toBe('running');
  });

  it('does not resume what was not running before the page was hidden', () => {
    const { channel, hide, made } = setup();
    channel.context(); // made, but never unlocked
    hide(true);
    hide(false);
    expect(made[0].suspends).toBe(0);
    expect(made[0].resumes).toBe(0);
  });

  it('does nothing on hide or show before any context exists', () => {
    const { hide, made } = setup();
    hide(true);
    hide(false);
    expect(made).toHaveLength(0);
  });

  it('does not unlock while hidden, and dispose removes the listeners', () => {
    const { page, hide, made, channel } = setup();
    hide(true);
    page.dispatchEvent(new Event('pointerup'));
    expect(made).toHaveLength(0);
    channel.dispose();
    hide(false);
    page.dispatchEvent(new Event('pointerup'));
    expect(made).toHaveLength(0);
  });
});
