import { describe, expect, it } from 'vitest';
import { fingerprint } from '../sim/hash';
import { KIND, createState } from '../sim/state';
import { migrate, type Migration } from './migrations';
import { CURRENT_FORMAT_VERSION, decodeState, encodeState } from './saveFormat';
import { SLOT, createMemoryStore, load, save } from './store';
import { validateRecord } from './validate';
import fixture from './fixtures/v1-small.json';

/** The fingerprint of the fixture's city. If this changes, an old save no longer loads the same. */
const FIXTURE_FINGERPRINT = 3030796995;

function city(seed = 1591, size = 8) {
  const s = createState(seed, size);
  s.kind[9] = KIND.road;
  s.kind[10] = KIND.homes;
  s.treasury -= 1234;
  return s;
}

describe('saveFormat', () => {
  it('a round trip keeps the fingerprint, through JSON too', () => {
    const s = city(1591, 64);
    const record = JSON.parse(JSON.stringify(encodeState(s)));
    expect(validateRecord(record).ok).toBe(true);
    expect(fingerprint(decodeState(record))).toBe(fingerprint(s));
  });
});

describe('the v1 fixture', () => {
  const raw = fixture;

  it('still validates and decodes to the same city', () => {
    const result = validateRecord(raw);
    expect(result).toMatchObject({ ok: true });
    expect(fingerprint(decodeState(raw))).toBe(FIXTURE_FINGERPRINT);
  });

  it('still loads through the store', async () => {
    const store = createMemoryStore();
    await store.put(SLOT.main, raw);
    const result = await load(store);
    expect(result).toMatchObject({ status: 'loaded', source: 'main', migrated: false });
    if (result.status === 'loaded') expect(fingerprint(result.state)).toBe(FIXTURE_FINGERPRINT);
  });
});

describe('validateRecord', () => {
  it('names each problem', () => {
    const record = encodeState(city());
    const bad = { ...record, state: { ...record.state, treasury: 1.5, clock: { ...record.state.clock, month: 13 } } };
    const result = validateRecord(bad);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.join('\n')).toMatch(/treasury/);
      expect(result.errors.join('\n')).toMatch(/month/);
    }
  });

  it('rejects a layer of the wrong size and junk', () => {
    const record = encodeState(city());
    const short = { ...record, state: { ...record.state, layers: { ...record.state.layers, kind: 'AAAA' } } };
    expect(validateRecord(short)).toMatchObject({ ok: false });
    expect(validateRecord(null)).toMatchObject({ ok: false });
    expect(validateRecord('nope')).toMatchObject({ ok: false });
  });
});

describe('migrate', () => {
  const up: Migration = (r) => ({ ...r, formatVersion: r.formatVersion + 1, touched: true });
  it('runs the steps in order and checks the version moves by one', () => {
    const out = migrate({ formatVersion: 1 }, { 1: up, 2: up }, 3);
    expect(out.formatVersion).toBe(3);
    expect(() => migrate({ formatVersion: 1 }, {}, 2)).toThrow(/no migration/);
    expect(() => migrate({ formatVersion: 1 }, { 1: (r) => r }, 2)).toThrow(/produced/);
  });
});

describe('store', () => {
  it('saves, then loads from main', async () => {
    const store = createMemoryStore();
    const s = city();
    await save(store, s);
    const result = await load(store);
    expect(result.status).toBe('loaded');
    if (result.status === 'loaded') {
      expect(result.source).toBe('main');
      expect(fingerprint(result.state)).toBe(fingerprint(s));
    }
  });

  it('an empty store loads as empty', async () => {
    expect(await load(createMemoryStore())).toEqual({ status: 'empty', quarantined: 0 });
  });

  it('the second save rolls the first into the backup', async () => {
    const store = createMemoryStore();
    const first = city(1, 8);
    const second = city(2, 8);
    await save(store, first);
    await save(store, second);
    expect(fingerprint(decodeState((await store.get(SLOT.backup)) as never))).toBe(fingerprint(first));
    expect(fingerprint(decodeState((await store.get(SLOT.main)) as never))).toBe(fingerprint(second));
  });

  it('quarantines a corrupted save and uses the backup', async () => {
    const store = createMemoryStore();
    const first = city(1, 8);
    await save(store, first);
    await save(store, city(2, 8));
    const broken = (await store.get(SLOT.main)) as { state: { layers: { kind: string } } };
    broken.state.layers.kind = 'not base64!!';
    await store.put(SLOT.main, broken);

    const result = await load(store);
    expect(result.status).toBe('loaded');
    if (result.status === 'loaded') {
      expect(result.source).toBe('backup');
      expect(result.quarantined).toBe(1);
      expect(fingerprint(result.state)).toBe(fingerprint(first));
    }
    const kept = await store.listQuarantine();
    expect(kept).toHaveLength(1);
    expect(kept[0]).toMatchObject({ slot: SLOT.main, data: broken });
    expect(kept[0]!.errors.length).toBeGreaterThan(0);
    expect(await store.get(SLOT.main)).toBeNull();
  });

  it('does not let a broken main replace the good backup on the next save', async () => {
    const store = createMemoryStore();
    const first = city(1, 8);
    await save(store, first);
    await save(store, city(2, 8));
    await store.put(SLOT.main, { formatVersion: 1 });
    await save(store, city(3, 8));
    expect(fingerprint(decodeState((await store.get(SLOT.backup)) as never))).toBe(fingerprint(first));
  });

  it('with everything broken, quarantines both and reports empty', async () => {
    const store = createMemoryStore();
    await store.put(SLOT.main, 'junk');
    await store.put(SLOT.backup, { formatVersion: 'x' });
    expect(await load(store)).toEqual({ status: 'empty', quarantined: 2 });
    expect(await store.listQuarantine()).toHaveLength(2);
  });

  it('refuses a save from a newer game and leaves it alone', async () => {
    const store = createMemoryStore();
    const newer = { ...encodeState(city()), formatVersion: CURRENT_FORMAT_VERSION + 1 };
    await store.put(SLOT.main, newer);
    expect(await load(store)).toEqual({ status: 'tooNew', formatVersion: CURRENT_FORMAT_VERSION + 1, quarantined: 0 });
    expect(await store.get(SLOT.main)).toEqual(newer);
    expect(await store.listQuarantine()).toHaveLength(0);
  });

  it('a newer main save waits while the premigration copy loads', async () => {
    const store = createMemoryStore();
    const s = city();
    await store.put(SLOT.main, { ...encodeState(s), formatVersion: CURRENT_FORMAT_VERSION + 1 });
    await store.put(SLOT.premigration, encodeState(s));
    const result = await load(store);
    expect(result).toMatchObject({ status: 'loaded', source: SLOT.premigration });
    expect((await store.get(SLOT.main)) as { formatVersion: number }).toMatchObject({ formatVersion: CURRENT_FORMAT_VERSION + 1 });
  });
});
