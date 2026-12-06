# Security, operations and disaster recovery — AuMoha v2

Status: proposed controls and targets. No configuration changes, security testing against production, or remediation has been performed.

## Trust and data classification

Public: approved pages, asset derivatives, service availability and consented profile projections. Internal: work queues, configuration and operational aggregates. Confidential: contacts, applications, customer locations, support conversations and financial metadata. Restricted: identity documents, clinical records, exact rescue location, payout verification and credentials.

All entry points enforce authentication where required, object/action/field authorization, schema/size validation and abuse controls. Sensitive fields are omitted by default. Edge rate limits protect anonymous traffic; identity/actor/resource limits protect authenticated commands and uploads. CORS, opaque IDs and feature flags are not authorization.

Threat review must cover account takeover, broken object authorization, malicious uploads, SSRF, injection/XSS, payout manipulation, webhook replay, inventory/slot races, mass assignment, insider exports, stale privileges and operational outages. No launch on the assumption that a managed provider makes the application secure.

## Required launch controls

| Boundary | Controls / evidence |
|---|---|
| Identity | OIDC validation, host-scoped sessions, staff MFA, safe recovery, revocation, session lifetime/step-up policy; no production mock login |
| Authorization | Deny-by-default policy matrix; organization/city/assignment/field checks; automated negative tests and independent security review |
| Files | Private quarantine, size/signature validation, malware scanning, scan-before-review, short-lived authorized links, no executable inline content |
| Clinical/rescue | Minimum necessary access, audit of sensitive reads, clear handoff authority, location redaction, no unreviewed clinical automation |
| Money | Server quotes, immutable balanced journals, idempotent webhook handling, reconciliation, dual approval, verified payout destination |
| API/browser | TLS, CSP, secure cookies, CSRF, input/output validation, no secret browser bundles, dependency/content sanitization |
| Database | Private access, least-privilege runtime role, separate migration role, encrypted transport/backups, tested constraints/transactions |
| Staff | Separate operations app, MFA, least privilege, scoped queues, audited exports and no shared admin accounts |
| Supply chain | Pinned lockfile, dependency/secret/license checks, reviewed migrations, artifact provenance, protected release approval |
| Availability | Health/readiness, durable jobs, dependency timeouts, backpressure, restart drills and tested restore |
| Privacy | Purpose-specific consent, retention classes/legal holds, redacted telemetry, no form replay, access/correction/deletion workflow |

Runtime API role cannot create/drop schemas or disable audit. RLS may protect selected high-risk scopes, but use non-owner roles and transaction-local context with connection-pool tests; application policy remains authoritative. No security design depends on hiding endpoint names.

## Audit versus diagnostics

Business audit records actor/service, acting context, action, resource, decision/reason, version/change digest, timestamp, correlation and approval reference. Audit creation is atomic with sensitive internal mutations. Critical audited operations fail safely if audit persistence fails. Store immutable audit rows with restricted writer/reader roles; export periodic integrity-protected copies to a separately controlled retention store. Tamper evidence supplements, not replaces, access controls.

Diagnostic logs/traces carry request IDs, safe error categories, latency and dependency state. Redact tokens, headers, cookies, contact details, filenames, raw webhook bodies, clinical text and query values. Do not copy complete HTTP requests into logs. Restricted forensic evidence has separate access and expiry. Analytics is not an audit trail; operational logs are not the financial ledger.

## Monitoring and proposed service objectives

Targets are architecture acceptance criteria, not current measured commitments. Revisit after pilot load and budget review.

| Area | Initial target / alert |
|---|---|
| Core API | 99.5% monthly availability; p95 <=500ms for normal DB-backed reads and <=1s internal writes, excluding external providers/uploads |
| Critical user paths | Synthetic sign-in, draft save, submit, booking and receipt checks in nonproduction; production probes only separately approved and non-mutating |
| Financial correctness | Zero unbalanced posted journals, duplicate net charges or unauthorized payouts; immediate alert on reconciliation mismatch, not a tolerated error budget |
| Queue | Normal event processing p95 <60s; oldest urgent rescue escalation/job past its defined deadline pages the staffed operator |
| Intake/provisioning | Alert on stuck submitted/provisioning states or rising scan failures; operations queue shows age and owner |
| Recovery | Proposed database RPO <=15 minutes, RTO <=4 hours; measure through restore drills |
| Public UX | Field LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75; lab checks before sufficient field data |
| Security | Immediate incident routing for unauthorized access indicators, privilege changes and suspicious exports |

