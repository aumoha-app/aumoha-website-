# Asset inventory and publishing manifest — v2

Status: planning inventory only. **No asset is approved for public deployment by its presence in References/ or a source repository.** Binary app assets have not been copied into this project.

## Supplied local files: complete inventory

| File | Size | Reviewed contents | Classification / destination |
|---|---:|---|---|
| References/AUMOHA_REFERENCE.md | 69,656 bytes | Full application audit, route/API inventory, 78 public-directory visual assets plus app icons, legal indexes and integration notes | Private research; never deploy |
| References/AuMoha-Website-Architecture.pdf | 1,031,992 bytes | Nine pages: strategy, sitemap, homepage, capabilities, journeys, visual system, engineering, handoff and V3 screenshots | Internal planning reference; never deploy |
| References/AuMoha-Website-V3.html | 336,205 bytes | Full HTML/CSS/JS prototype, embedded art, feature explorer, role modal, installation guide | Internal prototype; do not ship whole file |

PDF extraction covered all nine pages; rendered visual review included the token/typography sheet and desktop/mobile prototype screenshots. HTML source was read with embedded binary strings omitted from text output. Its six embedded WebP occurrences contain repeated logo uses plus hero and community art; provenance is not established by embedding. Referenced pitch deck, marketing roadmap and original color-token source documents are not separate supplied files and have not been independently inspected.

App asset inventory is inherited from AUMOHA_REFERENCE.md Appendix C, pinned to app commit b9fcbb0c8efedf7d17b29a7c3557fe07bc7a8f03. It is a source inventory, not a license approval or a local asset transfer. Keep that full inventory private; copy only selected approved files into the future manifest.

## Candidate assets and planned derivatives

Source paths below are relative to the **existing app repository**, not this workspace. Status for all entries: pending rights/brand approval and transfer, unless stated otherwise.

| Manifest ID | Candidate source | Intended use | Planned output / review |
|---|---|---|---|
| brand-mark | frontend/public/icon.png | Header, footer, icons | Approved transparent master; request vector original if available |
| brand-lockup | New derivative of approved mark and wordmark | Website/ecosystem identity | Horizontal and compact versions; approve capitalization and clear space |
| home-community-hero | frontend/public/stray_dogs_natural.png or commissioned local photo | Rescue-first homepage | Responsive AVIF/WebP 640/960/1440px; verify image provenance |
| community-story-art | frontend/public/stray_community_pets.png or approved local story image | Community/purpose | Illustration label if synthetic; separate real-story consent |
| veterinary-hero | frontend/public/VetCareHero.png | Veterinary service page | Source 1921x819, approximately 1,929 KiB; optimize crop |
| expert-support | frontend/public/expert_support_hero.png | Expert overview | Preserve transparency; no implied verified practitioner identity |
| grooming-category | frontend/public/grooming_card.png | Service/partner cards | Square/4:3 derivative; role-specific alt |
| boarding-category | frontend/public/boarding_card.png | Service/partner cards | Square/4:3 derivative |
| walking-category | frontend/public/walking_card.png | Service/partner cards | Square/4:3 derivative |
| marketplace-category | frontend/public/marketplace-food.png, marketplace-toys.png, marketplace-med.png | Generic category explanation | Check low-resolution source suitability; no efficacy or stock claims |
| pet-cutout | frontend/public/hero-pets-group.png or laying-dog.png | Optional decorative illustration | Preserve alpha; empty alt if decorative |
| service-icons | Existing PetIcons.tsx or one licensed outline library | Consistent service discovery | License review, stroke normalization, accessible labels |
| app-screenshots | New sanitized captures in authorized test environment | Get-app/how-it-works | Synthetic data; truthful actual UI; no personal/account content |
| nine-role-photography | New or explicitly licensed role images | Partner landing pages | Vet, expert, groomer, boarder, walker, seller, rescuer, NGO, volunteer |
| story-portraits | New consented photography | Optional stories/testimonials | Explicit public-use consent and withdrawal process |
| social-images | New approved brand derivative | Per-page social preview | 1200x630px, no sensitive content |
| font-sans | Licensed Plus Jakarta Sans WOFF2 | Body and UI | License file, selected subset/weights, local hosting |
| display-type | System Georgia initially; PDF proposes Instrument Serif | Editorial titles | Owner chooses approved specimen before font acquisition |

Known duplicates: icon.png, logo.png, main logo.png and icons named 192x192/512x512 are identical 1024x1024 sources in the inherited audit. Generate actual 32/48px favicon, 180px Apple icon and properly sized 192/512px derivatives where needed; filenames are not proof of dimensions. Public website needs no service worker or installable manifest by default. Preserve the existing app's PWA assets unchanged.

Other duplicate groups: hero-dog/hero-golden-retriever; expert_trainer/popout_training; three expert SVGs. Deduplicate approved derivatives by hash rather than copying every alias. The approximately 48.7 MiB app public folder must not be transferred wholesale.

## Never publish without specific approval

Raw application/identity documents; clinical information; exact rescue locations; contact lists; database exports; security audit documentation; credential files; internal commercial/investor material; unredacted screenshots; unverified provider portraits (`warden-*`, avatars); unverified product packaging (`product-*`, `real-pet-*`); prototype artwork with unknown rights. No competitor assets are reusable merely because their websites were studied.

## Required record for each approved asset

Record: stable ID; source repo/revision/path or supplier; SHA-256; actual media type/dimensions/size; rights holder; license and permitted use; consent evidence where applicable; approver/date; intended pages; expiry/review date; crop/focal point; alt text/caption; derivative filenames and sizes. Keep license/consent evidence private; only approved public metadata goes into the frontend.

Review workflow: source -> rights/consent review -> content approval -> optimized derivative -> visual/accessibility QA -> explicit public allowlist. Unknown rights means blocked. Removing an asset from approval removes all derivatives and public references in the next controlled release; originals remain in restricted records according to policy.

## Packaging and verification

Future approved assets live in packages/brand-assets with explicit exports/copy rules into each app. Do not discover assets by recursively scanning References/. Strip metadata that exposes people or locations. Check image orientation, alpha, color and subject crop on narrow/wide layouts. Avoid raster text where HTML text works.

Check output hashes, actual icon dimensions, broken references, alt text and image budgets. Inspect final deployment artifacts for references, source audits, unapproved images and sensitive strings. Verify no private paths are retrievable. Root Markdown, this manifest, research tools and PDF previews are not public assets.

## New-system media boundaries

This inventory supports all four new apps. Public brand/story derivatives and private operational media are separate systems:

- Public assets: CMS-approved derivatives with rights/consent, publication state, crop/alt and revocation/purge workflow.
- Application documents: new file_object records in private quarantine, scanned and linked to immutable application revisions; never packages/brand-assets.
- Clinical/case/fulfillment evidence: private files with record-specific permissions, retention and audited access; not CMS media.
- Product media (commerce expansion): seller-submitted assets moderated before publication; no identity/clinical documents accepted as product images.
- Operational screenshots/training materials: synthetic/redacted records only, restricted distribution; no real applicants or financial details in design examples.

Add design deliverables for customer booking, professional calendar, rescue timeline, operations queues, finance statements and CMS/support states. Use shared licensed icons and actual state labels rather than decorative charts or fabricated KPI data. No new graphics, uploads or screenshots of private systems were created for this architecture revision.

The existing app asset inventory remains a reference, not an automatic source import. New implementation must verify file ownership/provenance and explicitly approve each transferred binary. Legacy private records are never treated as reusable assets.
