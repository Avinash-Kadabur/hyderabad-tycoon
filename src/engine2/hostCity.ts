// Gives the city scene the same City-shaped view it always had, backed by SimHost (the step 2 engine).
import { t, type TKey } from '../i18n/en';
import type { SimHost } from '../host/simHost';
import { COSTS, DIR, type Attempt, type BuildTool, type TileKind } from '../sim/city';
import { formatRupees } from '../sim/format';
import { KIND } from '../sim/state';
import type { CityView, ViewKind } from './cityView';

const NAME_BY_KIND: Record<number, ViewKind> = {
  [KIND.grass]: 'grass',
  [KIND.trees]: 'trees',
  [KIND.water]: 'water',
  [KIND.rock]: 'rock',
  [KIND.road]: 'road',
  [KIND.homes]: 'homes',
  [KIND.shops]: 'shops',
  [KIND.offices]: 'offices',
  [KIND.highway]: 'highway',
  [KIND.substation]: 'substation',
  [KIND.rail]: 'rail',
};

/** The words for a refusal (the sim reports a message key, never text). */
function refusalText(key: string): string {
  return key === 'toast.rocks' ? t('toast.rocks', { price: formatRupees(COSTS.clearRocks) }) : t(key as TKey);
}

export class HostCity implements CityView {
  constructor(readonly host: SimHost) {}

  get size(): number {
    return this.host.state.size;
  }

  get money(): number {
    return this.host.state.treasury;
  }

  /** Your own money, the Tijori. */
  get tijori(): number {
    return this.host.state.tijori;
  }

  inBounds(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < this.size && y < this.size;
  }

  get(x: number, y: number): ViewKind | undefined {
    return this.inBounds(x, y) ? NAME_BY_KIND[this.host.state.kind[y * this.size + x]!] : undefined;
  }

  neighbourMask(x: number, y: number, test: (kind: ViewKind) => boolean): number {
    let mask = 0;
    const check = (nx: number, ny: number, bit: number) => {
      const kind = this.get(nx, ny);
      if (kind !== undefined && test(kind)) mask |= bit;
    };
    check(x, y - 1, DIR.N);
    check(x + 1, y, DIR.E);
    check(x, y + 1, DIR.S);
    check(x - 1, y, DIR.W);
    return mask;
  }

  check(tool: BuildTool, x: number, y: number): Attempt {
    return toAttempt(tool, this.host.preview(tool, x, y));
  }

  apply(tool: BuildTool, x: number, y: number): Attempt {
    return toAttempt(tool, this.host.confirm(tool, x, y));
  }

  onChange(listener: (x: number, y: number) => void): () => void {
    return this.host.subscribe((event) => {
      if (event.t === 'tileChanged') listener(event.i % this.size, Math.floor(event.i / this.size));
    });
  }
}

function toAttempt(tool: BuildTool, preview: ReturnType<SimHost['preview']>): Attempt {
  if (preview.ok) return { ok: true, cost: preview.cost, result: (tool === 'bulldoze' ? 'grass' : tool) as TileKind };
  return { ok: false, reason: preview.reason === null ? null : refusalText(preview.reason) };
}
