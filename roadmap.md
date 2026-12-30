# Roadmap

## Co-founders video (Dec 30, 2026)
- [x] Add the supplied YouTube video above the leadership biographies with the exact requested tagline
- [x] Check desktop/tablet/mobile presentation, YouTube play control, and build health

## Home page LCP (Dec 30, 2026)
- [x] Confirm worst-page LCP: home page p75 3,820 ms from 413 readings
- [x] Reduce the hero image transfer and defer off-screen section rendering without changing content
- [x] Compare desktop/mobile cold loads and check navigation, inquiry access, and build health; three-run median LCP improved 3,200→3,040 ms desktop and 3,120→3,016 ms mobile under 4× CPU / throttled network (preview measurements, not field results)
- [ ] Publish and collect fresh real-visitor LCP readings (waits on publication and new visits)

## Leadership update (Dec 30, 2026)
- [x] Update Micah to Co-Founder and CEO and expand her biography from established background
- [x] Draft Yogesh's Co-Founder and CTO profile from his public professional sources
- [x] Confirm researched Yogesh profile identity (confirmed by Micah)
- [x] Verify leadership page, search, Knowledge Assistant corpus, and build health

## AI Governance inquiry journey (Dec 11, 2026)
- [x] Clarify buyer triggers, concrete deliverables, founder-led next steps, and Sprint links
- [x] Place the governance inquiry ahead of the self-assessment and other services
- [x] Verify desktop/mobile layout, Sprint navigation, and a saved test inquiry; remove only the test record

- [x] Publish site so AI Program Assessment wizard is live on venusaiconsulting.com
- [x] Run a real assessment through the wizard as a visitor (live site)
- [x] Confirm the submission appears in admin risk-assessment list and Service Areas page
- [x] Verify and document how administrators access visitor assessment submissions

## Admin client console (done)
- [x] Client profiles with activity, assessments, inquiries
- [x] AI-drafted proposals, edit, save, email send with history
- [x] Proposals list + dashboard cards

## Meeting follow-ups (Oct)
- [x] Restructure navigation into Services (Implementation, Legal Tech & Tools, Governance, Strategy) + AI Tools
- [x] Remove CCPA/CPRA naming from public-facing tools and templates
- [x] Rename Drafting Assistant -> Contract Builder, Policy Draft Generator -> Policy Builder
- [x] Group the tool directory by skill level
- [x] Add Product Specs review category to Marketing Content Review
- [x] Capture AI competency + legal-advice interest on the contact form
- [ ] Out of scope here: paywall/trial + pricing model, Zoho CRM sync, YC platform onboarding, UPL memo (Phil)

## Venus AI transformation refinement
- [x] Remove legacy legal-first positioning from primary discovery paths while preserving useful governance, privacy, contract, and risk content
- [x] Sharpen homepage journey, founder-led differentiation, proof architecture, and CTA consistency
- [x] Refine services, tools, Connect, Insights, pricing, and public AI-tool privacy messaging
- [x] Complete SEO, sitemap, mobile, link, and end-to-end conversion verification

## Site QA fixes (Oct 16)
- [x] Industry pages: removed duplicated deliverables block and second contact form (Financial Services, Healthcare, Legal Services)

## Strategy brief execution (Oct 28)
- [x] Featured offers (AI Deal-Readiness Sprint $4,500 fixed, AI Governance Retainer $2,500/mo) on homepage and Engagement Models page
- [x] Partner program page (/partners) for MSPs, IT/security firms, and consultancies — no internal terms published; footer link added
- [x] public/llms.txt for AI answer engines (services, industries, offers, Shield status, founders)
- [x] High-intent keyword tuning: "AI vendor risk assessment", "AI agent inventory", "healthcare AI governance", "fractional AI CISO" across homepage meta, governance service, healthcare industry, offers section
- [x] Publish so all of the above reach venusaipros.com — publish requested Oct 28
- [x] Email DNS: notify.venusaipros.com verified; published consulting inquiry generated owner-alert and confirmation send events on Dec 11
- [ ] Brief's technical review: full link check, keyboard/contrast, video captions, speed measurements, tool privacy notices, permission testing

