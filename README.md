# nx-qa-assessment

Boilerplate for the NX QA Assessment.

## Installation

### Requirements:

- Node.js version above 24 (preferrably `nvm`)
- `npm` to manage dependencies

### Dependencies:

Install dependencies with `npm`:

```bash
npm install
```

Then install Playwright browsers if needed:

```bash
npx playwright install
```

## Contents

### Type-check & Lint

TypeScript, Prettier and ESLint are already configured and can be executed with `npm run lint`

### dotenv

Copy `.env.example` to `.env` and configure environment variables there. The values will be automatically read when running Playwright.

### Example test

Run the boilerplate test in `./tests/example.test.ts` with the command `npx playwright test`
