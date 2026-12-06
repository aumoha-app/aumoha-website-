# Partner onboarding and provisioning — AuMoha v2

Status: new-system proposal. This supersedes the legacy five-contract adapter plan. Existing submissions remain untouched; no old backend is required by the new platform.

## Journey and identity

Anonymous visitors can compare nine professional/partner landing pages. Starting an application authenticates through the shared identity provider, verifies contact identity and selects an acting person or authorized organization. Keep user account, partner application, verified capability, published profile and commercial activation as distinct concepts.

Create server-side drafts owned by the applicant party, with user/organization authorization on every access. Autosave changed sections using expectedVersion, display last confirmed save time, and distinguish saving/error/offline states. No sensitive localStorage, URL parameters or session replay. Resume after reauthentication through the owned applications list. A phone/email does not serve as an application key or lookup credential.

An organization representative must have authorized membership or complete a reviewed organization-claim flow; knowing an organization's name is insufficient. Duplicate legal organizations and multiple applications are reviewed through a deduplication workflow, not automatically merged.

## Nine role landing pages and conditional forms

Routes: /partners/{role}, /apply/{role}, /applications/{id}, /applications/{id}/receipt. Application IDs in paths are opaque identifiers, not access tokens; every route requires ownership checks and no-store/noindex. Receipt status is read from the authorized API and survives refresh.

| Role slug | Required business sections | Verification and dashboard destination |
|---|---|---|
| veterinarians | Contact, practice/registration, qualification, scope, species, city, modes, fees, availability, declarations | Verified credential documents and validity; practitioner dashboard |
| experts | Specialty, experience/training, scope limitations, services, fees and availability | Relevant evidence under approved specialty policy; no implied veterinary privilege |
| groomers | Business/person, humane handling, services, delivery mode, area, pricing and hours | Policy-defined evidence; service calendar and bookings |
| boarders | Facility, capacity, supervision, care procedures, locations, rates and availability | Facility/eligibility review; capacity calendar and stays |
| pet-walkers | Identity, walking formats, capacity, area, safety/handling and availability | Policy-defined verification; assigned walks and instructions |
| marketplace-sellers | Authorized business representative, category, business details, fulfillment/contact/terms | Seller eligibility; profile setup at launch, transactions disabled until commerce phase |
| rescuers | Locality, capabilities, availability, transport/handling limits, training and consent | Reviewed responder scope; assigned case queue |
| ngos | Organization, authorized representative, legal type, work/coverage/team, documents and declarations | Organization verification; scoped team/case workspace |
| volunteers | Interests/skills, time/locality, consent and safeguarding eligibility | Task-specific eligibility; assigned volunteering tasks |

Landing pages explain audience, duties, requirements, review process, approved terms and privacy before any data entry. No income/approval-time/rescue guarantees. Fee percentages from legacy forms are historical examples, not defaults. Publish only approved versioned agreements.

Support multiple capabilities under a party without nine disconnected identities. An applicant may add grooming and boarding to one partner application where policies align, but each capability has independent eligibility. Veterinary authority cannot be inherited from a generic expert category. Informal community groups have distinct eligibility and document rules from registered NGOs; no false registration demand.

Document requirements are versioned by role/jurisdiction/policy. Do not collect bank or government identity information without a defined purpose and approved processing policy. No universal unnecessary ID upload. Minimum initial profile/qualification evidence and payout verification are separate stages; exact mandatory evidence requires business/legal approval before intake.

## Form and document design

Wizard sections: identity/context -> background -> role-specific services/capacity -> city/availability -> required evidence -> review/declarations -> submit. Skip genuinely inapplicable sections, calculate actual step count, allow editing, preserve focus and field errors. Client validation improves feedback; server schemas and policy enforce requirements. Changing role/context invalidates incompatible answers and clearly asks before discarding draft work.

