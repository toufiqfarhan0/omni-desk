# Contributing to OmniDesk

Thank you for contributing to **OmniDesk** and the **`omnidesk-voice`** SDK!

## Repository Structure

- `src/` — Unified Next.js 16 (React 19, App Router) application, owner dashboard, and AssemblyAI webhook tool routes (`/api/*`, `/tools/*`).
- `packages/widget/` — Standalone embeddable React widget, Vanilla JS bundle, and headless `AssemblyAIVoiceClient` published to npm as [`omnidesk-voice`](https://www.npmjs.com/package/omnidesk-voice).
- `scripts/` — Database sync utilities (`sync-supabase-to-sqlite.mjs`).

## Local Development Setup

### Prerequisites
- **Node.js** 20+ (CI runs Node 22)
- **pnpm** 10+

### 1. Run the Next.js App
```bash
pnpm install --frozen-lockfile
cp .env.example .env
# Optional: leave SUPABASE_URL blank to use zero-setup SQLite (data/omnidesk.db)
pnpm dev
```

### 2. Work on the `omnidesk-voice` Widget SDK
```bash
cd packages/widget
pnpm install --frozen-lockfile
pnpm run dev
```

## Verification Before Opening a PR

Please make sure these checks pass locally for both the root app and the widget package:

```bash
# Root Next.js app
pnpm exec tsc --noEmit
pnpm build

# Widget SDK (packages/widget)
pnpm --dir packages/widget run typecheck
pnpm --dir packages/widget run build
pnpm --dir packages/widget test
```

*(You can also run `pnpm lint` to inspect ESLint feedback on changed files.)*

## Pull Request Guidelines

- Keep PRs focused on a single bug fix, feature, or documentation improvement.
- Update `README.md` or `packages/widget/README.md` when changing public props, API routes, or environment variables.
- Never commit `.env` files, API keys, or local database mutations in `data/`.
- Follow the [MIT License](LICENSE) and [Security Policy](SECURITY.md).
