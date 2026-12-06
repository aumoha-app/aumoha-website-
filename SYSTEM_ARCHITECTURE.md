# System architecture — AuMoha v2

Status: proposed for approval. Greenfield design; no runtime or infrastructure created.

## Architecture decision record

Choose a modular monolith: one backend codebase, one versioned API contract and one PostgreSQL cluster initially. API and background worker are separate process roles built from the same release. Four Next.js frontends deploy independently. A module is an ownership boundary, not a network service.

| Choice | Benefit | Trade-off / control |
|---|---|---|
| Modular monolith | Local transactions, shared tooling, lower operational cost | Enforce domain imports and table ownership; no giant shared service |
| Microservices now | Independent service scaling | Distributed transactions, queues, deployment/on-call overhead exceed initial benefit; reject |
| Monolithic full-stack app | Fewer artifacts | Couples public marketing and privileged operations releases; reject |
| PostgreSQL | Relational integrity, transactions, reporting and scheduling constraints | Schema/migration discipline and bounded reporting queries required |
| Managed OIDC identity | Avoid building password/MFA/recovery infrastructure | Provider cost/availability; portable issuer+subject mapping and documented export path |
| Thin integrated CMS | One permissions/audit model, no duplicate SaaS early | Constrain content to approved block types; no generic page-builder platform |
| Postgres outbox/jobs | Durable effects without a broker dependency | Monitor polling/retention/locks; adopt a broker only when measured load requires it |

Recommended backend: TypeScript on a supported Node LTS, structured NestJS modules with REST controllers, application services and repository boundaries. Choose an ORM/query builder during an approved technical spike; it must support real SQL transactions, locking, migrations and explicit SQL for exclusion/deferred constraints. Do not weaken database invariants to fit an ORM. Next.js route handlers are thin session/API adapters, not a second business backend.

## Proposed monorepo

~~~text
apps/
  website/                 # anonymous marketing and approved discovery
  onboarding/              # authenticated partner applications
  workspace/               # customer + nine professional role workspaces
  operations/              # staff review, dispatch, finance, support, CRM, CMS
services/
  platform/                # single backend codebase
    modules/
      identity/ partners/ scheduling/ rescue/ care/ commerce/
      finance/ notifications/ content/ crm/ regions/ configuration/
      support/ reporting/ audit/
    api/                   # HTTP controllers and OIDC verification
    worker/                # outbox, scheduled jobs and integration workers
packages/
  design-tokens/ ui/      # browser-safe design primitives
  brand-assets/           # approved static derivatives only, not private media
  api-client/             # generated, versioned client and DTOs
  contracts/              # OpenAPI/event schemas, no ORM entities
  tooling/                # lint/typecheck/test configuration
docs/                     # internal decisions, excluded from deploy
~~~

Operations is a frontend, not the owner of all business data. Profile provisioning is a workflow in partners. Professional dashboards are views of authorized module APIs. Security and monitoring cross all modules. No frontend imports backend ORM models; no module imports another module's repositories. Shared code is limited to primitives, policies, typed contracts and transaction infrastructure.

Each module exposes command/query application services. Authorized orchestration can call multiple module services with one transaction context where an invariant requires it; owners still perform their own writes. Cross-module read projections may join approved fields in reporting views, never grant arbitrary operational table access to UI developers. Architecture tests enforce import boundaries. Use synchronous in-process calls for immediate decisions, durable events for delayed external work.

## Module ownership and interfaces

| Module(s) from brief | Owning backend boundary | Owns | Commands / queries / emissions |
|---|---|---|---|
| 1 website, 13 CMS | content + public projections | Versioned pages/assets/public profiles | publishRevision; publicPage; content.published |
| 2 identity | identity | User/party mapping, memberships, role assignments, sessions/policy | authorize; invite; suspend; membership.changed |
| 3 onboarding, 5 provisioning | partners | Applications, verification, professional capabilities/profile state | submit, decide, provision, activate; application.approved |
| 4 operations, 6 dashboards | No independent data owner | Scoped views/work queues | Calls owned APIs; never writes tables directly |
| 7 appointments | scheduling | Availability, holds, appointments, care records | reserve, confirm, reschedule; appointment.confirmed |
| 8 rescue | rescue | Reports, cases, assignments, timeline, follow-ups | triage, assign, acknowledge, close; rescue.assignment.offered |
| 9 care services | care + scheduling | Offerings, facilities, care plans; common booking/capacity | publishOffering, reserveCare; care.completed |
| 10 marketplace | commerce | Sellers' catalog, inventory, orders, fulfillment, returns | reserveStock, placeOrder, ship; order.completed |
| 11 finance | finance | Obligations, payments, refunds, journals, commissions, settlements | priceSnapshot, captureResult, requestRefund; payment.captured |
| 12 notifications | notifications | Preferences, templates, attempts and receipts | scheduleDelivery; notification.failed |
| 14 CRM/volunteers | crm | Leads, consent evidence, outreach tasks, volunteer skills/availability | recordConsent, assignTask; volunteer.assignment.changed |
| 15 regional operations | regions | Cities, service eligibility, regional hours and teams | evaluateAvailability; region.service.changed |
| 16 flags/config | configuration | Typed settings, revisions, approvals, rollout/kill switches | evaluateFlag, approveConfig; configuration.changed |
| 17 support | support | Tickets, participants, messages, SLA clocks | openTicket, assign, resolve; ticket.escalated |
| 18 analytics | reporting | Restricted derived aggregates/projections | operationalMetrics; replay projections |
| 19 audit/security/DR | audit + platform operations | Append-only audit and operational evidence | recordAudit; incident alerts |

