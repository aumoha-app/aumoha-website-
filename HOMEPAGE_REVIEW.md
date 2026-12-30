# AuMoha homepage review and release plan

Internal only • Page 1 • foundation b8c3a1e plus uncommitted work

The redesign request covers local visual work. No publishing, integrations, DNS or production access. Concurrent changes replaced edits in page.tsx, globals.css, homepage.ts and navigation, journey, service, Mohalla and FAQ components. Reconcile with the other editor before further shared edits. Review hero-section.tsx against the latest theme. The concept image is illustrative and its invented emblem and service promises are excluded.

## Proposed design and copy

Use the existing emblem and one candid care photograph. Keep faces clear of text. Use a 48/52 desktop split and stack copy before the photo below 1024px. Keep 20px phone gutters, 48–80px section spacing, 48px actions and 60–70 characters per paragraph. Use Newsreader regular and italic for headings, Georgia fallback, Plus Jakarta Sans for controls and body at 16px with 1.6 line height. Reserve italics for emphasis in the headline.

| Theme | Background | Text | Primary | Accent | Rescue |
|---|---|---|---|---|---|
| Olive and linen, recommended for continuity with current source | #F7F5F0 | #201E1B | #343C32 | #F0D6A5 | #9E3227 |
| Champagne and espresso, warmer concept | #FAF5EC | #3B241A | #3B241A | #CD8D4D | #A53229 |

Use white on primary, dark ink on gold and a visible two-tone keyboard focus ring. Keep gold decorative.

1. Lead with “Care for animals, every day.” Explain that services are planned. Offer “Explore services” and “Rescue info”.
2. Follow with “From rescue to recovery”. Combine repeated journey sections into four numbered rows with an optional expanded sequence. Preserve both anchor targets.
3. Ask “What does your animal need?” Show one service at a time with eligibility and regional limits beside the action.
4. Introduce “Mohalla, your neighbourhood care circle”. Explain how neighbours could share updates about a street animal. Separate partner roles from customer actions.
5. Close with “How will I access AuMoha?” and “Can this site dispatch a rescue?” Answer the second directly. “No. Contact a local veterinarian or rescue organisation for urgent assistance.”
6. Future pages in order are rescue information, veterinary care, Mohalla, partner eligibility, then about and policies. Each needs separate content and availability review. No prices or subscription tiers are established.

## Ranked review

| Priority | Observation or risk | Why it matters | Fix and acceptance check |
|---|---|---|---|
| High | SOS opens information and app access stays on page | People can mistake navigation for dispatch | Label both destinations accurately across desktop and mobile. Test from every service selection. |
| High | City options and metadata mention service readiness | Unsupported availability can misdirect visitors | Obtain dated regional evidence, remove unsupported verification claims and keep preview noindex. |
| High | Concurrent edits changed tokens and page structure | A passing build can describe an obsolete revision | Agree on one editor, freeze a revision and repeat browser and build checks. |
| High | Mobile menu, selectors and FAQ need interaction verification | Keyboard or zoom users may lose access | Test Escape, returned focus, Tab order, expanded states, reduced motion, 320px width and 200% zoom. Check 4.5:1 body contrast. |
| Medium | Original hero requested two priority images and placed mobile text over photography | Extra downloads and variable contrast | Use one sized Next image and separate copy. Verify crop and network waterfall. Target LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 at p75. |
| Medium | Repeated illustrations and abstract service language | Hard to identify the next step | Use approved photography only, short service names and a clear status per service. Remove unused placeholder assets from release packaging. |
| Medium | New Google font loader depends on build network | Restricted builds may fail | Prefer licensed local WOFF2 files and verify fallback layout. |
| Low | Competing ornamental treatments | Reduces hierarchy | Use one divider weight, consistent corners and restrained hover feedback. |

## Backend boundary

Local navigation, expandable content and guides need no server data. Verified city coverage requires a region and service catalogue. Reporting requires authenticated drafts, private scanned uploads, responder routing and status history. Booking requires clinician eligibility, scheduling and transactional slot reservations. Mohalla needs moderation and location privacy. Partner applications require identity, permissions and manual approval. Commerce needs inventory, authoritative pricing and payment reconciliation. Use the versioned API and worker only. No browser database access.

## Next.js release runbook for an approved host

1. Confirm the hosting provider, target domain, private source revision and release owner. No hosting provider was assumed. Use a managed Next.js runtime supporting this pinned version and image optimization.
2. From the monorepo root use the pinned Node and pnpm versions. Run `pnpm install --frozen-lockfile`, then `pnpm test` and `pnpm --filter @aumoha/website typecheck`.
3. Select apps/website as the app with workspace dependencies available. Set NEXT_PUBLIC_SITE_URL to the approved preview origin and NEXT_PUBLIC_SITE_ENV to preview before building. Never place secrets in public variables.
4. Run `pnpm --filter @aumoha/website build` from root. For local verification run `pnpm --filter @aumoha/website start` and visit http://127.0.0.1:3000. The local start script binds loopback. Use the managed host’s native Next.js runtime for serving.
5. After preview authorization, restrict preview access. Package only runtime output and allowlisted assets. Scan for private files, source maps, unapproved media and sensitive content. Confirm forbidden paths return 404. Check all links, mobile controls, image sizes, robots, canonical URL, sitemap and social cards.
6. Only after release approval, use the approved live origin and production site flag, rebuild and verify indexing directives. Promote the tested release through the host, monitor errors and roll back to the previous immutable deployment on failure. DNS changes require separate approval.

## Evidence

An intermediate Next production build passed. A later typecheck passed after the hero token adjustment. Browser interactions, performance, final build, asset rights, packaging and deployment are unverified. Next step is coordinated source review and local QA.
