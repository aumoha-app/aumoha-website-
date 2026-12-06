# Database relationship model — AuMoha v2

Status: proposed logical model, not executable DDL or a migration. PostgreSQL is the new system of record. No existing database is altered.

## Conventions and integrity

Use immutable UUID IDs, timestamptz in UTC, explicit IANA timezone on cities/schedules, integer minor-unit amounts with currency, and explicit status/version fields. Never use phone/email as primary keys. Person/business names and contacts are private attributes. Index normalized verified contact lookup values without treating them as identity proof.

Separate PostgreSQL schemas by domain where useful; one database keeps necessary transactions local. Each table has one owning module. Foreign keys and unique/check/exclusion constraints enforce structural rules; application services enforce state transitions and permissions. No cascade-delete of clinical, case, payment, journal or audit history. Soft deletion is not anonymization; retention/pseudonymization has a separate audited workflow.

Every relation below has a real foreign key unless marked an external reference. Optional links are nullable, not fake IDs. Lists are child/junction tables, not comma-separated strings. JSONB is limited to versioned form answers, external payload metadata and typed event/config data; identity, relationships, money and workflow states remain relational. Use schema validation on JSONB.

PostgreSQL constraints support referential and uniqueness rules; cross-row balance/capacity rules require locking or transactional validation, not a naive row CHECK. [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)

## Identity, partner and region relationships

