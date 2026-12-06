# AuMoha engineering instructions — architecture v2

Status: architecture v2 accepted as the basis for foundation development by user instruction on 6 December 2026. Visual design and subsequent implementation phases remain gated.

## Authorization and scope

The current task authorizes monorepo scaffolding, shared UI/tokens, local frontend shells, tooling, tests and development documentation only. Read DEVELOPMENT.md for commands and phase boundaries. Do not design the actual homepage, implement business features or live integrations, deploy, run migrations, change DNS, modify production systems, or read credentials/applicant records. The user has replaced the earlier two-frontend compatibility plan with a new animal-care business operating system. Existing repositories are business/technical references only; reuse of a live integration needs separate approval.

Design new identity, permissions, API, relational data, workflows and frontends. Do not preserve insecure legacy contracts in the new design merely for compatibility. Preserve legacy systems and data in place. Architecture approval is not approval for production access, migration, credential rotation or cutover.

## Shared instructions for Codex and Google Antigravity

Both tools follow these files without relying on chat memory. Explicitly open AGENTS.md if the tool does not discover it automatically. Read in this order:

1. PROJECT_BRIEF.md: scope, launch boundary and document index.
2. SYSTEM_ARCHITECTURE.md: modules, dependencies, runtime and ownership.
3. DATABASE_MODEL.md, API_STRATEGY.md, PERMISSIONS_MATRIX.md and AUTOMATION_MAP.md.
4. ONBOARDING_ARCHITECTURE.md, WEBSITE_ARCHITECTURE.md and INTEGRATION_PLAN.md.
5. SECURITY_OPERATIONS.md, DESIGN_SYSTEM.md, ASSET_MANIFEST.md and DEVELOPMENT_ROADMAP.md.
6. Authorized maintainers may consult References/ and .private/ audit evidence; never publish them.

Current explicit user instructions override older proposals. Label statements as observed source, inherited evidence, proposed design or unverified operations. Legacy source revisions establish historical behavior only. All v1 recommendations to reuse the five legacy submission contracts, remain navigation-only, omit identity/drafts, or restrict the monorepo to two apps are superseded.

## Design invariants for later implementation

- New modular monolith, one versioned backend API and worker from the same codebase, PostgreSQL with domain-owned tables; no unnecessary microservices.
- Four independently deployable Next.js/React/TypeScript/Tailwind applications: website, onboarding, workspace, operations. Shared UI and typed API contracts; frontends have no database access.
- Identity provider authenticates; backend authorizes every object, action, scope and sensitive field. Multiple roles never imply unrestricted access.
- Use immutable internal IDs. Do not use phone/email as primary keys, automatically merge identities, trust unsigned tokens, or copy mock authentication.
- Modules write only their own tables through application services. Transaction-critical workflows use one database transaction; delayed external effects use an outbox and idempotent workers.
- Prices, availability, approval, role grants and money are server-authoritative. Ledger entries are balanced, immutable and reversible through new entries.
- New accounts/profiles must not automatically activate in the legacy app. New profile publication requires explicit verified eligibility and regional availability.
- No real records in fixtures. No secrets, documents, personal details or raw clinical data in URLs, telemetry, examples or public caches.
- Forms use authenticated server drafts; files use private quarantine and scan-before-review. No persistent sensitive browser storage.
- Test with synthetic data and outbound network allowlists. Never run legacy prelaunch/database utilities as a read-only check.
- Publish only approved claims, assets, policies and service availability; no invented ratings, guaranteed rescue, earnings or medical outcomes.

## Privacy and packaging

All root Markdown files are internal planning, not public pages. Exclude References/, .private/, tmp/, environment files, exports, originals, audits and sensitive source maps from public artifacts. .gitignore is not access control or a deployment boundary. Keep source repository private, build from explicit app/asset allowlists, scan generated artifacts and verify forbidden URLs are unavailable. No push is authorized during planning.

Detailed vulnerability findings belong in .private/LEGACY_REMEDIATION.md and the historical audit, not public content, issue trackers or CMS. Do not expose credential values even when investigating.

## Execution and handoff after approval

Pin supported patched runtime/dependencies and a lockfile at implementation start. Follow phase gates; record approval scope before changing code. Shared package changes test every consuming app. No parallel file ownership without explicit coordination.

Each handoff records phase, source revisions, changed files, decisions, tests actually run, security/packaging results, unresolved risks and next authorized step. Acceptance includes failure states, object-level permissions, transaction integrity, accessibility, restore evidence where applicable and documentation consistency. Stop at unapproved gates. Never report static research as a runtime audit.
