# Phased implementation roadmap — AuMoha v2

> Implementation status, 6 December 2026: the user authorized the foundation against architecture v2. See DEVELOPMENT.md for current scope. Historical proposal statuses below remain applicable to later phases and final visual approval.

Status: revised architecture awaiting approval. No application implementation has started. The v1 two-frontend estimate and compatibility milestones are superseded.

## Launch definition

Controlled regional pilot with one verified city and only staffed services. All 19 modules have defined ownership, but launch depth differs: marketplace supports seller applications/profile setup only; live catalog/orders/returns are a later complete release. Initial paid scheduled appointments/care cannot launch without finance, refunds, reconciliation and controlled settlement. Rescue starts with staffed manual triage/assignment and recovery follow-up, not promised automatic emergency response.

Initial dashboards cover customers and all nine partner roles; irrelevant/future actions remain unavailable. No embedded RTC, subscriptions, donations, public social feed, AI clinical decisions, GPS/CCTV promises or international rollout at launch.

## Delivery sequence and gates

Indicative estimate: 18-26 calendar weeks to a controlled pilot with a small experienced team (roughly 3-4 engineers, shared product/design/QA, and available operations/finance/security reviewers). This is a planning assumption, not a commitment; revise after approved design/technical spikes. External provider onboarding, legal/content approvals and historical migration are not included. Work packages can overlap with clear ownership; do not infer agent delegation from this roadmap.

| Phase | Scope / dependencies | Exit evidence | Indicative duration |
|---|---|---|---|
| P0 Revised architecture approval | Review 19-module map, new identity/database, launch limits and private remediation register | Explicit revised architecture approval; no production permission implied | Current |
| P1 Business/technical closure | Define city/supply, legal/clinical/financial policies; identity/storage/payment options; UX specimens; threat model | Approved launch rules, vendor capability/cost assessment, permission cases, final relational/API design | 2-3 weeks |
| P2 Platform foundation | Monorepo, four app shells, versioned API, PostgreSQL migrations in isolated dev, identity, policy, audit, outbox/jobs, file quarantine/scan, CI | Auth/object authorization, isolation, transaction/outbox recovery and artifact tests | 3-4 weeks |
| P3 Partner and operations loop | Nine role pages, drafts, review/verification, provisioning, scoped dashboards, CMS, city/config, basic CRM/volunteers/support | Applicant -> review -> inactive profile -> activation works; no self-review or cross-scope access | 4-5 weeks |
| P4 Service and finance vertical slices | Availability/capacity, scheduled appointments, basic clinical records, care services; ledger/payments/refunds/settlements; rescue/recovery; notifications/reporting | Synthetic end-to-end paid booking and rescue lifecycle, reconciliation, permission and race tests | 5-7 weeks |
| P5 Hardening and pilot readiness | Independent security review, accessibility, load/failure tests, restore drill, operational training, approved public content | Release candidate, measured SLO evidence, incident/support staffing and rollback plan | 3-4 weeks |
| P6 Controlled rollout, separate approval | Exact deployment/domain scope, nonproduction acceptance, operator rehearsal and then approved limited production launch | Explicit deployment approval; rollout monitoring and reconciliation sign-off | 1-3 weeks |
| E1 Commerce expansion | Product/catalog moderation, inventory, seller orders, shipping, partial returns/refunds, line-level settlements | Complete commerce workflow and accounting/consumer policy gates before checkout | Re-estimate separately |
| E2 Regional and automation growth | Additional cities/teams, richer CRM, channels, recurrent care and optional RTC | Staffing/coverage and security/economic evidence per capability | Re-estimate separately |
| E3 Scale-led evolution | Cache/broker/read replicas/warehouse or service extraction only on measured need | Architecture decision with cost/load/ownership evidence | Demand-driven |

Use vertical increments with feature flags; foundations do not mean enabling incomplete flows. Scheduled services and rescue can be developed in separate branches after shared policy/data contracts stabilize, but all releases need common integrity tests.

## P1 decisions to close before coding dependent modules

- Canonical identity provider and client/token/session model; staff MFA/recovery and organization claim rules.
- Region/service roster, operating hours, service modes, clinical authority, rescue escalation and support staffing.
- Evidence/document requirements, safeguarding and age policy, consent/retention, public profile field approvals.
- Accounting policy, commission basis, cancellation/refund rules, payout eligibility/verification and maker/checker owners.
- Payment/storage/scanning capabilities, data region, upload limits, reconciliation and vendor cost ceilings.
- Design specimens: public homepage, role wizard, customer booking, practitioner calendar, dispatcher queue, finance approval and CMS publishing.
- Workload envelope and measurable SLO/RPO/RTO; supported versions and dependency/SQL tooling selection.

