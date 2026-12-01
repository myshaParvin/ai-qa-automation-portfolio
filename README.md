# QA Automation Portfolio

A learning project demonstrating browser automation with Playwright and a growing AI-assisted QA workflow.

## Current project

Automated tests use the public Playwright TodoMVC demo: https://demo.playwright.dev/todomvc

Current coverage:

- Add a todo and verify it appears
- Complete a todo and verify the remaining count
- Verify blank or whitespace-only input does not create a todo

## Tools

- Playwright Test
- TypeScript
- Node.js and npm

## Run the tests

Install dependencies:

```bash
npm install
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run only the TodoMVC tests in Chromium:

```bash
npx playwright test tests/todo.spec.ts --project=chromium
```

## Project structure

- `tests/` — browser tests
- `playwright.config.ts` — Playwright configuration
- `.github/workflows/` — continuous integration workflow

## Note

This project uses a public demo application and fictional test data. It contains no employer or customer information.