## Database performance and run-cost pass (Dec 2026)
- [x] Measure project database/function credit usage and database health
- [x] Inspect slow queries, indexes, table sizes, scheduled work, and application polling
- [x] Stop portal polling while submission results are hidden and refresh on return
- [x] Filter client-history inquiries in the database and bound proposal history reads
- [x] Index recurring newest-first admin queues and verify query plans
- [x] Verify admin/client and portal behavior, build health, and remaining savings limits

## Semrush SEO pass (Nov 2026)
- [x] Retarget page titles/descriptions to Semrush-backed phrases (brand, AI governance consulting, AI readiness/vendor risk assessment)
- [x] Disavow file for spam backlinks saved to Files
- [x] Publish
- [x] Google Search Console: venusaipros.com verified, sitemap submitted
- [x] Link the shared Google Search Console client to this project
- [ ] Add the gateway callback as an authorized redirect URI on the Google OAuth client (waits on user, Google Cloud console)
- [ ] Automatic SEO checks still need a standard Search Console connection shared with the project owner (waits on user)

## Inquiry email verification and tests (Dec 11, 2026)
- [x] Inspect sender status and existing inquiry email triggers
- [x] Correct confirmation branding and remove unsupported response-time wording
- [x] Restore and verify notify.venusaipros.com (active sender confirmed Dec 11)
- [x] Align notification recipient and confirmation reply address to micah@venusaipros.com
- [x] Submit a published consulting inquiry using approved recipient micah@venusaipros.com; confirm saved row and owner-alert/confirmation send events, then remove only the identified test row
- [ ] Confirm owner-alert inbox arrival (waits on Micah; managed email logs confirm sending, not inbox delivery)
- [ ] Check portal inquiry email coverage after recipient is confirmed (portal currently saves inquiries without sending emails)

## Live address consistency (Dec 11, 2026)
- [x] Confirm both domains connect and www redirects to the non-www primary domain
- [x] Align canonical, Open Graph, structured data, sitemap, robots, and AI discovery addresses with the primary domain
- [x] Verify all 27 sitemap pages, robots.txt, and the address regression test in preview
- [ ] Publish the correction to the live site (requires owner publication)

## Home page loading speed (Dec 11, 2026)
- [x] Improve LCP on `/` (p75 5.4 s from 236 real-visitor readings): fonts self-hosted (no third-party stylesheet before first paint), hero still image loads first at high priority, background video starts after page load
- [ ] Publish, then re-read real-visitor LCP/FCP for `/` after a few days of traffic (waits on publish and new visits)

## Google Search Console (Dec 11, 2026)
- [x] venusaipros.com verified for Micah's account, added as a property, sitemap submitted

## Home page interaction speed (Dec 15, 2026)
- [x] Confirm real-visitor worst-page INP and measure desktop/mobile interactions
- [x] Remove expensive first-click menu mounting and narrow path-only navigation subscriptions
- [x] Verify desktop/mobile menu navigation, contact anchor, form validation, pixel-identical starting screenshots, and build health; first mobile open measured 496 ms before / 344 ms after at 4× CPU slowdown
- [ ] Publish and collect fresh real-visitor INP readings (waits on owner publication and new visits)

## Venus Shield document hub (Dec 24, 2026)
- [x] Add a top-level Venus Shield tab and role-focused document presentation to the existing page
- [ ] Link the healthcare overview PDF after Micah supplies a corrected copy with current contact details; owner chose to hold the original PDF
- [x] Verify desktop/mobile navigation, prototype PDF download, consulting anchor, search result, and build health

## Venus Shield pilot wording (Dec 25, 2026)
- [x] Replace public alpha wording across pages, inquiry labels, metadata, and discovery summaries; preserve existing inquiry handling and links
- [x] Verify updated desktop/mobile pages, demo PDF loading, inquiry navigation and pilot option, and build health

## 2026 Wrapped LinkedIn carousel (Dec 30, 2026)
- [x] Design and deliver slides: Shield, assessment, tools, partner program and offers, co-founders
- [x] Add the owner-supplied Founders 2.0 Award for Entrepreneurial Excellence slide
