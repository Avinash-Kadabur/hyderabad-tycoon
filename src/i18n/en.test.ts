/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { en, t, type TKey } from './en';

// Every source file as text (Vite reads them at test time, so no Node types are needed).
const sources = import.meta.glob<string>(['/src/**/*.ts', '!/src/**/*.test.ts', '!/src/i18n/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('string table', () => {
  it('has every key that the code uses', () => {
    // Keys are used as t('key') or as a field named labelKey / key-ending-in-Key.
    const pattern = /(?:\bt\(\s*|\b\w*Key:\s*)(['"])([^'"]+)\1/g;
    const missing: string[] = [];
    let used = 0;
    for (const [file, text] of Object.entries(sources)) {
      for (const match of text.matchAll(pattern)) {
        used++;
        if (!(match[2] in en)) missing.push(`${file}: ${match[2]}`);
      }
    }
    expect(used).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });

  it('fills placeholders', () => {
    expect(t('tool.tooltip', { label: 'Road', key: '2' })).toBe('Road (2)');
    expect(t('sound.on')).toBe('Turn sound on');
  });

  it('keeps unknown placeholders visible', () => {
    expect(t('tool.tooltip', { label: 'Road' })).toBe('Road ({key})');
  });

  it('has no empty strings', () => {
    for (const key of Object.keys(en) as TKey[]) expect(en[key].length).toBeGreaterThan(0);
  });
});
