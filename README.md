# Engineering Lab — Ahmed Al-Battat

A compact, runnable engineering portfolio with three dependency-free JavaScript modules, developed with AI assistance for professional demonstration. It illustrates engineering concepts relevant to enterprise software; it does not contain employer code, customer records or production metrics.

## Modules

| Module | What it demonstrates |
|---|---|
| [FinTech amortization](src/amortization.mjs) | Input validation, integer-cent accounting, amortization schedules, zero-interest handling and rounding |
| [Service resilience](src/resilience.mjs) | Bounded retries, exponential backoff, retry-after handling, explicit idempotency policy and structured events |
| [LRU cache](src/cache.mjs) | Map-based least-recently-used eviction, TTL expiry and an injectable clock for deterministic tests |

## Run locally

Requires Node.js 20 or newer. No packages, credentials or paid services required.

```sh
node test.mjs
node demo.mjs
```

The test suite covers 12 cases. The same test logic passed in a JavaScript execution environment during preparation; Node-specific execution and CI are not yet independently verified.

## Design decisions and limitations

- Financial calculations use integer cents for accounting and floating-point interest calculations rounded monthly. Illustrative model only; excludes fees, taxes, regulatory affordability checks and lender-specific rules.
- Retry operations are injected, not real HTTP calls. Only specified transient HTTP statuses are retried. Unsafe methods are not retried unless the caller explicitly establishes idempotency. Transport exceptions propagate; request timeouts, jitter, cancellation, circuit breakers and distributed retry budgets are outside this module's scope.
- The cache is process-local, not distributed. Expired entries are removed on lookup or insertion; insertion scans existing entries, so worst-case insertion is O(n). It is not a production cache or benchmark.
- All examples use synthetic data. No production reliability or performance claims.

## Professional profile

Ahmed Al-Battat — Software Developer and System Owner in Sweden. Computer Engineering studies at KTH, Java development at Scania, and enterprise software development and system ownership at Skandia.

- [Engineering portfolio](https://sajtia-portfolio.vercel.app)
- [LinkedIn](https://www.linkedin.com/in/ahmed-albattat/)

New demonstration code was prepared with AI assistance in December 2026. It is not evidence of earlier independent authorship, historical employment deliverables or professional certification. Review, run and understand the examples before presenting them.
