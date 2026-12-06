# Event-driven automation map — AuMoha v2

Status: proposed. No events, notifications, emails or external calls are being executed.

## Delivery model

Use a transactional outbox in PostgreSQL. The command owner commits business state, audit evidence and an outbox event in the same transaction. A worker leases pending events/jobs using row locking, bounded batches and lease expiry; failures do not lose committed facts. API and worker share domain code and release version, but can scale independently.

Delivery is **at least once**, not exactly once. Every consumer stores a unique (consumer,event_id) receipt in the same transaction as its internal side effect. External adapters use stable idempotency keys; if a provider cannot deduplicate, query/reconcile uncertain outcomes rather than retry money or sensitive messages blindly. Dead-letter is an operational queue, not silent disposal.

Envelope: event_id, event_type, schema_version, occurred_at, aggregate_type/id, aggregate_version, correlation_id, causation_id, actor/service reference, authorized scope IDs, minimal payload. No tokens, full applicant answers, document bytes, clinical notes or payment secrets. Authorized consumers fetch current data from owner services when needed.

Per-aggregate version checks handle ordering. A stale event cannot reactivate a suspended profile, confirm a cancelled booking or republish revoked content. Events are facts; consumer commands must re-evaluate current state and permissions. No event-sourced rewrite of all domain state; normal relational tables remain authoritative.

## Automation map

| Trigger / producer | Consumer action and emitted result | Safeguards / operational recovery | Phase |
|---|---|---|---|
| identity.user_verified | Initialize person/customer context; link verified identity | Unique issuer+subject; no email-based merge; no professional grant | Launch |
| application.submitted | Create scoped review work item; acknowledgement intent | Frozen revision; required clean files; unique review task | Launch |
| document.upload_completed | Scan quarantine object; emit document.clean or document.rejected | Actual bytes/checksum, no review while scan unavailable; retry scan then alert | Launch |
| application.information_requested | Applicant task and notification; deadline reminder if policy permits | New revision required; original review preserved | Launch |
| application.approved | Provision profile/capabilities/eligible grants in one transaction; emit profile.provisioned | Unique application+revision+policy; no public activation if prerequisites missing | Launch |
| profile.provisioned | Evaluate activation gates; create missing-setup tasks | City/service/agreements/credential gates; no inherited legacy activation | Launch |
| profile.activated / suspended / credential.expired | Update public projection; block new bookings; create reassignment tasks for affected work | Version check; do not erase clinical/financial history or cancel paid work without compensation | Launch |
| booking.hold_created | Create processor intent with stable key; schedule hold expiry | No DB transaction held across network; uncertain processor result reconciled | Launch |
| payment.captured | Record finance fact/journal; confirm still-valid booking or request refund | Amount/currency/provider verified; no duplicate journal; late capture rechecks capacity | Launch |
| booking.confirmed / rescheduled | Notifications, reminders, operational work queue | One notification per recipient/template/event; cancel stale scheduled reminders | Launch |
| booking.cancelled | Release capacity; evaluate snapshot policy; create refund workflow | Refund requires authorized policy/approval; no promise until processor confirms | Launch |
| appointment.completed / care.completed | Recognize allocations, make eligible payable amount and feedback intent | Completion authority checked; disputed amounts withheld | Launch |
| refund.approved | Submit refund; reconcile response/webhook; emit refund.completed only on confirmation | Lock remaining-refundable balance, maker/checker, stable provider key | Launch |
| settlement.approved | Submit payout or issue controlled manual-payment task; reconcile receipt | Eligibility reserved once; payout destination snapshot; uncertain status holds further payout | Launch |
| rescue.report_received | Triage queue and dispatcher notice | No automatic emergency dispatch; monitor staffed queue independently | Launch |
| rescue.assignment_offered | Notify chosen responder; start acknowledgement deadline | Responder acknowledges explicitly; no notification-delivered = accepted assumption | Launch |
| rescue.assignment_deadline_elapsed | Escalate to dispatcher, offer alternate/manual contact task | Recheck case/assignment version; never issue conflicting accepted assignments | Launch |
| rescue.in_care / followup_due | Care/handoff task and recovery reminders | Qualified clinical access only; exact location not in outbound message | Launch |
| ticket.created / sla_due | Route by queue/city and escalate overdue ticket | Business-hours calendar and priority; notifications exclude private ticket body | Launch |
| content.approved / publish_due | Publish approved revision, purge CDN, update sitemap/projection | Approval version and embargo checked; rollback/purge failures surfaced | Launch |
| city_service.changed / configuration.changed | Invalidate cache; block new unsupported actions; task affected bookings | Flag is not permission; existing commitments require explicit handling | Launch |
| crm.consent_recorded / volunteer.available | Create outreach or assignment tasks | Purpose/channel consent; suppression checked at send time | Launch, manual outreach |
| notification.delivery_failed | Retry eligible delivery; open operational task after threshold | Essential notice vs marketing policy; no infinite retries or false sent status | Launch |
| order.placed / stock_reserved / payment.captured | Confirm seller orders and fulfillment tasks | Complete commerce/ledger/return gates first | Expansion |
| shipment.delivered / return.accepted | Update eligible settlement/refund allocations | Line quantities and partial returns; reconcile external tracking | Expansion |
| outreach.campaign_due | Send approved opt-in campaign batches | Explicit campaign approval, unsubscribe, quotas, suppression | Expansion |
| report.projection_requested | Refresh restricted metrics/checkpoint | No operational state mutation; bounded query/workload | Launch |