## Dependency diagram

Arrows mean the source depends on the target's contract, not unrestricted database access. All commands also depend on authorization/audit; infrastructure dependencies are shown once.

~~~mermaid
flowchart TD
  WEB[Website] --> PUB[Public content and approved projections]
  ONB[Onboarding] --> PART[Partners and provisioning]
  WORK[Customer and professional workspace] --> SCH[Scheduling]
  WORK --> CARE[Care services]
  WORK --> RES[Rescue and recovery]
  WORK --> COM[Commerce - later]
  OPS[Operations dashboard] --> PART
  OPS --> RES
  OPS --> SUP[Support]
  OPS --> CRM[CRM and volunteers]
  OPS --> CMS[CMS]
  OPS --> FIN[Finance]
  OPS --> REG[Regions and configuration]
  PUB --> CMS
  PUB --> PART
  PUB --> REG
  PART --> IAM[Identity and policy]
  PART --> REG
  CARE --> SCH
  SCH --> PART
  SCH --> REG
  SCH --> FIN
  COM --> FIN
  RES --> CRM
  RES --> REG
  SUP --> IAM
  CRM --> IAM
  FIN --> IAM
  CMS --> IAM
  DOMAIN[All command owners] --> AUD[Audit plus transactional outbox]
  AUD --> JOB[Worker and automation]
  JOB --> NOT[Notifications and external adapters]
  JOB --> REP[Reporting projections]
~~~

Scheduling/commerce initiate finance operations; finance emits facts back through the outbox rather than importing those modules. Worker orchestration consumes facts and invokes the owning module. This prevents circular service imports. A profile approval workflow calls identity/partners transactionally for grants and profile creation; publications and messages follow after commit.

## Runtime topology and trust boundaries

~~~mermaid
flowchart LR
  B[Browser] --> CDN[CDN / four frontend apps]
  CDN --> BFF[Host-scoped sessions / thin BFF]
  BFF --> API[Versioned platform API]
  BFF --> IDP[Managed identity provider]
  API --> PG[(PostgreSQL)]
  API --> OBJ[Private quarantine object storage]
  PG --> W[Worker from same codebase]
  W --> EXT[Payment / email / scan adapters]
  EXT --> HOOK[Signed webhook ingress]
  HOOK --> API
  API --> OBS[Redacted telemetry and restricted audit]
  W --> OBS
~~~

Public pages use only approved read projections, never general account APIs. API/worker/database private networking where available; no public DB endpoint for browsers. Browser direct object upload uses a narrow signed grant issued after backend authorization, not storage credentials. No public identity documents. Keep CDN assets and private uploads in different buckets/policies.

## Key workflows and state ownership

**Identity:** user identity is distinct from customer/partner/employee roles and organization membership. One user can be a pet parent, vet and NGO representative; every request selects an explicit acting context and is evaluated against actual memberships. Suspension stops future privileged actions, not erases financial or clinical history.

**Profile activation:** draft -> submitted -> under_review -> needs_information / rejected / approved. Approval is not activation. Approved application -> provisioning_pending -> provisioned_inactive -> active when documents, current credentials, role grants, agreements, city and service gates all pass. Retry provisioning safely; never publish half-provisioned profiles.

**Appointments:** held -> payment_pending -> confirmed -> in_progress -> completed, with cancelled/no_show/expired alternatives. Hold/capacity reservation and server quote are atomic. Provider payment capture can arrive after hold expiry; recheck inventory, otherwise refund through finance. Cancellation policy is snapshotted; no state changes based only on client checkout success.

**Care bookings:** use shared booking and capacity machinery; care owns instructions, facility/service constraints and completion evidence. Boarding consumes capacity per local overnight interval/day; walking/grooming consume explicit resources and slots. Defer GPS and live CCTV rather than imply they exist.

**Rescue:** received -> triaged -> assignment_offered -> acknowledged -> responding -> in_care -> recovery_followup -> closed, with duplicate/cancelled/reopened paths. Record case outcomes separately from status labels. Responder must acknowledge; deadline alerts go to the staffed dispatcher. Automated notifications do not prove dispatch or arrival. Exact location is restricted.

