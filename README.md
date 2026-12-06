# AuMoha ecosystem

Private development monorepo. Foundation phase authorized on 6 December 2026.
The four applications contain minimal placeholders; visual design and business implementation remain pending.

## Start locally

Use pnpm 11.25.0. The workspace pins and downloads Node 24.22.3 for project scripts; your global Node installation is not changed.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Website: http://127.0.0.1:3000. To start all shells: `pnpm dev:all`.
Onboarding: 3001; workspace: 3002; operations: 3003. Servers bind to loopback.

Read [DEVELOPMENT.md](DEVELOPMENT.md) and [AGENTS.md](AGENTS.md) before making changes.
Architecture decisions remain in the root architecture documents. The latest user authorization permits foundation code only.

## Workspace

- apps/website, onboarding, workspace, operations: independently buildable Next.js App Router applications.
- packages/design-tokens: provisional semantic CSS tokens and Tailwind mapping.
- packages/ui: accessible Button, TextField and Container primitives, imported by direct subpath.
- packages/tooling: shared TypeScript configuration.
- packages/brand-assets: asset governance; no approved logos or imagery added.
- packages/contracts, api-client: reserved, no integration implemented.
- services/platform: reserved API, worker and domain folders; no executable backend.
- scripts: test setup.
- docs: future engineering decisions.

## Quality checks

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm format:check
pnpm build
```

No deployment commands, production credentials, database connections or legacy source are included.
