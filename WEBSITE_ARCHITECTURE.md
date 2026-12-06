# Website and frontend ecosystem architecture — AuMoha v2

Status: proposed. The public website is one surface of a new business platform, not a wrapper around the legacy app.

## Four independently deployable frontends

All use Next.js, React, TypeScript and Tailwind with shared design-tokens/ui and generated API clients. Independent deployment means compatible contracts, isolated secrets/session clients and separate build artifacts; shared packages still receive cross-consumer tests.

| Frontend | Responsibilities | Data boundary |
|---|---|---|
| website | Brand, service discovery, published professionals, region availability, education/legal | Anonymous approved projections; no private database access |
| onboarding | Partner role pages, authenticated drafts, documents and status | Owned applications; shared identity, own host session |
| workspace | Customer account/animals/bookings and role-specific professional work | Object/role/organization permissions through API |
| operations | Administration, reviews, rescue dispatch, finance, CRM, CMS, support, reports/config | Staff MFA and narrow permissions, no general database console |

New workspace navigation covers appointments, care, rescue, notifications and support for the relevant roles. Commerce links stay disabled/unpublished until the complete commerce phase is approved. Operations uses role-specific queues, not a universal admin screen exposing every record.

## Public information architecture

| Route | Content / conversion |
|---|---|
| / | Rescue-first brand story, genuine service discovery, care journey, partners, purpose, app entry |
| /services | Search/filter approved categories by explicit selected city |
| /services/veterinary-care, /services/expert-support | Scope, professional discovery, process, availability and booking handoff |
| /services/grooming, /services/boarding, /services/pet-walking | Approved local offerings, responsibilities and workspace handoff |
| /professionals/{slug} | Consented approved public profile/capabilities, service area and booking CTA |
| /rescue | How reporting and coordination work, limitations and staffed availability; new workspace intake |
| /community | Participation, NGO/volunteer paths and reviewed stories; no raw member directory |
| /marketplace | Seller participation/coming availability at pilot; no fake checkout |
| /partners | Nine role links to canonical onboarding landing pages |
| /about | Purpose, four Cs, verified operator information |
| /how-it-works, /get-app, /faq | Account/service/participation flow, honest browser access/install guidance |
| /contact | Verified support channels and ticket entry |
| /legal/terms, /legal/privacy, /legal/cancellation-refunds | Reviewed versioned policies, anonymous access |
| /stories, /stories/{slug} | Optional approved consented editorial content |
| /cities/{slug} | Only genuinely staffed/published regional pages; no duplicate empty SEO pages |

Public discovery uses sanitized read models from new profiles/offerings/regions. A displayed service still requires authoritative booking-time eligibility checks; caches are not inventory guarantees. Location selection is explicit; geolocation permission is optional and never needed just to read the site. Search initially uses indexed relational/public content queries; no dedicated search cluster.

## Brand, navigation and conversion

Retain “From rescue to recovery, connected.” and “Rescue · Protect · Care.” Use warm editorial imagery, humane language and a simple primary action per section. Desktop header: Explore care, Rescue & community, About, Become a partner, Open AuMoha. Mobile retains an accessible menu and visible app entry without obstructive sticky elements.

Homepage: hero -> approved service discovery -> report/connect/care/recovery explanation -> how to get care -> partner roles -> genuine local purpose/story -> FAQ and app entry. Detailed journey can expand to rescue, transport, treatment, follow-up and continued care, but must distinguish supported workflows from vision. No invented provider counts, ratings, adoption outcomes, guaranteed response times or commercial terms.

Visitors who select a service reach the new workspace with an allowlisted service/region intent, then authenticate if needed. Validate the intent server-side; preserve only non-sensitive selection. Onboarding has its own nine canonical partner pages; avoid duplicate long-form copies on the website. Old application links are not silently switched.

The PDF's /explore, /join, /install and /professionals gateway concepts map to /services, /partners and /get-app, with individual professional profiles now explicit. Historical URL redirects need a separately approved route inventory and domain plan.

## CMS integrated with operations

A small content module owns typed entries and immutable revisions: pages, service explanations, FAQs, legal notices, city content and consented stories. Editors compose approved blocks (hero, rich text, service list, process, FAQ, CTA, image) with schema validation. No arbitrary scripts, untrusted HTML, credentials or operational application data in content.

Workflow: draft -> review -> approval -> scheduled/published -> superseded. Roles and maker/checker rules follow PERMISSIONS_MATRIX.md. Publication emits content.published; worker invalidates public cache/sitemap. Rollback selects a previously approved revision. Preview requires authenticated access and noindex; draft URLs are not publicly discoverable. Asset rights/consent and claim expiry can block publication.

CMS controls narrative, not operational prices, availability or permissions. Those are authoritative in finance/regions/identity and projected appropriately. Legal revisions referenced by applications/agreements remain immutable even after a newer page is published. Publication is audited.

## Rendering, SEO and resilience

Server-render public content; hydrate only interactive navigation/discovery. Cache only public projections with version tags and bounded freshness; purge on profile suspension, availability change or publication withdrawal. Protected account/applicant/operations pages and API responses are no-store; no shared CDN cache of personalized data.

Use unique metadata/canonicals, truthful Organization/WebSite/Breadcrumb/Article schema and sitemap of published routes. Avoid structured ratings/offers without supporting genuine data. Preview origins never emit production canonical claims unintentionally. Unknown slugs get useful 404s; unavailable services show explicit status and alternate supported routes.

No public PWA/service worker by default. New workspace installation is a later tested capability; do not copy the legacy worker or claim cross-origin install. App-store badges only if verified binaries exist.

## Quality targets

WCAG 2.2 AA across all four apps, including dense staff screens. Keyboard, screen reader, focus order, zoom/reflow, error recovery and reduced motion are acceptance requirements. Public initial JS target <=180 KiB gzip per representative route, hero image target <=250 KiB where acceptable; measure and review exceptions. Use responsive licensed imagery and self-hosted approved fonts.

Design/test specimens: homepage, service/profile detail, partner landing/wizard, customer booking, professional calendar, dispatcher queue, finance approval, support ticket and CMS publish. Test narrow mobile/low-bandwidth use as well as 1440/1920px operational layouts. Correctness and accessibility take priority over dashboard density.

## Domain/legacy boundary

aumoha.com, onboarding.aumoha.com, app.aumoha.com and ops.aumoha.com are desired destinations only. Existing sites continue unchanged. New identity sessions and data are not automatically compatible with old app sessions. INTEGRATION_PLAN.md governs any later migration/bridge; no frontend may directly reuse a legacy transaction endpoint as a shortcut.
