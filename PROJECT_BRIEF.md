# AuMoha business operating system — project brief v2

> Implementation status, 6 December 2026: the user authorized the foundation against architecture v2. See DEVELOPMENT.md for current scope. Historical proposal statuses below remain applicable to later phases and final visual approval.

**Status:** proposed for approval. **Updated:** 1 December 2026. **Scope:** greenfield product/platform architecture; documentation only.

## Decision summary

Build a new animal-care business operating system as a **modular monolith** with a shared private monorepo, four independently deployable frontends, one versioned backend API, a worker using the same domain code, and a relational PostgreSQL database. Use managed identity, private object storage and payment/communication adapters. Keep internal business rules and permissions under AuMoha's control.

This replaces the earlier website/onboarding-only plan. Existing application and onboarding repositories are references, not starter code or required runtime dependencies. Their data, infrastructure and deployments stay unchanged. Any migration, secure legacy adapter or domain transition is a separate approval.

## Product scope and initial launch

Initial launch is a controlled regional pilot, not all services in all cities. Proposed first city: Rourkela, subject to verified staffing, partners and owner approval. Other cities remain closed unless explicitly activated. No marketing claims of emergency response guarantees.

Launch must deliver an end-to-end operating loop: discover a genuinely available service; create one account with multiple permitted roles; apply and verify documents; review and provision a professional profile; offer/accept a scheduled service; coordinate rescue cases manually; collect/reconcile money for paid services; resolve support requests; operate with audit logs and tested recovery.

| # | Module | Initial launch requirement | Future expansion |
|---|---|---|---|
| 1 | Public website | CMS-backed approved pages, city/service discovery, nine partner pages, legal and support | Rich editorial hubs, personalization |
| 2 | Unified identity | Verified identities, multi-role memberships, organization/city scopes, staff MFA, secure sessions | Enterprise federation, delegated organizations at scale |
| 3 | Onboarding/verification | Authenticated drafts, nine journeys, private scanned documents, reviewer decisions and status | Automated external credential checks and advanced risk scoring |
| 4 | Administration/operations | Scoped review, supply, appointments, rescue, support, CMS and configuration work queues | Optimization/forecasting workbenches |
| 5 | Profile provisioning | Idempotent creation after approval, explicit activation gates, suspension/expiry handling | Automated approved third-party directory syndication |
| 6 | Professional dashboards | Scoped profile, tasks, availability, assignments and earnings appropriate to role | Rich team scheduling, business intelligence |
| 7 | Appointments | Scheduled vet/expert bookings, capacity holds, payment, cancellation/refund, basic clinical record controls | Embedded RTC, recurring memberships, automated prescriptions excluded pending clinical review |
| 8 | Rescue/recovery | Intake, triage, dispatcher assignment, responder acknowledgement, case timeline and recovery follow-up | Automated matching, route optimization, real-time fleet tools |
| 9 | Care services | Operationally approved grooming/walking and simple boarding capacity/calendar; enable only staffed offerings | Multi-site boarding, packages, recurrent walks and tracking |
| 10 | Marketplace | Seller onboarding and approved profile shell only; commerce disabled | Catalog, inventory, orders, shipping, returns and seller payouts as a complete release |
| 11 | Finance | Required before any paid booking: double-entry ledger, versioned fees, payments, refunds, reconciliation and controlled settlements | Multi-seller allocation, advanced tax/settlement automation |
| 12 | Notifications | Durable event-triggered transactional notices, preferences, retries and operational escalation | Approved SMS/WhatsApp campaigns, real-time chat and richer channels |
| 13 | CMS | Draft/review/publish/schedule/rollback, approved assets and legal versions | Localization workflows and richer content types |
| 14 | CRM/volunteers | Consent-aware leads, outreach tasks, volunteer availability/assignments; no bulk automation | Campaign automation, deduplication assistance and engagement scoring |
| 15 | Regional operations | Explicit city/service availability, assignments, timezone and operating hours | Multi-region capacity management and geospatial optimization |
| 16 | Flags/configuration | Server-side kill switches, typed versioned settings, approval/audit | Experiments and progressive cohort rollouts |
| 17 | Support | Authenticated tickets, assignment, internal notes, SLA targets and safe record links | Omnichannel ingestion, assisted responses |
| 18 | Analytics | Defined operational metrics, finance reconciliation reports, restricted aggregates | Warehouse, advanced cohorts and forecasting |
| 19 | Security/operations | Least privilege, monitoring, audit, backups, restore drills and incident runbooks | Regional failover and larger-scale resilience |

