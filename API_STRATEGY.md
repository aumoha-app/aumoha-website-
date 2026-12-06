# API and identity strategy — AuMoha v2

Status: proposed contracts, not implemented endpoints. No legacy API is a dependency by default.

## Interface standards

One platform REST API under /api/v1, documented in checked-in OpenAPI with examples, schemas, errors, auth/scopes, pagination, idempotency and lifecycle transitions. Generate TypeScript clients; do not share ORM entities. Select an OpenAPI revision supported by chosen tooling at implementation start. Changes are additive within v1; incompatible changes require a new version, adoption window and measured retirement. [OpenAPI specification](https://spec.openapis.org/oas/latest.html)

Module-internal application services use typed commands/queries and explicit transaction contexts. External HTTP is for frontend/partner integrations, not calls between modules in the same process. Event schemas are versioned separately from API versions. No GraphQL, generic CRUD admin endpoint or arbitrary SQL/report builder at launch.

Read endpoints are side-effect-free: no seeding, counters, status advancement, cleanup or catalog mutation on GET. Publish explicit public DTOs, never serialize entire records. Private responses use Cache-Control: no-store. Public content can use ETags/CDN caching with purge after publish.

## Identity and sessions

Use a managed OpenID Connect provider for credentials, MFA, verification and recovery. Each frontend has its own registered client and exact callback/logout URLs; choose same IdP for all. Server-side Authorization Code flow with PKCE, state and nonce; verify signature, issuer, audience, expiry and algorithm. Identity maps by (issuer, subject), never unverified email.

A thin per-frontend BFF exchanges the code, retains tokens server-side and sets a Secure, HttpOnly, host-only session cookie. No Domain=.aumoha.com sharing, no access tokens in localStorage/query strings, no app auth copied from legacy. Cross-app SSO comes through IdP redirects, not cookie/token copying. Protect state-changing BFF requests against CSRF with origin checks and tokens; use explicit allowed origins, no wildcard credentialed CORS. Sessions revoke on account suspension/compromise; privileged API decisions consult current policy, not stale frontend role labels.

API receives a valid audience-bound user access token from the BFF, or a short-lived authenticated internal principal token minted by the trusted identity boundary if the selected IdP cannot issue suitable API tokens. Choose one implementation in the identity spike; do not accept arbitrary user headers. ID tokens are not API bearer credentials. Service clients have named minimal scopes. [OIDC Core](https://openid.net/specs/openid-connect-core-1_0.html), [OAuth security practice](https://www.rfc-editor.org/rfc/rfc9700.html)

Authentication is not authorization. Resolve active actor user, organization, city and selected role context; validate ownership/assignment, professional state and action/field permissions on every request. Multi-role switching changes UI context, not privileges. Staff MFA and recent step-up are required for privilege grants, sensitive exports and finance approvals. Verified account linking requires proof of both identities and explicit confirmation; phone changes never move record ownership.

## Endpoint families and launch boundary

All routes below are relative to /api/v1. Commands use explicit transitions, not arbitrary status PATCH.

| Family | Representative interfaces | Authorization / launch |
|---|---|---|
| Public/content | GET /public/pages/{slug}, /public/services?city=, /public/professionals/{slug} | Published field allowlists; launch, no raw contacts |
| Identity | GET /me, /me/contexts; POST /organizations/{id}/invitations; POST /sessions/revoke | Own identity; scoped org admin; launch |
| Applications | POST /applications; GET/PATCH /applications/{id}; POST /applications/{id}/submit | Applicant/authorized representative; draft version; launch |
| Files | POST /applications/{id}/documents/upload-grants; POST /files/{id}/complete; GET /files/{id}/access | Authorized attachment; private short-lived signed upload/read; launch |
| Review | GET /review-queue; POST /applications/{id}/decisions | Scoped reviewer; no self-approval; launch |
| Profiles | GET/PATCH /profiles/{id}; POST /profiles/{id}/activate or /suspend | Own safe fields vs approved operator commands; launch |
| Availability | GET/PUT /profiles/{id}/availability; GET /offerings/{id}/slots | Own profile; public sanitized availability; launch |
| Booking | POST /booking-holds; POST /bookings/{id}/confirm, /reschedule, /cancel | Customer/provider scoped actions and server price; launch |
| Clinical | GET /appointments/{id}/records; POST /appointments/{id}/records; POST /clinical-records/{id}/amendments | Patient guardian and assigned qualified clinician rules; launch |
| Rescue | POST /rescue/reports; POST /rescue/cases/{id}/triage, /assignments, /close; POST /rescue/assignments/{id}/acknowledge | Reporter/dispatcher/assigned responder, distinct scopes; launch |
| Care | GET /care/offerings; POST /care/bookings/{id}/check-in or /complete | Regional eligibility and assigned provider; launch |
| Commerce | GET /catalog; POST /orders, /orders/{id}/returns; POST /seller-orders/{id}/shipments | Customer/seller owner; future, not callable while disabled |
| Finance | POST /transactions/{id}/payment-intents; POST /payments/{id}/refund-requests; POST /settlements/{id}/approve | Server amounts, finance duties; launch before charges |
| Notifications | GET/PATCH /me/notification-preferences; GET /me/notifications | Owner; transactional purposes separate from marketing |
| CMS | POST /content/{id}/revisions, /reviews, /publish | Editor/reviewer/publisher duties; launch |
| CRM | POST /crm/leads, /crm/leads/{id}/consents, /crm/tasks | Scoped outreach staff; no applicant-data harvest; launch |
| Regions/config | GET /regions; POST /city-services/{id}/changes; POST /configuration/{id}/approvals | Scoped operator/approver; sensitive changes dual-controlled |
| Support | POST /tickets; GET /tickets/{id}; POST /tickets/{id}/messages | Participant or assigned support; launch |
| Reports/audit | GET /reports/{reportKey}; POST /report-exports; GET /audit-events | Allowlisted reports/fields and audited export; launch restricted |

Workflow-specific operations return state and allowed actions; clients cannot manufacture permissions from those fields. Invalid ownership should not disclose whether a guessed ID exists. Ticket/report IDs are not authentication. Public rescue forms do not expose private report lookup.

## Request/response contract

Every mutation has server validation, content-type/size limits, safe field allowlists and a bounded operation timeout. Timestamps ISO-8601 UTC; currency explicit; money integer minor units; local schedule input requires timezone. Cursor pagination with maximum 100 items and deterministic ordering; restricted reports have explicit date/window limits.

Success: data plus requestId, resource version and next cursor when applicable. Use 201 for created durable records, 200 for completed command, 202 for queued operation with an authorized operation-status URL. Errors: application/problem+json with stable code, safe detail, requestId and field errors; never stacks, SQL or credentials.

400 malformed; 401 unauthenticated; 403 denied; 404 missing/hidden; 409 lifecycle/idempotency conflict; 412 stale If-Match; 422 field/business validation; 413 size; 429 quota with Retry-After; 503 unavailable. Frontend preserves drafts and presents uncertainty correctly. An accepted operation is not completed provisioning/payment/delivery.

Require Idempotency-Key on application submit, hold/payment/order creation, refunds and payout commands. Bind key to actor, route and request digest; same request returns stored result, changed body conflicts. Retain keys through the documented retry window (proposed at least 72 hours), while business uniqueness and financial event constraints persist longer. Client queries operation/resource state after timeout instead of issuing a new financial command. PATCH/decisions use ETag or explicit expectedVersion to prevent lost updates.

## Documents and uploads

Authorize an upload grant for a specific application/revision/slot; bind size, MIME, object key, checksum and expiry. Upload directly into private quarantine with short-lived permission. Completion verifies actual object metadata and initiates scanning; UI cannot mark clean. Scan success makes it reviewable, not public. Failed/unavailable scan remains quarantined; submission checks required clean files atomically.

Proposed initial limits: PDF/JPEG/PNG, 10 MiB/file, 20 MiB/application revision; document slot counts follow role policy. These are new configurable limits, not a promise to preserve the old backend. Validate actual signatures, malware, image metadata and safe rendering. No arbitrary remote document URL fetch. All file access rechecks entitlement; reviewer links expire quickly and are audited.

## External integration/webhooks

Inbound endpoints under /integrations/{provider}/webhooks verify signatures over raw bytes, intended provider account and replay metadata before processing. Persist minimal verified inbox/digest durably then acknowledge promptly. Dedupe provider event IDs and handle out-of-order facts; worker reconciliation confirms ambiguous status with provider. Ignore client-submitted prices or “paid” booleans.

For example Razorpay documents signature validation, duplicate event handling and non-guaranteed event order; these must be tested for whichever processor is selected. [Provider webhook guidance](https://razorpay.com/docs/webhooks/validate-test)

Outbound adapters use bounded timeouts, provider-supported idempotency, retry/backoff and circuit breakers. Do not retry an uncertain money movement blindly. Credentials stay in a secret manager. Backend-to-backend legacy access, if approved, is isolated behind a least-privilege adapter and never invoked directly by the browser.

## Contract testing and governance

Each endpoint documents module owner, state preconditions, access policy, PII classification, side effects/events and failure/retry behavior. CI checks OpenAPI compatibility, generated-client drift, schemas, object-level negative permissions, transition races and sensitive field projections. Frontends support current plus previous compatible API contract during releases. Deprecation telemetry uses safe endpoint/version counters, not request bodies.
