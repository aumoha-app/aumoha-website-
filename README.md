# AuMoha ecosystem

The consumer website on `main` uses the community design. Onboarding, workspace and operations remain separate placeholder apps.

## Website versions

- `main` — current website in `apps/website/public`. Run `node website-content/build.mjs` from the repository root after editing `website-content/home.html` or secondary page content. Commit the generated pages and route list together.
- `archive/latest-redesign` — previous redesign before the community homepage became the default.
- `archive/original-website` — original Next.js homepage.
- `feature/premium-brand-website` — premium design.
- `codex/aumoha-community-homepage` — community design in `site/`.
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
