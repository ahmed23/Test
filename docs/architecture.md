# Architecture

Each module has no external dependencies and isolates policy from side effects.

```mermaid
flowchart LR
  Demo --> Amortization
  Demo --> Cache
  Demo --> RetryPolicy
  RetryPolicy --> InjectedOperation
  RetryPolicy --> EventSink
  Tests --> Amortization
  Tests --> Cache
  Tests --> RetryPolicy
```

## Verification

The tests assert accounting conservation, cache eviction and expiration, retry recovery and retry limits. Injecting clocks and sleep functions makes behavior deterministic without real network requests or delays.

## Security and privacy

No secrets or personal data are needed. Do not retry non-idempotent operations unless the underlying operation has a verified idempotency mechanism. Do not cache sensitive records without appropriate controls. This repository is educational, not a production or regulated lending implementation.