A module having a launch foundation does not mean every capability is launched. Marketplace transactions, embedded video, automated rescue dispatch, public social feeds, donations, subscriptions, AI clinical decisions and international operations are not initial requirements. Notifications supplement operations; they are never the sole emergency response mechanism.

## Surfaces and domains

| App | Intended audience | Proposed destination, not an infrastructure change |
|---|---|---|
| website | Anonymous discovery | aumoha.com |
| onboarding | Applicants, including organization representatives | onboarding.aumoha.com |
| workspace | Customers and role-specific professionals; visible role/context switch | app.aumoha.com, target is the new app |
| operations | Authorized staff, reviewers, city coordinators, finance, support, editors | ops.aumoha.com, new proposal |

Identity/API service hostnames are deployment decisions. Do not overwrite current apex/app/onboarding destinations. Develop in isolated environments after approval; migration of legacy users requires identity linking and data verification.

## Evidence and preserved brand intent

All three supplied References/ files were reviewed in the prior planning phase: AUMOHA_REFERENCE.md (app audit at b9fcbb0c8efedf7d17b29a7c3557fe07bc7a8f03), nine-page AuMoha-Website-Architecture.pdf, and AuMoha-Website-V3.html. Private onboarding source was statically audited at 6601bcaaac3f5c6c57520ad3647f7bfe38a9a1d4. No fresh production certification is claimed. Source may have changed; re-audit any candidate integration before use.

Preserve AuMoha, “Rescue · Protect · Care,” the rescue-to-recovery narrative and the four Cs: Collective Empowerment, Conscious Living, Compassionate Coexistence, Cultural Revival. Prior Dutch/Zomato research informs intent-led discovery, clear process explanation and distinct partner paths, not copied layouts or claims. [Dutch](https://www.dutch.com/), [Zomato](https://www.zomato.com/). Live onboarding visuals remain unverified.

Business decisions still needed: launch city and staffed services; verified legal entity/contact; age/safeguarding policy; consent/retention and clinical responsibilities; approved fees/refund/settlement terms; asset rights; support/dispatcher hours; identity/payment/storage vendor fit. None blocks architectural drafting; all affect launch approval.

## Document map

| Document | Authority |
|---|---|
| AGENTS.md | Shared execution restrictions and handoff |
| SYSTEM_ARCHITECTURE.md | Module ownership, dependency diagram, runtime and scalability |
| DATABASE_MODEL.md | Relational relationships, keys, invariants and transaction boundaries |
| API_STRATEGY.md | Identity flow, versioned interfaces and endpoint contracts |
| PERMISSIONS_MATRIX.md | Roles, scopes, field access and separation of duties |
| AUTOMATION_MAP.md | Events, outbox, jobs, failure recovery and automation ownership |
| ONBOARDING_ARCHITECTURE.md | Nine journeys, verification and automated provisioning |
| WEBSITE_ARCHITECTURE.md | Public IA, CMS, discovery and frontend surfaces |
| DESIGN_SYSTEM.md | Shared brand, accessible components and workflow interaction |
| INTEGRATION_PLAN.md | New-system boundaries and optional legacy transition |
| SECURITY_OPERATIONS.md | Security controls, SLOs, monitoring, disaster recovery and cost |
| ASSET_MANIFEST.md | Source inventory, private/public asset governance |
| DEVELOPMENT_ROADMAP.md | Launch/future phases and approval gates |

Detailed legacy defects remain private in .private/. These internal plans are excluded from public builds.

## Success and approval

Success means durable, authorized business outcomes: verified profile activation, correctly reserved/completed services, acknowledged rescue assignments, balanced reconciled finance, resolved support and recoverable operations. Measure abandonment and throughput without collecting personal form contents in analytics.

Approve the module boundaries, four-app monorepo, new relational/identity model, controlled pilot scope and phased roadmap. Implementation, live integrations, data migration, vendor purchases, deployment and domain cutover remain unapproved until their respective gates.
