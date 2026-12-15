# nx-qa-assessment

Boilerplate for the NX QA Assessment.

## Quick Start

Use Node.js 26 and npm. If you have `nvm` installed, run these commands from the repository root to install and activate the Node.js version specified in [`.nvmrc`](./.nvmrc):

```bash
nvm install
nvm use
```

With Node.js 26 active, run the following from the repository root:

```bash
npm install
npm test
```

`npm install` automatically installs Chromium. `npm test` runs the [example test](./tests/example.test.ts).

## Environment variables (optional)

Playwright runs headless by default (`HEADLESS=true`). To see the browser during tests, copy `.env.example` to `.env` and set `HEADLESS=false`.

## Type-check & Lint

Run `npm run lint` to check TypeScript types, ESLint rules and Prettier formatting.
