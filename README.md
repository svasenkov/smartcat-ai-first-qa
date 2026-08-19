# smartcat-ai-first-qa

Playwright + TypeScript checks against **Smartcat public surfaces**: marketing site, sign-in validation, help center, and anonymous API authorization.

I built this as a companion to my application for [AI-first QA Engineer at Smartcat](https://www.linkedin.com/jobs/view/4445767230/). I am the author of [QA.GURU’s AI-First QA Engineer](https://qa.guru/ai-first) program — this repo is the same idea applied to a real product: risk table first, then a small maintainable suite, Allure on top.

## What it covers

| Area | What we assert |
|---|---|
| Home | Product heading + Sign in / Start free trial / Book a demo |
| Pricing | Adapt / Accelerate / Anticipate (AI Coworkers) |
| Careers | Open roles section loads |
| Sign-in | Invalid email is rejected (no real account) |
| Help | Search is available |
| API | Docs/help are up; `GET /api/integration/v1/project/list` is 401/403 without a key |

Design notes: [docs/test-design.md](docs/test-design.md).

## Stack

- Playwright (Chromium) + TypeScript
- Page objects + fixtures
- Allure Report (`allure-playwright`)
- GitHub Actions

## Run locally

```bash
cp .env.example .env   # defaults point at production public URLs
npm install
npx playwright install chromium
npm test
npm run allure         # optional HTML report
```

## CI

Push to `main` runs the same suite. Allure results are uploaded as an artifact.

## Not in this repo

No passwords, API keys, or authenticated project CRUD. Smartcat’s integration API uses account-level keys from **Settings → API**; those belong in a private sandbox, not a public GitHub repo.
