# nx-qa-assessment

Boilerplate for the NX QA Assessment.

## Quick Start

Use Node.js 26 (preferably via `nvm`) and npm. From the repository root, run:

```bash
npm install
npm test
```

`npm install` automatically installs Chromium. `npm test` runs the [example test](./tests/example.test.ts).

## Environment variables (optional)

Playwright runs headless by default (`HEADLESS=true`). To see the browser during tests, copy `.env.example` to `.env` and set `HEADLESS=false`.

## Type-check & Lint

Run `npm run lint` to check TypeScript types, ESLint rules and Prettier formatting.
