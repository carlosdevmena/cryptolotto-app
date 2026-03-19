# AGENTS.md

## Cursor Cloud specific instructions

This is a **CryptLotto** front-end demo — a single Next.js 15 application with no backend, database, or external services.

### Running the app

- `pnpm dev` starts the dev server on `http://localhost:3000`
- `pnpm build` builds for production (ESLint and TypeScript errors are ignored via `next.config.mjs`)
- `pnpm lint` runs ESLint (requires `eslint`, `eslint-config-next` dev dependencies and `.eslintrc.json` — see below)

### Lint setup caveat

The v0-generated project did not ship with ESLint installed or configured. The `.eslintrc.json` and `eslint`/`eslint-config-next` dev dependencies were added during environment setup. The existing codebase has a few pre-existing lint warnings/errors (e.g. `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-unused-vars`). These are intentionally ignored during builds via `eslint.ignoreDuringBuilds: true` in `next.config.mjs`.

### Other notes

- All data is hardcoded; interactive actions trigger `alert()` dialogs.
- No environment variables, secrets, or `.env` files are needed.
- The `sharp` package build script is ignored by pnpm's build policy — this is fine since `images.unoptimized: true` is set in `next.config.mjs`.
