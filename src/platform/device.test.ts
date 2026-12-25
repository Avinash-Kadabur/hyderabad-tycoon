import { describe, expect, it } from 'vitest';
import { hasWebGL } from './device';

describe('hasWebGL', () => {
  it('is true when the canvas gives a WebGL context', () => {
    expect(hasWebGL(() => ({ getContext: () => ({}) }))).toBe(true);
  });

  it('falls back to webgl when webgl2 is missing', () => {
    expect(hasWebGL(() => ({ getContext: (id: string) => (id === 'webgl' ? {} : null) }))).toBe(true);
  });

  it('is false when the canvas gives no context', () => {
    expect(hasWebGL(() => ({ getContext: () => null }))).toBe(false);
  });

  it('is false when making the canvas or the context throws', () => {
    expect(
      hasWebGL(() => {
        throw new Error('no canvas');
      }),
    ).toBe(false);
    expect(
      hasWebGL(() => ({
        getContext: () => {
          throw new Error('blocked');
        },
      })),
    ).toBe(false);
  });
});
