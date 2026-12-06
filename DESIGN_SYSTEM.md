# AuMoha shared design system — v2

> Implementation status, 6 December 2026: the user authorized the foundation against architecture v2. See DEVELOPMENT.md for current scope. Historical proposal statuses below remain applicable to later phases and final visual approval.

Status: proposed visual contract for approval; no components or assets produced. Applies to all four new frontends: website, onboarding, customer/professional workspace and operations. The legacy app remains unchanged; this is a new ecosystem design.

## Brand direction

Premium through clarity, restraint and care: warm cream, earthy dark text, deliberate whitespace, honest animal photography and readable typography. Preserve the recognisable protective emblem and “Rescue · Protect · Care” signature. Use AuMoha in editorial text; do not typeset an improvised replacement for the approved logo.

The HTML reference contributes editorial scale and a compassionate community story. Retain the app's warm palette and rounded controls as continuity cues. Add disciplined spacing and simpler forms. Avoid decorative gradients behind inputs, constant animation, tiny uppercase labels, exaggerated shadows and visual claims of verification without evidence.

## Proposed semantic tokens

The PDF cites a prior MOH palette: Amber Gold #CD8D4D, Saddle Brown #A8703A, Champagne #F5EDE0, Dusty Rose #DDCACD, Warm Grey #AEA4A2, Ghost White #F7F4FC and Muted Violet #8B7FA8. Its emergency palette includes Coral Red #E05C52, Coral Blush #FCEAE9, Forest Green #4A8C3F and Trust Blue #3A6FAA. Preserve these as reference swatches; their original master document was not supplied. The consolidated semantic palette below favors continuity with the existing app and requires approval rather than silently replacing the PDF palette.

These are new consolidated choices, not a claim that every value is an existing official token. Store raw values once in packages/design-tokens, expose semantic CSS variables, then map to Tailwind. Components use semantic names rather than arbitrary hex values. Tailwind's theme variables support this mapping. [Tailwind theme documentation](https://tailwindcss.com/docs/theme)

| Semantic token | Value | Use |
|---|---|---|
| surface.page | `#FAF8F5` | Main canvas |
| surface.card | `#FFFDFB` | Forms and content cards |
| surface.subtle | `#F3EDE4` | Quiet sections |
| text.primary | `#30271F` | Headings and body |
| text.secondary | `#675C52` | Supporting copy |
| action.primary | `#4D3A33` | Main CTA, with white text |
| action.hover | `#392A24` | Primary hover |
| action.secondary | `#2D4536` | Selected community/care actions, with white text |
| accent.gold | `#A8703A` | Brand detail; avoid small text without contrast check |
| accent.terracotta | `#D95D39` | Decorative continuity; not default white-text button |
| border.subtle | `#E1D8CC` | Decorative dividers |
| border.control | `#8C7A69` | Input boundaries on light surfaces |
| focus.ring | `#2D4536` | Light-background focus; use white offset plus ring |
| status.error | `#A63C34` | Errors with text/icon |
| status.success | `#2D4536` | Confirmed success only |
| status.warning | `#71451E` | Warnings on pale warm background |

Do not assume this palette certifies all combinations. Measure text, disabled text where relevant, focus and component contrast in actual states; meet 4.5:1 normal-text and 3:1 large-text/non-text requirements where applicable. Decorative borders may be subtle; essential input boundaries must remain discernible. Color never carries status alone.

## Typography and layout

- Body and interface: Plus Jakarta Sans with system sans fallback, proposed weights 400/500/600/700. License and local WOFF2 files must be verified before use.
- Display option: Georgia/system serif for selected editorial h1/h2, echoing V3 without another font download. Use sans for forms, navigation and detailed instructions. Approve the combination on a specimen page before rollout.
- The PDF instead proposes Instrument Serif with Manrope. Compare that pairing with Georgia/Plus Jakarta Sans in the design-review phase; the latter is the recommended continuity/performance baseline, not an already-approved font change.
- Body 16-18px with 1.55-1.7 line height; helper text at least 14px; form input text 16px. Avoid long all-caps passages.
- Display h1 fluid 40-72px; h2 30-48px; h3 22-28px. Forms use a quieter 28-36px page heading. Body measure 60-75 characters; avoid extreme negative tracking.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px. Section spacing 48-64px mobile, 72-96px desktop.
- Public max-width 1200px with 20px mobile, 32px tablet and 48px desktop gutters. Onboarding shell <=1040px; main form column <=680px; optional 240px progress rail on wide screens.
- Content-driven layouts at approximately 640/768/1024/1280px; test 320, 390, 768, 1024 and 1440px plus intermediate widths. No fixed-height text panels.
- Radius: controls 10px, cards 16px, feature panels 24px. Reserve pills for tags. Border 1px; elevation only for menus/dialogs/sticky boundaries.
- Controls target at least 44x44px as a product standard. Buttons and inputs usually 48px high; textarea expands. Preserve browser zoom and visible scrollbars.

## Components and required states

