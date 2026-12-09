# JARVIS AI — Enterprise Reliability Lab

AI-assisted engineering portfolio prototype for Ahmed Al-Battat. An explainable, browser-local multinomial Naive Bayes classifier trained from 54 synthetic log phrases across six classes. No external LLM, paid API, credentials, or live-system access. Human-reviewed playbooks only.

## Run
Serve this directory over HTTP (e.g. `python3 -m http.server 8080`) and open localhost:8080. Open the scenario dropdown, analyze or paste synthetic English logs. Arabic/English UI, class scores, discriminating terms, latency p95, severity heuristic, copy and JSON export (raw logs excluded).

## Architecture
Input → bounded parsing → best-effort redaction → known-token vocabulary → Laplace-smoothed multinomial Naive Bayes → abstention → explanation → fixed human-reviewed playbooks. Separate severity heuristic. Source modules: engine.mjs, app.mjs, style.css, index.html.

## Tests
`node --test engine.test.mjs` (Node 20+). 12/12 held-out synthetic examples classified correctly in the authoring-time checks; NOT a real-world benchmark, confidence calibration, or accuracy guarantee. Nine authoring-time checks passed. The holdout shares the synthetic vocabulary with training, so it is limited. Real-system deployment requires domain datasets, calibration, privacy review, security assessment, and human oversight.

## Safety and privacy
Input remains in browser memory; no upload, persistent storage, external AI calls or remediation commands. Best-effort regex redaction is not a guarantee of anonymity; never paste real customer logs or secrets. Model accepts English log text. Arabic interface translates action templates, not arbitrary logs. This prototype was generated with AI assistance; individual applicant contributions require review and demonstration by the applicant. No employer code, data or endorsement used.
