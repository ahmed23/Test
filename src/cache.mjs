// Process-local educational LRU cache with fixed TTL.
export class LruCache {
  #entries = new Map();
  #capacity;
  #ttl;
  #clock;
  constructor({ capacity, ttlMs = 60000, clock = Date.now }) {
    if (!Number.isInteger(capacity) || capacity < 1 || capacity > 100000) throw new RangeError("invalid capacity");
    if (!Number.isSafeInteger(ttlMs) || ttlMs < 1) throw new RangeError("invalid TTL");
    if (typeof clock !== "function") throw new TypeError("clock must be a function");
    this.#capacity = capacity; this.#ttl = ttlMs; this.#clock = clock;
  }
  get(key) {
    const entry = this.#entries.get(key);
    if (!entry) return { hit: false };
    if (entry.expiresAt <= this.#clock()) { this.#entries.delete(key); return { hit: false }; }
    this.#entries.delete(key); this.#entries.set(key, entry);
    return { hit: true, value: entry.value };
  }
  set(key, value) {
    const now = this.#clock();
    for (const [k, entry] of this.#entries) if (entry.expiresAt <= now) this.#entries.delete(k);
    this.#entries.delete(key);
    this.#entries.set(key, { value, expiresAt: now + this.#ttl });
    while (this.#entries.size > this.#capacity) this.#entries.delete(this.#entries.keys().next().value);
  }
  delete(key) { return this.#entries.delete(key); }
  clear() { this.#entries.clear(); }
}