Files upload to private quarantine through narrowly scoped grants. Proposed formats PDF/JPEG/PNG, 10 MiB/file, 20 MiB/revision; limits and slot requirements are configurable. Scan results are pending/clean/rejected; no reviewer or public access before clean. File replacement creates a new version and updates draft links. Orphan cleanup checks references and retention before deletion; expired grants cannot overwrite approved documents.

Autosaved drafts can reference pending files, but final submission requires clean mandatory evidence, current declarations and a consistent frozen revision. If scan service is unavailable, show pending and preserve draft; do not invent success. No browser-only simulation of save, verification or submission.

## Application review state machine

~~~mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Submitted: validated frozen revision
  Submitted --> UnderReview: reviewer assigned
  UnderReview --> NeedsInformation: reason and requested fields
  NeedsInformation --> Submitted: new revision
  UnderReview --> Rejected: reason and appeal/support path
  UnderReview --> Approved: independent authorized decision
  Approved --> ProvisioningPending
  ProvisioningPending --> ProvisionedInactive: idempotent transaction
  ProvisionedInactive --> Active: all activation gates pass
  ProvisioningPending --> ProvisioningPending: retry visible failure
  Active --> Suspended: policy or credential failure
  Suspended --> Active: reviewed reinstatement
~~~

Withdrawal is permitted under a policy before activation; after activation use the partner suspension/offboarding workflow. Preserve revision, decision, actor, reason and consent history. Reviewer cannot approve their own or represented organization's application. Decisions require expected version; approving an old revision is rejected.

Operations review queue is scoped by role/city, with age, owner, required checks and SLA target. Staff see the minimum data needed; document access is short-lived and audited. Review checklist completion is not automatic public verification. Rejected/needs-information notices use safe applicant-visible reasons while internal risk notes remain private.

## Automated provisioning and activation

application.approved commits an outbox event. Worker invokes the provisioning application service; a unique application/revision/policy run guarantees idempotency. In one transaction it creates/updates the party's inactive profile, approved capabilities, authorized professional grants and setup tasks, then emits profile.provisioned. Database failure leaves no partial grants.

Activation checks: current verified credentials, clean required documents, accepted current agreement, verified contact, permitted organization membership, configured city/service, staff approval where required, and payment eligibility for paid services. Financial payout destination verification is required before settlement; whether booking can open earlier is an explicit approved policy, never a hidden exception.

No automatic legacy-app provisioning. No need to create a second identity-provider account. Approval/provisioning/activation appear separately in applicant status and operations. Retry errors are visible with safe categories, not hidden in logs. Credential expiry/suspension blocks new work and triggers reassignment/customer-support review for existing commitments; records and balances survive.

## Role dashboards

The shared workspace renders an explicit role/organization switch and scoped navigation:

- Vets/experts: credential/setup status, availability, assigned appointments, permitted records and earnings.
- Groomers/boarders/walkers: offerings, capacity/calendar, assigned instructions, check-in/completion and earnings.
- Rescuers/volunteers: availability, offers requiring acknowledgement, tasks and limited case details.
- NGO representatives: organization/team setup, assigned cases/tasks and scoped invitations.
- Sellers: verification/profile status at launch; later catalog, inventory, seller orders, returns and settlements.
- Every user: notifications, support, profile/session controls; customer pet/booking views remain available under the customer context.

The UI never grants permission; the backend checks all underlying reads/writes. Public profile fields require a publication projection/approval and consent. Applicant document URLs and legal identity information are never published with the profile.

## Confirmation and recovery

Submission returns a durable server application/revision/reference and state; processing remains distinct from approval. On timeout, reuse the idempotency key or query owned status. Notifications can fail without losing the submission. Receipt can be copied/downloaded with minimum reference/next steps, not raw identity documents.

Acceptance includes all nine paths, organization ownership, multi-capability differences, autosave conflict/offline behavior, private scan lifecycle, immutable review revisions, self-review denial, idempotent provisioning, stale-event suspension protection, refreshable authorized receipt and complete access/audit tests.