| Component | Required behavior/states |
|---|---|
| LogoLockup | Approved variants, clear space, accessible home link |
| PublicHeader / PartnerHeader / Footer | Shared brand, context-specific nav; mobile open/closed, keyboard focus |
| Button / Link | Default, hover, focus, pressed, disabled, busy; explicit action label |
| ServiceCard / PartnerCard | Image/icon, title, summary, clear destination; no nested competing links |
| Badge / Notice | Informational, limited, planned, error, success; text and icon |
| Field / Input / Textarea / Select | Label, required marker, optional explanation, hint, errors, disabled/read-only |
| Checkbox / RadioGroup / RoleSelector | Native semantics and keyboard operation; no inaccessible clickable divs |
| Stepper / WizardFrame | Current/completed/upcoming, conditional step count, focus transition |
| ErrorSummary | Links to invalid fields; announced after attempted advance/submission |
| DocumentField | Empty, selected, invalid, replace/remove, sending; accessible file input fallback |
| ReviewSummary | Section edit links, exact consent/fees, files named locally only |
| SubmissionNotice / Receipt | Busy, confirmed, duplicate, unknown, unavailable; receipt reference copy fallback |
| Accordion / Dialog | Keyboard controls; dialog focus trap, Escape and focus return |
| Empty / Error / Loading | Meaningful guidance, honest availability, no fake records |

Place foundational controls in packages/ui. Keep domain components such as veterinary document requirements, caregiver fee fields and new API form adapters in onboarding. Maintain a local component catalogue with all states and short usage notes; do not expose internal examples publicly by default.

## Accessibility and motion

Target WCAG 2.2 AA, verified through automated checks plus keyboard, screen-reader, zoom and reflow review. Forms need persistent labels, associated hints/errors, meaningful fieldsets, announced progress, focus not obscured by sticky actions, and no reliance on color or drag-and-drop. Respect autofill and appropriate input modes. [W3C accessibility reference](https://www.w3.org/WAI/WCAG22/quickref/)

Motion is optional: 120-180ms control transitions, <=240ms panel transitions; honor reduced-motion settings. No auto-advancing content, continuous loaders as branding, parallax dependency or surprise scroll jumps. Busy indicators communicate work without claiming completion percentage unless measured.

## Imagery, content and trust

Use genuine, consented care/community imagery when available. Illustrations may explain categories but must not masquerade as real providers, patients, products or outcomes. Avoid distress imagery as a conversion device. Keep subject crops consistent and never overlay essential text where contrast depends on the image.

Voice: calm, concrete and professional. Say “Apply to join,” “Review your details,” and “Application received for review.” Avoid guaranteed rescue, earnings, approval time, certified status, medical outcomes and invented testimonials. Show prices or commissions only with approved terms and scope; proposed fees in application forms are not public offers.

## Governance

Approve mobile/desktop specimens for homepage, service/profile detail, role landing, wizard/receipt, customer booking, professional calendar, dispatcher queue, finance approval and CMS publishing before broad production. Track token and component changes with rationale and consumer checks. Changes must work across all four new apps; exceptions need an explicit semantic variant, not accumulating one-off overrides. Shared tokens unify the new ecosystem. The legacy app is not a consumer unless a separately approved future transition requires it.

## Operational interaction patterns

Public pages remain editorial and spacious; authenticated workflows prioritize legibility and task completion. The same tokens, controls, terminology and accessibility rules apply, with explicit compact variants for operations. Compact density must not reduce touch/focus targets or hide critical state.

| Pattern | Requirements |
|---|---|
| Context switcher | Current role, organization and city visible; only server-authorized contexts; no implied permission grant |
| Work queue / data table | Bounded pagination, filters, sortable columns, empty/error states, keyboard row actions and accessible mobile alternative |
| Application/file review | Draft/submitted/needs-information/approved distinct; quarantine/clean/rejected status; restricted preview and audit cue |
| Provisioning / activation | Pending, failed, inactive, active, suspended and credential-expired labels; actionable setup/retry guidance |
| Schedule / capacity | Timezone explicit, calendar plus accessible list, held vs confirmed states, conflict/reschedule explanation |
| Rescue case timeline | Offered, acknowledged, responding and in-care distinct; urgency label plus icon, assigned owner and overdue indicator |
| Finance approval | Currency/minor-unit display formatting, gross/fee/refund/net breakdown, immutable reference, maker/checker and step-up confirmation |
| Support / CRM | Internal vs applicant/customer-visible notes clearly separated, consent/channel state and safe record links |
| CMS / configuration | Draft diff, reviewer, effective time, published version, rollback and affected-service warning |
| Reports | Metric definition, period/timezone, as-of freshness, limited export and no color-only comparisons |

Use precise words: “Draft saved” only after server acknowledgement; “Submitted” is not “Approved”; “Approved” is not “Active”; “Payment pending” is not “Paid”; “Assignment offered” is not “Responder on the way.” Financial/irreversible commands show explicit consequence and require the appropriate permission/approval. Safe reversible edits should remain straightforward.

Never show raw internal exceptions, stack traces, credential names or security evidence to customers. Operational diagnostics use safe error categories and restricted support references. Loading screens do not erase previously confirmed data; stale data is labeled. Unknown availability disables booking rather than showing demo slots.

Use consistent status definitions from the owning domain across all screens and notifications. Shared components implement presentation, not authorization or accounting logic. Design review includes role/field redaction and incomplete/failure states, not just attractive happy paths.
