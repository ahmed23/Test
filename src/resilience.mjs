// Retry policy for an injected operation; not an HTTP client.
export async function requestWithRetry(operation, { method = "GET", idempotent = false, maxAttempts = 3, baseDelayMs = 100, maxDelayMs = 2000, sleep, onEvent = () => {} } = {}) {
  if (typeof operation !== "function" || typeof sleep !== "function" || typeof onEvent !== "function") throw new TypeError("operation, sleep and onEvent must be functions");
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 6) throw new RangeError("invalid attempts");
  if (!Number.isSafeInteger(baseDelayMs) || baseDelayMs < 0 || !Number.isSafeInteger(maxDelayMs) || maxDelayMs < baseDelayMs) throw new RangeError("invalid delays");
  const safe = ["GET", "HEAD", "OPTIONS"].includes(String(method).toUpperCase()) || idempotent === true;
  const retryable = new Set([408, 429, 502, 503, 504]);
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    onEvent({ type: "attempt", attempt });
    const response = await operation(attempt);
    if (!response || !Number.isInteger(response.status) || response.status < 100 || response.status > 599) throw new TypeError("operation must return an HTTP status");
    if (!safe || !retryable.has(response.status) || attempt === maxAttempts) return response;
    const hint = response.retryAfterMs;
    const delayMs = Number.isSafeInteger(hint) && hint >= 0 ? hint : Math.min(maxDelayMs, baseDelayMs * 2 ** (attempt - 1));
    if (delayMs > maxDelayMs) return response;
    onEvent({ type: "retry", attempt, status: response.status, delayMs });
    await sleep(delayMs);
  }
}
