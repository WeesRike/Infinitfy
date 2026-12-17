/**
 * Rate limit por janela deslizante (sliding log) em memória.
 * Suficiente para uma instância Node. Com várias réplicas, implemente a mesma
 * interface sobre Redis/Upstash.
 */
export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfterSec: number;
}

export class SlidingWindowLimiter {
  private hits = new Map<string, number[]>();
  private lastSweep = Date.now();

  constructor(
    private readonly max: number,
    private readonly windowMs: number,
    private readonly now: () => number = Date.now,
  ) {}

  check(key: string): RateLimitResult {
    const t = this.now();
    this.sweep(t);
    const from = t - this.windowMs;
    const list = (this.hits.get(key) ?? []).filter((x) => x > from);
    if (list.length >= this.max) {
      this.hits.set(key, list);
      const retryAfterSec = Math.max(1, Math.ceil((list[0]! + this.windowMs - t) / 1000));
      return { ok: false, remaining: 0, retryAfterSec };
    }
    list.push(t);
    this.hits.set(key, list);
    return { ok: true, remaining: this.max - list.length, retryAfterSec: 0 };
  }

  /** Limpeza periódica para não vazar memória com IPs que nunca voltam. */
  private sweep(t: number) {
    if (t - this.lastSweep < this.windowMs) return;
    this.lastSweep = t;
    const from = t - this.windowMs;
    for (const [k, v] of this.hits) {
      const kept = v.filter((x) => x > from);
      if (kept.length) this.hits.set(k, kept);
      else this.hits.delete(k);
    }
  }
}