~~~mermaid
erDiagram
  PARTY ||--o| USER_ACCOUNT : person
  PARTY ||--o| ORGANIZATION : organization
  USER_ACCOUNT ||--o{ IDENTITY_LINK : authenticates
  USER_ACCOUNT ||--o{ MEMBERSHIP : joins
  ORGANIZATION ||--o{ MEMBERSHIP : contains
  USER_ACCOUNT ||--o{ ROLE_ASSIGNMENT : granted
  ORGANIZATION o|--o{ ROLE_ASSIGNMENT : scopes
  CITY o|--o{ ROLE_ASSIGNMENT : scopes
  ROLE ||--o{ ROLE_ASSIGNMENT : defines
  ROLE ||--o{ ROLE_PERMISSION : contains
  PERMISSION ||--o{ ROLE_PERMISSION : authorizes
  USER_ACCOUNT ||--o{ PARTNER_APPLICATION : submits
  PARTY ||--o{ PARTNER_APPLICATION : applicant
  PARTNER_APPLICATION ||--|{ APPLICATION_REVISION : records
  APPLICATION_REVISION ||--o{ APPLICATION_DOCUMENT : attaches
  FILE_OBJECT ||--o{ APPLICATION_DOCUMENT : references
  APPLICATION_REVISION ||--o{ VERIFICATION_DECISION : reviewed
  PARTY ||--o{ PROFESSIONAL_PROFILE : owns
  PARTNER_APPLICATION ||--o{ PROVISIONING_RUN : initiates
  PROFESSIONAL_PROFILE ||--o{ PROFILE_CAPABILITY : offers
  SERVICE_TYPE ||--o{ PROFILE_CAPABILITY : categorizes
  CITY ||--o{ CITY_SERVICE : enables
  SERVICE_TYPE ||--o{ CITY_SERVICE : available
  PROFESSIONAL_PROFILE ||--o{ PROFILE_REGION : serves
  CITY ||--o{ PROFILE_REGION : covers
~~~

| Tables / owner | Key fields and constraints |
|---|---|
| identity.party | id, kind person/organization; subtype row enforced through service transaction and constraint/trigger strategy |
| identity.user_account, identity_link | user id, person_party_id UNIQUE, state; links UNIQUE(issuer, subject), user_id FK. Contacts verified separately; no email auto-link |
| identity.organization, membership | organization id, party_id UNIQUE, kind; membership UNIQUE(user_id, organization_id), role/status, invited/accepted timestamps |
| identity.role, permission, role_permission, role_assignment | Exact action permissions; assignment user_id, role_id, optional organization_id/city_id, scope_kind, valid_from/until, granted_by, revoked_at. Constraint prevents ambiguous scope combinations; overlapping null scopes use explicit uniqueness strategy |
| identity.session, consent_record | Server session handle hash, user_id, client_id, expiry/revocation; consent user_id, purpose, notice_revision_id FK, affirmative action/time and withdrawal |
| partners.application, application_revision | applicant_party_id, submitted_by_user_id, partner_kind, state/current_revision_id, lock_version; immutable submitted revisions with form_schema_version, answers and declaration evidence |
| partners.application_document | revision_id FK, file_id FK, document_kind; unique per required slot/version; no arbitrary URL |
| partners.verification_decision, credential | reviewer_user_id, revision_id, outcome, reason; credential profile_id, type, expiry and verification state. Verify exact revision; stale decision cannot approve new revision |
| partners.professional_profile, profile_capability | party_id, profile_kind, status, slug UNIQUE, approved_revision_id; capability service_type_id, verified_scope, status. Person may have several verified capabilities; approval never grants clinical scope implicitly |
| partners.provisioning_run | application_id, approved_revision_id, policy_version, status/error category; UNIQUE(application_id, approved_revision_id, policy_version) |
| regions.city, service_type, city_service, profile_region | city code UNIQUE, timezone; city_service UNIQUE(city_id, service_type_id), intake/booking state, hours and effective dates; profile_region UNIQUE(profile_id, city_id) |
| partners.partner_agreement | party_id, agreement_revision_id, accepted_by_user_id, accepted_at; immutable commercial/legal agreement evidence |
| media.file_object | owner_party_id, object_key UNIQUE, content hash/type/size, quarantine/scan state, retention class, expires_at; bucket/key private, never public URLs |

Subject-scoped policies use party/profile/resource ownership and membership; city_id alone does not authorize data. A platform user is not automatically an organization member. Initial AuMoha staff scopes belong to a platform operating organization; future enterprise tenancy is not assumed.

## Services, rescue and commerce relationships

~~~mermaid
erDiagram
  PARTY ||--o{ ANIMAL_GUARDIAN : responsible
  ANIMAL ||--o{ ANIMAL_GUARDIAN : has
  PROFESSIONAL_PROFILE ||--o{ SERVICE_OFFERING : provides
  SERVICE_OFFERING ||--o{ SERVICE_BOOKING : booked
  USER_ACCOUNT ||--o{ SERVICE_BOOKING : requests
  ANIMAL ||--o{ SERVICE_BOOKING : concerns
  CITY ||--o{ SERVICE_BOOKING : occurs
  SERVICE_BOOKING ||--o| APPOINTMENT : specializes
  SERVICE_BOOKING ||--o| CARE_BOOKING : specializes
  RESOURCE ||--o{ RESOURCE_RESERVATION : reserves
  SERVICE_BOOKING ||--o{ RESOURCE_RESERVATION : consumes
  APPOINTMENT ||--o{ CLINICAL_RECORD : documents
  RESCUE_REPORT }o--o| RESCUE_CASE : consolidated
  RESCUE_CASE ||--o{ CASE_ANIMAL : concerns
  ANIMAL ||--o{ CASE_ANIMAL : linked
  RESCUE_CASE ||--o{ RESCUE_ASSIGNMENT : delegates
  PROFESSIONAL_PROFILE ||--o{ RESCUE_ASSIGNMENT : responder
  RESCUE_CASE ||--o{ CASE_EVENT : timeline
  RESCUE_CASE ||--o{ FOLLOWUP_TASK : schedules
  PROFESSIONAL_PROFILE ||--o{ PRODUCT : sells
  PRODUCT ||--|{ PRODUCT_VARIANT : variants
  PRODUCT_VARIANT ||--o{ INVENTORY_BALANCE : stock
  CUSTOMER_ORDER ||--|{ SELLER_ORDER : splits
  SELLER_ORDER ||--|{ ORDER_LINE : contains
  PRODUCT_VARIANT ||--o{ ORDER_LINE : purchased
  ORDER_LINE ||--o{ STOCK_RESERVATION : holds
  ORDER_LINE ||--o{ SHIPMENT_ITEM : fulfilled
  SHIPMENT ||--|{ SHIPMENT_ITEM : contains
  ORDER_LINE ||--o{ RETURN_ITEM : returned
~~~

| Tables / owner | Key fields and constraints |
|---|---|
| care.animal, animal_guardian | Animal id/species/minimal profile; guardian party_id, authority/consent. Rescued animals may have no private guardian. Avoid duplicate animal creation without reviewed linking |
| care.service_offering | provider_profile_id, service_type_id, approved description, duration/capacity model, price_policy_id, status; availability still checked at booking |
| scheduling.availability_rule, availability_exception, resource | provider/facility resource FK, timezone, local recurrence, effective dates and closures; concrete slot instances normalized to UTC |
| scheduling.service_booking | customer_user_id, offering_id, animal_id, city_id, state, quote snapshot, start/end, timezone, cancellation_policy_revision, lock_version; one appointment or care subtype according to kind |
| scheduling.resource_reservation | booking_id, resource_id, half-open interval, quantity, held_until, state. Exclusion prevents overlapping active exclusive-resource allocations; expired holds must be transitioned atomically, not inferred with volatile time in an index predicate |
| care.capacity_day | resource_id + local_date UNIQUE, total/reserved units; locked updates and nonnegative bounds for pooled boarding capacity across all occupied days |
| scheduling.appointment | booking_id UNIQUE, practitioner_profile_id, consultation mode, check-in/completion state; transport/video adapter ref if separately enabled |
| scheduling.clinical_record, clinical_attachment | appointment_id, author_profile_id, signed version/amendment chain; immutable signed entries, owner/care-team access; files through file_object FK |
| care.care_booking, care_instruction, completion_evidence | booking_id UNIQUE, facility_id optional, relevant instructions; evidence and consent, no unsupported GPS/CCTV fields by default |
| rescue.report, case, case_animal | Reporter_user_id (nullable only for separately enabled controlled guest intake), city_id, private location; report links to case after triage; explicit duplicate relation; case outcomes distinct from lifecycle state |
| rescue.assignment, case_event, followup_task | case_id, responder_profile_id, assigned_by, offer/ack/deadline; append-only transitions, version checks and bounded access period. NGO team assignment uses additional organization membership checks |
| commerce.product, product_variant | seller_profile_id, approved content, variant SKU UNIQUE per seller, price policy, publication status; staged until commerce phase |
| commerce.inventory_balance, stock_reservation | variant_id+location_id UNIQUE, on_hand/reserved, nonnegative checks; reservations order_line_id, expiry and quantity; lock on decrement |
| commerce.customer_order, seller_order, order_line | customer_user_id, city_id; seller_order seller_profile_id; line immutable price/fee/tax/description snapshots, ordered/refunded/fulfilled quantities |
| commerce.shipment, shipment_item, return_request, return_item | seller_order_id; joins tie line/quantity to shipment or return; returned/refunded quantity cannot exceed eligible units |

Public service pages are read projections of approved offerings and regional availability. There is no direct read of clinical or applicant tables. Order/customer address snapshots are restricted fulfillment records, not current user-profile fields that can change historical transactions.

## Finance relationships and invariants

~~~mermaid
erDiagram
  SERVICE_BOOKING o|--o| BUSINESS_TRANSACTION : billable
  CUSTOMER_ORDER o|--o| BUSINESS_TRANSACTION : billable
  BUSINESS_TRANSACTION ||--o{ PAYMENT : collects
  BUSINESS_TRANSACTION ||--o{ CHARGE_ALLOCATION : allocates
  PAYMENT ||--o{ REFUND : reverses
  PAYMENT ||--o{ PROVIDER_EVENT : verified
  BUSINESS_TRANSACTION ||--o{ JOURNAL : posts
  JOURNAL ||--|{ JOURNAL_LINE : balances
  LEDGER_ACCOUNT ||--o{ JOURNAL_LINE : contains
  PARTY o|--o{ LEDGER_ACCOUNT : beneficiary
  COMMISSION_POLICY ||--o{ CHARGE_ALLOCATION : snapshots
  SETTLEMENT ||--|{ SETTLEMENT_ITEM : pays
  JOURNAL_LINE ||--o{ SETTLEMENT_ITEM : eligible
  SETTLEMENT ||--o{ PAYOUT_ATTEMPT : attempts
~~~

business_transaction has exactly one booking_id or order_id, each UNIQUE, currency, total and policy snapshot; type and FK XOR checked. Future donations/subscriptions require explicit new types and reviewed relationships rather than arbitrary entity strings.

| Finance tables | Model |
|---|---|
| commission_policy, price_policy, policy_revision | Versioned, effective-dated by service/city/partner agreement; reviewed percentages/flat fees; no hardcoded legacy 20%/10% defaults |
| charge_allocation | business_transaction_id, beneficiary_party_id, optional seller_order_id, gross/discount/tax/fee/payable minor amounts and policy version; exact deterministic rounding |
| payment, provider_event | Transaction id, processor account, external payment ID UNIQUE per provider account, amount/currency/status; signed event id UNIQUE, payload digest, processing state |
| refund, refund_allocation | payment_id, approved requester/approver, amount/reason, provider ID; allocation to original lines/fees; locked remaining-refundable amount |
| ledger_account, journal, journal_line | Account type, currency, optional beneficiary; journal unique source/business event key, posting state and reversal_of; line account_id, debit or credit positive amount |
| settlement, settlement_item, payout_attempt | Beneficiary, currency, window, dual approval, eligible journal line allocations; payout idempotency key and provider receipt; never pay same eligible amount twice |
| reconciliation_run, reconciliation_item | Provider statement/control totals, matched transaction IDs, discrepancies and resolution owner; finance-controlled access |

Post only balanced journals per currency within a transaction. Draft journals are not balances; posted lines cannot be edited/deleted. Enforce balancing via the posting procedure/deferred constraint trigger plus tests, with direct writes disallowed to normal services. Subledger balances derive from journals, not mutable user wallet columns. Price calculations use deterministic decimal/rational arithmetic then integer rounding; never binary floating point for money.

Illustrative accounting policy to validate with the finance owner: capture Dr processor clearing / Cr customer funds liability; service completion Dr customer funds liability / Cr provider payable and commission revenue (plus applicable tax liabilities); settlement Dr provider payable / Cr processor clearing/bank. Refunds reverse appropriate original allocations through new journals; processor fees and chargebacks have separate entries. This is a proposed technical posting model, not approved accounting/tax policy.

All paid-launch flows require reconciliation, refunds and controlled settlement even when a human initiates payouts. No wallet, stored-value balance, credit offering or custody product is implied. Never mark payout paid merely because a request was accepted.

## Supporting relationships

| Domain | Relational model and important constraints |
|---|---|
| CMS | content_entry -> content_revision -> content_approval; entry published_revision_id FK. asset_usage links revision and approved public_asset. legal notices are immutable revisions referenced by consent/agreement |
| CRM | lead -> lead_contact / consent_evidence / outreach_task / interaction; optional linked_party_id after verified linking. volunteer_profile links professional_profile, skill junctions, availability and volunteer_task_assignment |
| Support | ticket -> participant/message/assignment/SLA event; explicit ticket_booking, ticket_case, ticket_order link tables with real FKs. A ticket link does not grant access to the linked record |
| Configuration | feature_flag -> flag_revision -> flag_target(city/role/cohort); config_setting -> approved_revision with typed schema, actor and effective dates. Secret values live outside these tables |
| Notifications | preference(user/channel/purpose), template_revision, notification_intent -> delivery_attempt; UNIQUE(event_id, recipient_id, template_revision, channel, purpose) |
| Events/jobs | outbox_event, consumer_receipt UNIQUE(consumer,event_id), job UNIQUE(job_key), webhook_inbox UNIQUE(provider_account,event_id), idempotency_record UNIQUE(actor,route,key) |
| Audit | audit_event actor, action, resource reference, authorized context, redacted change digest, time and trace. Resource reference is intentional metadata, not a business FK; immutable independent evidence |
| Reporting | Versioned aggregate projections with source checkpoint/as_of; rebuildable from authorized data; no canonical financial balance writes |
| Legacy bridge, only if approved | legacy_reference UNIQUE(source_system, entity_kind, source_id) -> typed new-entity mapping; preserve original IDs and provenance without replacing new primary keys |

## Critical transactions and concurrency

1. Application submit: lock draft/version, validate clean required documents and consents, freeze revision, change state, write audit and outbox. Files are pre-uploaded; storage operations stay outside the transaction.
2. Approval/provisioning: decision references frozen revision. Provisioning transaction upserts profile/capabilities and authorized grants, records run, writes audit/outbox; no external email in the commit.
3. Booking: lock or exclude resources, evaluate region/profile eligibility and authoritative quote, insert hold/business transaction; payment intent created after commit with idempotency and recovery.
4. Payment webhook: persist deduplicated verified inbox, then lock payment/transaction, apply monotonic state and balanced journal, enqueue confirmation/refund action. Out-of-order events cannot regress confirmed facts.
5. Reschedule: acquire resources in stable order; release old reservation only when replacement is secured. Recheck cancellation/fee impact and explicit user consent.
6. Refund/settlement: serialize outstanding/refunded/payable amounts; require finance approvals; atomically reserve eligible payable amounts before external payout.
7. Rescue assignment: optimistic version and resource policy; only authorized dispatcher can reassign, no concurrent silent overwrites.

## Indexes, retention and schema evolution

Index FKs and scoped queue queries: applications(state,city,created_at), bookings(provider,start_at,state), cases(city,state,priority), tickets(team,state,due_at), outbox(pending,next_attempt_at), inventory(variant,location), journals(source_key). Cursor pagination and bounded page sizes are mandatory; use EXPLAIN-based optimization on representative synthetic data.

Separate operational PII, clinical/identity files and public content storage. Retention class/expiry/legal hold must be explicit; durations await owner/legal approval. Retain accounting evidence as required while pseudonymizing eligible personal fields through audited procedures. No indefinite retention default disguised as soft delete.

Migrations are expand/backfill/validate/contract with compatibility windows for independently deployed clients. No production migration in this task. Backfills are resumable and verified; destructive steps require separate approval, backup and rollback analysis. Partition only large measured audit/event tables when needed. Apply least-privilege DB roles; optional RLS is defense in depth with tested transaction-local scope and non-owner runtime roles, never the sole authorization layer. [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
