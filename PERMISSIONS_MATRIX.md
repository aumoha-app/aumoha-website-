# Identity, roles and permissions — AuMoha v2

Status: proposed. Backend authorization is mandatory; hidden menus are not a security control.

## Policy model

Effective access = authenticated identity + active role assignment + acting organization/city context + resource relationship + current resource state + field policy + required step-up. Deny by default. A user can hold multiple roles but cannot combine unrelated scopes into a broader grant. A professional role does not imply staff privileges.

Organization membership and platform staff role are separate. City assignment limits an operator's work; it does not grant blanket clinical/identity access. Check both reads and writes, including exports, signed file grants and worker commands. Workers have service principals with narrow commands and cannot impersonate a general admin. [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

Role contexts: customer; applicant; veterinarian; expert; groomer; boarder; pet walker; seller; rescuer; volunteer; NGO representative; application reviewer; city dispatcher/operator; support; CRM coordinator; content editor; content publisher; finance preparer; finance approver; identity/security administrator; read-only auditor. Small teams may assign multiple roles explicitly, but separation-of-duty restrictions still apply to individual actions.

## Permission matrix

O = own records; A = actively assigned cases/bookings; G = acting organization; C = assigned city; P = published projection; R = review queue scope; — = denied. Read and write are separately stated. “Manage” never includes role grants or financial disbursement unless named.

| Role | Application / documents | Profiles / availability | Bookings / clinical / care | Rescue / volunteer | Commerce / money | Staff/content/support |
|---|---|---|---|---|---|---|
| Anonymous | — | P only | P service/slot projection | Public guidance only | P catalog only when enabled | Published content; approved contacts |
| Customer | O applicant rights if applying | O basic account | O booking/animal; permitted own-care record view; no clinician edit | O reports and redacted case updates | O orders, payments, refund request; no posting | O tickets |
| Applicant | O draft/submit/status/files | O pending profile safe fields | — until capability active | — until assigned | No payout or billing grant | O onboarding ticket |
| Veterinarian | O verification files, cannot approve | O verified profile and availability | A appointments; authorized clinical write/amend, guardian disclosure by policy | A clinical care only | O earnings/settlement view | O tickets |
| Expert | O | O verified capability | A appointments; scope-limited care notes; no veterinary authority by default | Only separately assigned capability | O earnings | O tickets |
| Groomer / boarder / walker | O | O offerings/calendar; publication subject to rules | A instructions, check-in/completion; minimum necessary care notes, not full clinical history | — unless another role assigned | O earnings | O tickets |
| Seller | O | O business/catalog draft | — | — | G seller orders/stock/shipments and payable view; no cross-seller/customer history | O tickets |
| Rescuer | O | O responder availability | Minimal A handoff instructions | A case/task/location for active assignment; update evidence, no clinical signing | No finance unless distinct approved role | O tickets |
| Volunteer | O | O skills/availability | — | A task details; location only if task needs it | — | O tickets |
| NGO representative | G applications; authorized docs | G organization/team profile | G assigned care logistics, not clinical by membership alone | G assignments and scoped roster | G own agreed settlement view if separately granted | G tickets, invitations within delegated limits |
| Application reviewer | R clean verification files and decisions; no self-review | R verification status; cannot bypass activation gates | — | — | No payouts | Review tasks and private notes |
| City operator / dispatcher | C eligibility summaries; no raw identity docs by default | C service status/coordination | C scheduling metadata; no clinical notes | C triage/assignment/recovery workflow | Operational payment status only | C operational tickets; regional config proposals |
| Support agent | Case-linked masked summaries | Minimum account status | Assigned ticket metadata; clinical/file access excluded by default | Assigned ticket summary, no unrestricted location | Payment/refund status; may request, cannot approve/post | Assigned tickets, controlled escalations |
| CRM coordinator | Consented lead summaries; no ID documents | Contact permission and partner outreach state | — | Scoped volunteer tasks/skills | — | Outreach tasks; no mass export by default |
| Content editor | — | Approved public facts only | — | Consented public stories only | No operational money | Draft content/assets; cannot self-publish restricted content |
| Content publisher | — | Approved public facts | — | Approved anonymized story | — | Approve/publish revision, audit trail |
| Finance preparer | Eligibility summaries only | Beneficiary/contract status | Transaction facts, no clinical | Authorized expense references only if modeled | Prepare refunds/settlements/reconciliation; cannot approve own | Finance tickets |
| Finance approver | No identity docs unless delegated compliance need | Verified payout destination metadata | Transaction facts | — | Approve distinct preparer's requests; no editing posted ledger | Finance reporting |
| Identity/security admin | Identity/security metadata, not routine document contents | Grant/revoke bounded roles; no automatic clinical access | No business data entitlement by title | No routine case access | No automatic payout approval | Security controls, sessions, incident response |
| Auditor | Redacted read-only records under explicit mandate | State/decision history | Approved scoped audit views | Scoped audit views | Read-only journals/reconciliation under mandate | Append-only audit; no operational mutations |

## Field access and separation of duties

- Applicant identity files: applicant/authorized representative, assigned reviewer and explicitly authorized compliance role only; temporary audited grants. Never public, never copied to professional dashboards as downloadable identity documents.
- Clinical records: assigned appropriately qualified clinician and permitted guardian; amendments preserve the original. Support, city staff and NGO membership do not imply access.
- Rescue location/contact: dispatcher and active responder/task assignee, time-bounded; public stories use anonymization and consent. Lost assignment revokes access.
- Customer address/contact for fulfillment: seller only for their fulfillable order and approved retention window; not an exportable customer directory.
- Bank/payment details: processor tokens/references and masked display; raw credentials/bank documents segregated. Role grants are not sufficient to change payout destination without step-up and verification.
- Finance reports cannot contain medical content. Product analytics use pseudonymous/aggregated data with small-cohort suppression where necessary.

A reviewer cannot approve their own application or their organization's application. A finance preparer cannot approve their refund/settlement; destination changes invalidate pending payout approvals. Sensitive role grants require a second authorized approver. Legal/commercial policy publication has independent review. If staffing cannot support these controls, the affected operation remains disabled; do not silently collapse maker/checker.

No generic “superadmin bypass” in application code. Emergency break-glass access is time-limited, purpose-bound, requires step-up, alerts security, logs every use and receives post-incident review. It does not bypass ledger balancing or allow journal deletion. Database operator access is a separately controlled operational capability.

## Policy examples and negative tests

1. A vet serving City A cannot view another vet's appointment by changing an ID.
2. A user who is both seller and rescuer cannot apply seller scope to a rescue case.
3. An NGO representative can submit the NGO application only with active organization authorization; cannot approve it using a second reviewer role.
4. City staff can assign a responder but cannot mark that responder acknowledged.
5. Applicant can amend a draft; after submission must create a new revision requested through workflow, not overwrite the reviewed snapshot.
6. Finance approver cannot approve a payout they prepared, including via worker or direct API.
7. Account or credential suspension immediately blocks new privileged actions and new bookings; existing cases/bookings create reassignment tasks rather than losing records.
8. A ticket referring to a clinical record does not grant the support agent access to that record.
9. Client-side flags, roles or city IDs cannot grant permission; server evaluates active configuration and policy.
10. Expired organization membership and signed document URL expiry are exercised in tests, with immediate access revocation where short-lived grants cannot meet the risk requirement.

Grant/revoke decisions are audited with reason, approver and effective period. Review staff privileges monthly and at offboarding; credentials are checked before new clinical service acceptance. Policy tests cover each role/action/scope/field matrix and response redaction, not only route accessibility.
