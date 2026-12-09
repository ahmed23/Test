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

## v2.0 — UAE Digital Resilience Lab

Independent prototype for SMEs in car rental/invoicing, financial payments and digital commerce. Open `uae.html`. Median/MAD baselines fitted to 48 synthetic normal events per sector, adjustable threshold, deterministic duplicate and failure rules, explainable review queue, AED gross flagged value, CSV export and printable report. No real money, fraud verdicts, government affiliation or compliance certification. Arabic and English UI. 48 deliberately generated evaluation events, 12 true positives and 36 true negatives at default threshold (not a production benchmark). 13 authoring-time checks passed. Run `node --test engine.test.mjs uae-engine.test.mjs`. UAE strategy context: https://ai.gov.ae/strategy/ and https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/strategies-plans-and-visions/finance-and-economy/digital-economy-strategy . AI-assisted project; applicant's own contribution must be documented separately.

## v3.0 — Bilingual service portal

New service landing page, separate incident and business tools, clear navigation, in-page service steps, Arabic RTL with stored language choice, text resizing, keyboard focus, skip links, report print and flagged-event filtering. Inspired by public UAE Design System guidance (https://designsystem.gov.ae/guidelines); custom independent design, not an official government service, not a certified WCAG audit. Existing model engines and test suites retained. No paid services or customer records required.

## v4.0 — Clearer service experience

Premium independent teal/gold visual identity, model-backed interactive sample preview with sector deep link, task-first service cards, concise service headings, progressive disclosure of model details and advanced settings, default flagged-item review, bilingual layout and accessible navigation. The underlying models and test fixtures are unchanged. Static UI checks do not replace browser, assistive-technology or usability testing.