**Marketplace (later):** server quote -> reserved order -> paid -> fulfillment -> delivered -> completed, with cancellation/partial return/refund branches. Parent order groups seller orders; line quantities, allocations, stock reservations and shipments are explicit. Do not enable catalog checkout before finance, returns and support work end to end.

**CMS:** draft -> reviewed -> approved -> scheduled/published -> superseded. A scheduled worker publishes only the approved revision; rollback selects a previous approved revision. Author-provided HTML/scripts are not permitted.

## Scaling and affordability

## Operational module rules

**Regions:** each city/service combination has draft, intake_only, bookable, paused or closed state, effective dates, hours, timezone and a named owner. Intake permission is separate from service fulfillment. Booking requires city availability, active verified professional capability, offering eligibility and capacity; a global feature flag alone cannot open a city. Closing a city/service blocks new work and creates an explicit plan for existing obligations.

**Flags/configuration:** typed server-side settings with safe defaults, owner, expiry/review date, scoped targets, version history and rollback. Separate release flags from business settings and secrets. High-risk changes (commission, payout rules, clinical scope, new city enablement) require review and effective dates; transactions snapshot the applied policy. A stale flag cache cannot bypass permission or critical kill switches. API rechecks authoritative safety settings for high-risk commands; frontend only receives display-safe flags.

**CRM/volunteers:** minimal consented lead records, source/purpose/channel, suppression state, outreach history and assigned follow-up tasks. Lead conversion links a verified party without automatically creating an active professional. Volunteer skill/availability profiles support scoped assignments and safeguarding eligibility. No scraping applicant contact lists into marketing, automatic bulk messaging or selling shared contact directories.

**Support:** ticket states new -> triaged -> assigned -> waiting_on_customer/partner -> resolved -> closed, with reopening. Priority and business-hours SLA clocks have named queue owners. Internal notes and customer-visible replies are distinct; sensitive attachments use the file boundary. Escalation can request a refund/review action but cannot directly post finance or change credentials. Customers see their own tickets; staff record links never override underlying permissions.

**Reporting:** launch uses restricted SQL views/materialized projections and scheduled bounded jobs, not a separate warehouse. Every report declares owner, period/timezone, population, exclusions, freshness and permission. Public impact metrics require an independently approved methodology/consent; operational status counts are not animals saved. Initial definitions:

| Metric | Definition / source |
|---|---|
| Application completion | Distinct submitted applications divided by authenticated draft starts in a defined cohort; revisions do not inflate counts |
| Review/activation time | Submitted-to-decision and approved-to-active separately, with percentile and unresolved-age queue |
| Booking completion | Completed bookings / eligible confirmed bookings for period; cancellation/no-show separated |
| Capacity utilization | Occupied resource units / available eligible units; distinguish holds from confirmed use |
| Rescue response | Report-to-triage, offer-to-acknowledgement and acknowledgement-to-arrival where verified; no rescue guarantee |
| Recovery outcomes | Closed case outcome with evidence; distinguish cases, reports and distinct animals |
| Finance | Captured/refunded/recognized/net payable/settled values from reconciled ledger, never inferred from click events |
| Support/operations | Time to first response/resolution, overdue tasks, failed provisioning/notifications and reconciliation exceptions |

Exports are queued, scoped, audited, short-lived and restricted to approved fields. Event analytics use safe pseudonymous IDs and purpose controls; no clinical notes, applicant answers or exact locations. Expansion can introduce a warehouse only when reports materially affect operational performance.

## Scaling and affordability

Initial planning envelope for testing, not a usage forecast: one region, 1-3 cities, 10,000 accounts, 500 active professionals, 1,000 daily service bookings, 100 peak API requests/second and 20 simultaneous uploads. Validate envelope with synthetic load and real query plans; use stricter realistic low-bandwidth UX tests too.

Start with managed PostgreSQL with automated backups/PITR, object storage, a managed OIDC provider, email adapter, API and worker. Use CDN/static rendering for public content and scale frontend apps independently. Production critical API uses two replicas if the agreed availability target requires it; one worker is acceptable with durable jobs and an explicit restart recovery target. No Kubernetes, Kafka, service mesh, Redis, warehouse or search cluster by default.

Scale vertically/index queries first, then API/worker replicas with pool limits, then read replicas/reporting isolation. Introduce shared rate-limit/cache infrastructure only when DB/edge limits are insufficient. Add a broker when queue latency or polling/retention overhead violates the agreed workload target. Extract a service only with a measured independent scaling/compliance/team-ownership need and a stable contract, not because a module exists.

Keep module release flags and database migrations controlled; frontend independent deployability does not permit incompatible API changes. Select vendor plans after region, privacy, limits and cost review. SECURITY_OPERATIONS.md defines budgets, SLOs and disaster recovery.
