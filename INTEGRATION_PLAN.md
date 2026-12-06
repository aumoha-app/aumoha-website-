# Integration, replacement and legacy preservation — AuMoha v2

Status: proposed. Build new modules from scratch. This supersedes the v1 requirement to adapt the new frontend to five legacy onboarding contracts.

## Default boundary

Existing AuMoha repositories provide product vocabulary, role/field requirements, brand cues and evidence of risks. They are not the new system of record, authentication authority, code scaffold or API contract. No live legacy integration is assumed. Existing accounts, records, infrastructure, domains and deployments remain unchanged.

New frontends use only the new versioned API, shared identity and documented permission model. Modules communicate through typed in-process interfaces and durable events. External vendors use explicit adapters. No direct browser-to-database, UI-to-legacy payment calls or cross-module table writes.

## Evidence and assessment limits

Inherited service-app audit: References/AUMOHA_REFERENCE.md at b9fcbb0c8efedf7d17b29a7c3557fe07bc7a8f03. Prior direct onboarding static audit: aumoha-app/Aumoha-onboarding- at 6601bcaaac3f5c6c57520ad3647f7bfe38a9a1d4. These are historical source findings, not proof of current deployed behavior. No fresh database, credential, production API or live penetration audit occurred. Any candidate integration requires a current pinned-source/configuration review by authorized operators.

Detailed vulnerabilities, evidence paths and remediation gates remain in .private/LEGACY_REMEDIATION.md and the historical audit. Do not publish them via CMS, public repository or deployment artifacts.

## Replacement / remediation disposition

| Existing component | New-system decision | If a legacy bridge is separately proposed |
|---|---|---|
| AuthContext, Firebase wrapper, mock login and token middleware | Replace with managed OIDC, server sessions and identity mapping | Strict verification, ownership and environment controls must pass independent review |
| AppShell and role/email-based UI gates | Replace with backend scoped permissions and explicit contexts | UI gating cannot establish entitlement |
| Admin/provider dashboards | Rebuild scoped operations/professional surfaces | No iframe/shared-admin-password shortcut |
| Onboarding static forms and five-type backend | Rebuild authenticated drafts, document workflow, review/provisioning | Preserve old records/contracts in place; no writes without a separate approved adapter |
| Provider/Vet registry and approval flags | New party/profile/capability/credential model | Consent/approval projection and ownership remediation first |
| Booking/calendar/consultation screens | New reservation state machine and constraints | Validate concurrency, persistence, dates, ownership and payment linkage |
| Rescue/community feeds and share routes | New case/assignment/recovery model and redacted projections | No raw contacts/precise locations or fabricated case URLs |
| Grooming/boarding/walking listings | New verified offerings and regional capacity | Hardcoded supply/confirmation cannot become authoritative |
| Marketplace catalog/cart/checkout | New commerce/order/inventory/returns module, expansion phase | No use of mutating catalog reads or payment-only “orders” |
| Payment/donation handlers | New reconciled ledger/refund/settlement boundary | No client amounts, unverified receipts or assumed donation payment |
| Agora/call features | Separate reviewed RTC adapter if later enabled | Participant authorization, credential/session and retention review |
| PWA/service worker | Design/test workspace policy anew | Scope/cache/installed-client compatibility needs its own plan |
| Legal, assets, stories and design | Reuse only reviewed business content/approved assets | Verify rights, identity/consent, claims, policy and geography |

Remediation does not automatically justify reuse. Prefer replacement for new runtime behavior. A bridge must have a bounded business reason, owner, read/write allowlist, expiry/decommission plan, threat review, contract tests and rollback. No blanket access to legacy databases or shared secret/user tables.

## External provider contracts

| Integration | Required boundary |
|---|---|
| OIDC identity | Portable issuer+subject links, exact clients/callbacks, MFA/recovery support, export/incident plan |
| Payment processor | Server-priced intents, signed webhooks, durable inbox, reconciliation, refund/payout idempotency and sandbox |
| Object storage/scanner | Private quarantine, scoped upload grants, verified scan callbacks, authorized short-lived reads and retention |
| Email / later SMS/WhatsApp | Versioned templates, purpose/consent, receipts, retries, quotas and no sensitive attachments |
| Optional RTC/maps/shipping | Separate later adapter with minimal data, verified callbacks, cost/privacy review and degraded states |

Vendor choice is not finalized here. Prefer a small number of managed dependencies after pricing/region/capability review. Never expose provider credentials in frontend environment variables or business configuration. No provider account creation, test email, payment or resource purchase is authorized now.

## Future data migration, only by separate approval

Keep legacy systems running independently during design/build. A migration is not implied by choosing PostgreSQL. If later approved:

1. Inventory all source systems, older role repositories, actual submissions/documents, active bookings/cases, financial obligations, consent versions and owners. Do not assume consolidation happened.
2. Define per-entity source-to-target mappings and immutable legacy references. Separate real records from demo/seed/fallback data. Quarantine ambiguous identities and unsupported roles.
3. Reconcile identity through authenticated proof or a verified invitation/claim process. Never merge accounts merely because email/phone matches. Preserve legacy IDs as references, not primary keys.
4. Verify approvals and document provenance. An old approval flag is not sufficient for new credential/permission grants; require policy-specific re-verification.
5. Design lawful/approved transfer, secure backup, dry runs and aggregate reconciliation reports. Keep raw exports outside source control/chat and public build systems.
6. Import idempotently into isolated staging with FK checks, audit provenance, exact historical timestamps/consent versions and private file checksums. Never fabricate missing historical ledger entries.
7. Finance owner establishes reconciled opening balances and outstanding obligations with traceable journal evidence. Historical payment success cannot be treated as settled provider liability.
8. Choose one writer per entity at cutover. Prefer bounded write freeze/final delta and explicit routing; avoid casual dual writes. Long-lived coexistence requires a designed synchronization contract.
9. Rehearse rollback that preserves new transactions and handles cross-system identities/sessions. Do not restore old DB snapshots over payments received after cutover.
10. Obtain explicit migration/cutover approval, operator sign-off and communications plan; retain old systems securely until reconciliation and retention obligations are satisfied.

No source data is copied or migrated in this phase. Existing users are not silently enrolled in new roles or marketing campaigns.

## Domain transition and continuity

A future route map must verify current apex/app/onboarding hosting, DNS/TLS ownership, OIDC/Firebase authorized origins, API CORS, callback/webhook URLs, PWA installation scope, cookies/storage, support links and canonical/redirect behavior. Four proposed app destinations are architecture only.

Use isolated preview origins while building. Releasing the new app at app.aumoha.com or replacing onboarding.aumoha.com needs a specific production plan. Do not redirect all apex paths indiscriminately or assume localStorage/installed PWA sessions migrate. Explicitly handle active rescue cases, appointments, refunds and support during transition.

## Integration acceptance

Test with synthetic data and provider sandboxes only after authorization: contract compatibility, wrong-user/organization/city denial, duplicate/out-of-order events, lost acknowledgement, storage/scan failure, booking races, money reconciliation and rollback. No successful frontend response is accepted as evidence of durable business completion without state verification. Publish only approved projections; public GET requests never mutate business data.