## Profile provisioning detail

~~~mermaid
sequenceDiagram
  participant R as Reviewer
  participant API as Partners API
  participant DB as PostgreSQL
  participant W as Worker
  participant IAM as Identity service
  participant N as Notifications
  R->>API: Approve frozen revision (expectedVersion)
  API->>DB: Decision + audit + outbox in transaction
  DB-->>API: Commit
  API-->>R: Approved; provisioning pending
  W->>DB: Lease application.approved
  W->>IAM: Validate authorized grants in transaction
  W->>DB: Upsert profile/capabilities/grants + receipt + outbox
  DB-->>W: Commit
  W->>DB: Evaluate activation prerequisites/current state
  W->>N: Profile status notification intent
~~~

Identity service is an in-process module using the same transaction, not a remote microservice. Professional authorization lives in the platform, so provisioning does not depend on copying roles into IdP claims. If new IdP invitations are needed, they are separate idempotent external jobs, not part of atomic role assignment.

A provisioning crash after commit but before acknowledgement is recovered through the unique run/consumer receipt. Failed or stalled runs appear in operations with safe retry; never hand-edit database grants as recovery.

## Retry, ordering and operational controls

Proposed worker retry policy: exponential backoff with jitter (approximately 10s, 1m, 5m, 15m, 1h) and capped attempts per event class. Respect provider Retry-After. Urgent rescue escalation uses explicit deadlines and dispatcher visibility, not the generic delayed retry schedule. Payment ambiguity routes to reconciliation; retry timing is not permission to issue a second charge.

Jobs carry attempt count, next_attempt_at, lease_owner, lease_until, last_error_category and dead_lettered_at. Workers heartbeat leases; expired leases can be reclaimed. A crashed worker cannot lose a task; a long-running worker checks lease ownership before committing. External effects use provider idempotency to handle duplicate execution across lease races.

Scheduled tasks: credential expiry, hold expiry, follow-up due, reminders, content publication, finance reconciliation, settlement eligibility and retention processing. Durable schedule rows use unique keys and timezone-aware next execution; restarts catch up with bounded batches and avoid replaying obsolete notices.

Queue dashboards show oldest event age, depth, retries, dead letters and integration failures by safe category. Authorized operators can retry a selected dead letter after remediation, with audit reason. Do not expose sensitive payloads in general dashboards. Event retention is approved by class; archive only after required consumers complete and recovery windows pass.

## Notifications and communication

At launch use in-app and transactional email through templates and verified provider adapters. SMS/WhatsApp are separately enabled for approved operational needs with consent, cost and delivery controls. Marketing messages are opt-in, purpose-specific and suppressible; operational notices use approved purpose rules. Never send identity files or clinical records as email attachments.

Templates are versioned and reviewed. A notification references a secure authenticated destination, not a bearer token/receipt in its URL. Channel provider acceptance, delivery receipt and user acknowledgement are distinct states. Sensitive events may use neutral wording. Preferences cannot suppress legally/operationally required notices without an approved alternative.

## Finance and event failure example

A capture webhook is validated, durably deduplicated, and processed into payment state plus balanced journal plus payment.captured event. The booking consumer confirms only if a valid reservation exists. If the slot is gone, the system opens a refund obligation, alerts operations and tells the customer confirmation is pending resolution. Notification failure does not roll back money or erase the reservation. A reconciliation job compares processor facts with both ledger and booking state.

## Verification

Test crashes before/after business commit, after external effect/before receipt, duplicate/out-of-order webhooks, worker lease expiry, replay of old approval after suspension, queue outage, notification failure, hold expiration races, partial refunds and payout ambiguity. Expected outcome: no lost business facts, no duplicate charges/grants/settlements, bounded retries, visible operational exceptions and honest user status.
