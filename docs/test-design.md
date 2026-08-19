# Test design — Smartcat public surfaces

Small suite on purpose. Target is the [AI-first QA Engineer](https://www.linkedin.com/jobs/view/4445767230/) hiring bar: Playwright + TypeScript, API checks, Allure, risk-based coverage — not a crawl of every marketing link.

## Out of scope

- Authenticated product flows (need a company account + API key; not committed).
- Load / k6 (listed as a plus on the JD, not faked here).
- Brute-force or credential stuffing on `/sign-in`.
- Third-party cookie / analytics console noise.

## Risks → tests

| Risk | Why it matters | Test | Layer |
|---|---|---|---|
| Home CTAs broken (AB tests on Sign in / Trial / Demo) | Acquisition path | `Marketing home` | UI |
| Pricing plans missing or renamed | Sales + JD product language (AI Coworkers) | `Pricing` | UI |
| Careers board empty for candidates | Hiring funnel | `Careers` | UI |
| Sign-in accepts garbage email | Auth quality, no account required | `Sign-in` validation | UI |
| Help center down | Self-serve support | `Help center` + API `help` | UI + HTTP |
| Anonymous API leaks workspace data | Security | `GET /api/integration/v1/project/list` → 401/403 | API |

## How this was designed

1. Map public entry points (marketing, app sign-in, help, developers, EU API host).
2. Pick one assertion per risk — locators by role/text, not CSS from the CMS.
3. Keep the suite polite: few workers, no writes, no secrets in git.

Authenticated UI + REST-assured-style checks against `Settings → API` belong in a private follow-up once Smartcat issues a sandbox.