Monitor API error rates, DB connection pool/locks/slow queries/storage, worker leases and oldest events, scan backlog, object storage errors, payment discrepancies, notification failures, booking conflicts, unanswered rescue assignments, ticket age and capacity. Alerts need a named owner and runbook. Do not advertise 24/7 rescue or support unless staffed independently of system uptime.

## Deployment and environment design

Separate development, test and production identities, databases, buckets, provider keys and webhook destinations. Synthetic-only test data. No fallback from missing test configuration to production. Four frontend apps deploy independently against compatible API versions. Backend API/worker use coordinated releases and migration gates.

Use expand/contract migrations, backward-compatible APIs, health checks and staged rollouts with kill switches. A feature kill switch blocks new operations but explicitly handles existing bookings/orders/cases; never strand paid customers. Maintain old compatible artifacts for rollback. Database rollback is not “restore yesterday and discard today's payments.”

Secrets live in managed secret storage, not CMS/flags/database config or environment examples with values. Rotation is a separately authorized operation with dependency analysis. Infrastructure definition and deployment automation are future implementation work, not created in this phase.

## Backup, recovery and reconciliation

Managed PostgreSQL backups plus WAL/PITR; independently protected object versioning/backups, configuration/secret recovery instructions and IdP recovery/export plan. Prefer a separate account/credential boundary for backups and approved regional residency. Encrypt backups; restrict restoration credentials; monitor backup success and retention. PostgreSQL PITR restores database state to a chosen point using backup/WAL history. [PostgreSQL recovery documentation](https://www.postgresql.org/docs/current/continuous-archiving.html)

Required recovery procedure:

1. Declare incident, assign commander and freeze affected writes; preserve forensic evidence.
2. Restore DB into an isolated environment to an agreed timestamp; restore matching objects/config where possible. Do not reconnect notification/payment workers automatically.
3. Validate FK/ledger balances, record counts, application versions, object references and pending outbox/inbox state.
4. Reconcile processor transactions since the recovery point. Restore/replay verified financial facts with deduplication before allowing charges/refunds/payouts.
5. Reconcile identity changes, role revocations and document deletion/retention requests. Do not resurrect withdrawn access or unlawfully retained data.
6. Replay only approved pending jobs; suppress obsolete reminders and already-delivered external effects. Recover uncertain payments through provider queries.
7. Verify access, business smoke paths and alerting; obtain explicit traffic-restoration approval. Record actual RPO/RTO and remediation.

Run an isolated restore drill before launch and at least quarterly, plus after material storage changes. Document per-system recovery gaps: IdP, storage and email do not share PostgreSQL recovery timestamps. Multi-region active-active is deferred; use regional recovery with a clear operating outage procedure first.

## Incident and manual operations

Runbooks: credential/account compromise; unavailable identity provider; payment webhook outage; stalled settlement; suspected document exposure; scanner outage; rescue dispatcher outage; failed release; lost DB; object deletion; notification delivery failure. Assign owners, escalation channels, investigation access and communications approval.

During identity outage deny new authentication; do not introduce emergency mock login. During scan outage retain quarantine. During payment outage do not mark paid. During rescue technical outage use an owner-approved staffed fallback procedure and public availability notice, not automated emergency promises. During worker outage committed business state remains and queues resume, with human visibility into overdue tasks.

## Retention, privacy and accessibility

Owner/legal approval defines durations and lawful purposes by record class, including minors/volunteers, clinical documentation, identity files and finance. Design retention jobs, legal holds, verified access/correction/deletion requests and pseudonymization now; do not invent jurisdictional compliance certification. Published content has consent/provenance records; withdrawals trigger review/purge tasks.

Accessibility is operational quality: keyboard/screen reader support for dispatcher queues, error summaries and review screens, no color-only urgency, meaningful confirmation and reversible nonfinancial edits. Do not hide important operational information behind animation or inaccessible dense tables.

## Cost controls and capacity gates

Avoid exact pricing until vendors/regions/usage are selected. Budget categories: managed database/HA/PITR, API and worker compute, frontend/CDN, identity active users/MFA, object storage/egress/scanning, email/SMS, payment fees, telemetry retention and human on-call/support.

Set owner-approved monthly caps and alerts at 50/80/100%; never abruptly stop critical storage/notifications at a cap without an operational decision. Restrict diagnostic retention, compress derivatives, paginate reports, batch jobs and limit outbound message loops. Estimate unit cost per booking/application/case/order and include operator time. No free-tier dependency for durable production money/data.

Profile load and costs before adding cache/broker/warehouse/search or splitting services. A smaller operational launch can use fewer enabled services; it cannot omit authorization, ledger integrity or restore capability to save cost.