No need to decide every expansion detail before initial code. Unresolved launch-critical policy blocks the dependent feature rather than encouraging invented defaults.

## Acceptance by business workflow

| Workflow | Required evidence |
|---|---|
| Identity / permissions | Verified issuer+subject, secure sessions, role/context switch; cross-user/org/city/field denial; revocation and MFA/step-up |
| Onboarding | All nine journeys, drafts/conflicts/resume, private scan states, declaration revisions, organization ownership and authorized receipt |
| Provisioning | Approval references frozen revision; idempotent profile/capability/grant creation; failed run visible; stale events cannot reactivate suspended account |
| Administration | Staff scopes, queues, no self-approval; audit of document access, privilege/config changes and exports |
| Appointments / care | Concurrent slot/capacity holds, server price/policy snapshots, cancellation/reschedule, late payment, completion and limited clinical access |
| Rescue | Real case/report linkage, triage, offered vs acknowledged assignment, deadline escalation, private location, recovery and outcome evidence |
| Finance | Balanced immutable journals, duplicate/out-of-order webhook handling, partial refunds, dual control, payout ambiguity and provider reconciliation |
| CMS / website | Review/publish/rollback, asset/claim approval, cache purge, truthful availability, metadata and public/private projection separation |
| CRM / volunteers | Purpose/consent and suppression, scoped lead/task access, no applicant-data marketing reuse |
| Support / notifications | Ticket ownership and safe links, SLA clocks, durable retries/dead letters, no false delivery or acknowledgement |
| Reporting | Defined metrics, as-of timestamps, redacted/scoped reports and ledger-derived financial figures |
| Reliability / security | Dependency outage, worker crash/replay, scanner failure, backups/restore, secret/artifact scans and incident runbooks |

## Testing strategy

Contract tests validate OpenAPI/client compatibility and event schema versions. Unit tests focus on policy and domain rules; database integration tests use real PostgreSQL constraints/transactions for concurrency, money and idempotency. E2E tests cover approved paths and failure recovery in all four apps. Use synthetic identities/animals/documents only; provider sandboxes require separate authorization/setup.

Negative tests are mandatory: guessed IDs, stale memberships, self-review/approval, extra fields, malicious uploads, stale version updates, wrong currency/amount, duplicate captures/refunds, out-of-order events and expired signed grants. Do not test production as a shortcut.

Accessibility includes keyboard, screen reader, focus recovery, zoom/reflow, contrast and mobile document upload. Performance includes public bundle/image budgets and API/load envelope with query plans. Restore drills validate money/outbox/object/identity consistency, not only that the database starts.

CI should block dependency/secret issues, contract drift, architecture import violations, schema migration errors, failed integrity/security tests and private files in artifacts. Broaden test scope when a shared package/schema/policy changes. Record actual results and environment; test definitions are not test execution.

## Release, migration and rollback gates

Architecture approval permits only the subsequently agreed implementation scope. Vendor purchase/setup, legacy integration, data transfer and production deployment are separate explicit decisions. No existing domain/app/backend/database is changed by these documents.

Before rollout present exact artifacts/source revisions, enabled flags/cities/services, API compatibility, migrations, environment/CORS/callback changes, staff ownership, monitoring, backup/restore proof and rollback actions. Critical unresolved security/finance/restore findings block launch.

Frontend/API rollback uses compatible artifacts. Disable new intake/booking selectively if necessary while honoring existing obligations. Never erase valid applications/payments to undo a release. A domain/data migration needs the separate INTEGRATION_PLAN.md procedure, reconciled opening balances and one-writer transition.

## Owners and routine operations

Product owner approves scope/claims; clinical/service lead verifies professional rules; city lead owns rescue/service staffing; finance owner approves money policy and reconciliation; privacy/legal owner approves notices/retention; security lead reviews permissions and incidents; engineering owns integrity/observability; QA/design owns workflow/accessibility evidence. These are responsibilities to assign, not assumed existing staff.

Daily during pilot: review stuck applications/provisioning, unmatched payments/refunds, overdue rescue assignments, failed notifications and tickets. Monthly: access review, cost/unit economics and service availability; quarterly: restore drill and integration/retention review. Automation reduces routine work but exceptions always have human owners.

## Approval checklist and tool handoff

Approve: modular monolith + PostgreSQL; four-app monorepo; managed OIDC with platform authorization; new contracts instead of legacy reuse; authenticated drafts and activation gates; outbox automation; launch finance/security baseline; pilot service/city boundary; deferred commerce/advanced automation.

Both Codex and Antigravity read AGENTS.md and the document index before starting. Each handoff lists authorized phase, source revisions, changed files, decisions, checks actually run, exceptions and next gate. Do not resume from v1 instructions or infer production approval from successful tests.
