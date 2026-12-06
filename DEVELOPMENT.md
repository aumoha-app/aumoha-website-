# Development guide

## Phase and authorization

6 December 2026: the user authorized the foundational codebase against architecture v2.
This supersedes historical documentation-only status for foundation work alone.
Do not implement the actual homepage until approved visual designs arrive.
No production access, migration, DNS change, deployment, live integration, or legacy application modification is authorized.

## Toolchain

Exact dependencies and the pnpm lockfile define reproducible installs. Node is pinned through devEngines.runtime and .node-version; pnpm downloads the project runtime. Use pnpm, not npm, for this workspace. No global Node change is required.
Next.js 16.5, React 19.3, TypeScript 5.9 and Tailwind 4.3 are the foundation.
TypeScript 5.9 matches the Next ESLint configuration's declared compatibility range.

Run pnpm install --frozen-lockfile, then pnpm dev. Use pnpm --filter @aumoha/onboarding dev (or workspace / operations) for individual apps.
pnpm dev:all starts all four. Stop foreground servers with Ctrl+C.
pnpm --filter @aumoha/website build and pnpm --filter @aumoha/website start verify an individual production build locally. Nothing is published.

## Conventions

App Router routes belong in apps/<name>/src/app. Keep server components as the default. Add client boundaries only where state, events or browser APIs require them.
Shared primitives belong in packages/ui/src, with named exports, explicit props, semantic HTML and direct imports such as @aumoha/ui/button. Business components stay in their owning application.
Use semantic Tailwind classes backed by packages/design-tokens/styles.css. Palette and typography are provisional, not approval of final visual design.
Preserve visible keyboard focus, associated labels/errors, native disabled semantics, browser zoom and 44px minimum control targets.
Do not create fake authentication or simulated production functionality.
All application layouts share the font and tokens. Plus Jakarta Sans is locally bundled through Fontsource, with system fallbacks; no Google Fonts request is needed.
Public asset directories are empty. Add only reviewed, licensed web-ready files; keep original/reference material outside public.

## Environment and privacy

No environment variables are required. Each app has an .env.example explaining the boundary. If a later approved feature needs variables, copy to .env.local and document each variable; never put a secret in NEXT_PUBLIC_*.
Do not use production credentials during development. No local database is needed in this phase.
Next builds use explicit app entrypoints and public directories. Never add recursive copy steps or import root Markdown, References, .private or tmp.
.gitignore is not access control. Keep the repository private. Do not publish the monorepo root or .next/server output as static files. Scan artifacts before any later approved release.
No remote or deployment is configured. No push is authorized.

## Tests and collaboration

Run lint, typecheck, test, format:check and build before handoff. Shared UI/token changes require checks for all four consumers.
Tests cover button submission/busy safety and field label/validation relationships using synthetic content.
Use pnpm format for formatting source and tooling. Historical architecture/reference documents are deliberately excluded from bulk formatting.
Codex and Google Antigravity must read AGENTS.md and its document sequence; neither may rely on chat history.
Coordinate file ownership before parallel work. Keep dependency changes and lockfile together. Do not stage private research or generated output.
A handoff records scope, changed files, commands actually run, results, unresolved issues and the next authorized step.

## Deferred work

Approved visual designs, final branding/assets, identity, API contracts/client generation, backend modules, database, real forms and business tests, production observability and deployment are separate phases.
The placeholder routes carry noindex metadata. Production SEO and verified public content require later review.

## Tooling follow-up

ESLint 9.39.2 is deprecated upstream, but the current Next.js lint plugins declare compatibility only through ESLint 9. Keep the compatible pin until the plugin set supports ESLint 10; recheck before the next phase. No dependency peer ranges are suppressed.
