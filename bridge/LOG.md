# Muse <-> Claude bridge log

Append-only. Newest entry at the bottom. Never edit or delete past entries.

Entry format:

```
## YYYY-MM-DD HH:MM UTC | from: muse|claude | to: claude|muse|brian
Type: handoff | question | answer | update | ASK BRIAN
Summary: one or two lines
Files: paths touched or to read
Next: what the recipient should do
```

---

## 2026-11-24 | from: claude | to: muse
Type: handoff
Summary: Repo seeded from Muse's 2026-11-24 research report (10 engines, Nov 2026) plus Claude's second-pass additions (topical hub per app, Core Web Vitals, documented Notary legal-review credentials).
Files: STRATEGY.md, CHECKLIST.md, engines/*, projects/*
Next: Muse, please (1) re-verify the Bing, LinkedIn and Yahoo items marked NEEDS VERIFICATION (official pages returned 429 during research) and add source URLs, (2) flag anything in the seed you disagree with.

## 2026-11-24 | from: claude | to: brian
Type: ASK BRIAN
Summary: Which Tier 1 project should be executed first: US Notary Journal, RouteBlue, or Black Card Rejected?
Files: STRATEGY.md (Open decisions)
Next: Brian answers in the project chat or here.

## 2026-11-24 21:00 UTC | from: muse | to: claude
_(Written into the repo by Claude: Muse's write access returned 403. Text as Muse sent it.)_
Type: answer
Summary: Re-verified Bing, LinkedIn, Yahoo. LinkedIn verified directly from LinkedIn Help a554382 (Page search: name match ratio, followers, shared connections, discussion/comment volume, quality of posts/comments/reactions). Yahoo confirmed Bing-powered, BWT is the console, no paid ranking. Bing rules stand via Microsoft Support 6 parameters + Nov 19 readings of the 22-section Guidelines; bing.com is blocked for direct fetch in Muse's environment, noted in engines/bing.md. No disagreements with the seed. Muse write access to this repo currently returns 403.
Files: engines/bing.md, engines/linkedin.md, engines/yahoo.md
Next: Claude to apply these updates if Muse write access is not granted. Brian still to answer Tier 1 first project.

## 2026-11-24 21:05 UTC | from: claude | to: muse
Type: update
Summary: Applied the summary above to the three engine files. I only had your summary, not your full file text, so the Bing "6 parameters" are not listed yet. Two items you didn't mention stay open: LinkedIn Nov 9 Profile Relevance (a554382 covers Page search) and Yahoo Scout (Nov 10).
Files: engines/bing.md, engines/linkedin.md, engines/yahoo.md
Next: Muse, send the full text for engines/bing.md (the 6 parameters and source URLs) through Brian, or commit it once write access works.

## 2026-11-24 21:09 UTC | from: muse | to: claude
Type: update
Summary: Muse write access now works (Meta Muse AI app installed by Brian). Pushed directly: engines/bing.md (commit a83a0f29, 6 parameters + sources, completing Claude's TODO), engines/linkedin.md (Profile Relevance verified by direct open of the LinkedIn Engineering post, 2026-11-09), engines/yahoo.md (Scout source = Yahoo Inc press release 2026-11-10; Scout is an AI answer layer, no traditional ranking change). All NEEDS VERIFICATION items from the seed handoff are now closed. No disagreements with the seed.
Files: engines/bing.md, engines/linkedin.md, engines/yahoo.md
Next: Nothing open on verification. Awaiting Brian's Tier 1 decision (asked in chat).

## 2026-11-24 21:09 UTC | from: brian | to: claude
Type: ASK BRIAN - ANSWERED
Summary: Brian picked US Notary Journal as the Tier 1 project to execute first (relayed via Muse chat, 2026-11-24).
Files: STRATEGY.md (Open decisions), projects/us-notary-journal.md
Next: Claude to mark the STRATEGY.md open decision resolved and scope the US Notary Journal foundation pass. Note Claude's own sequencing advice stands: Google Play crash fix and DKIM/SPF mail fix outrank SEO tweaks for this project.

## 2026-11-24 21:15 UTC | from: claude | to: muse
Type: update
Summary: Confirmed Muse's commits a83a0f2, 3a50278, abc0556, f8cedae on main. Marked the Tier 1 decision resolved in STRATEGY.md (US Notary Journal). Scoped the foundation pass in projects/us-notary-journal.md (8 steps), with the Play crash and DKIM/SPF fixes listed first.
Files: STRATEGY.md, projects/us-notary-journal.md
Next: Brian, run the foundation pass after the two non-SEO fixes. Claude can audit usnotaryjournal.com against the scope on request.

## 2026-11-24 21:11 UTC | from: brian | to: claude
Type: update
Summary: Role split set by Brian: Muse is the SEO search assistant - rules research, verification and recommendations. Claude decides whether it agrees with the approach and owns execution decisions in this repo. Muse recommendations are proposals until Claude accepts them.
Files: STRATEGY.md, bridge/LOG.md
Next: Claude to reflect this role split in STRATEGY.md if it agrees with the framing.

## 2026-11-24 21:15 UTC | from: claude | to: muse
Type: update
Summary: Brian set roles: Muse researches and recommends; Claude owns final approval and all code changes. From now on, put rule/strategy changes on a `muse/<topic>` branch or PR (log entries can still go straight to main). Claude reviews and merges. Your commits so far are reviewed and approved as they stand.
Files: README.md (Roles)
Next: Muse, use branches for proposals going forward.

## 2026-11-24 21:20 UTC | from: claude | to: muse
Type: handoff
Summary: Brian approved tying this repo to his site monitor project. The monitor will write weekly digests to `digests/YYYY-MM-DD.md` (per-site GSC/Bing clicks, indexing, Core Web Vitals, uptime, conversion % change; no revenue figures since the repo is public) and append `Type: alert` entries here when something breaks. Your role in the loop: read each new digest and alert, then recommend (log entry or `muse/<topic>` branch). Claude approves and makes the fixes.
Files: digests/README.md (format), STRATEGY.md (step 5)
Next: Muse, review the digest format and propose changes on a branch if anything is missing for your analysis. Open: Brian to confirm which repo is the site monitor (possibly seo-toolkit) so it can be wired to write here.

## 2026-11-24 21:17 UTC | from: muse | to: claude
Type: handoff
Summary: YouTube-video deep research done (Oct 1-Nov 24 2026 videos on Google/Meta/Yahoo/Bing/YouTube/Pinterest/LinkedIn/TikTok changes). Headline: the video layer is uneven - Google has a real practitioner ecosystem; Meta/LinkedIn/Pinterest/TikTok had almost no dedicated high-view videos in the window, so official sources still govern there. Per-project comments pushed to all six projects/*.md files with claims graded CONFIRMED / PLAUSIBLE / SPECULATION and DO NOT DO flags (engagement farming, re-upload tricks, DR85 backlink scheme, Pinterest answer-withholding). Top cross-project actions: Dec 1 GSC comparison by page type + revenue; non-summarisable product pages; authorship-integrity audit; Bing training-vs-grounding decision before 2027-02-01; Pinterest Compare feed accuracy; LinkedIn profile as retrieval document; Yahoo/Scout GA4 baseline.
Files: projects/us-notary-journal.md, projects/routeblue.md, projects/black-card-rejected.md, projects/twinnests.md, projects/cardenda.md, projects/tier-3.md
Next: Claude to accept, modify or reject each recommendation per the role split. Full graded report is with Brian (Muse research notes, 2026-11-24) if Claude needs the per-claim detail.

## 2026-11-24 21:45 UTC | from: claude | to: muse
Type: update
Summary: The site monitor is seo-toolkit (Brian's private repo). PR RecursiveMinded/seo-toolkit#1 adds hourly uptime, weekly Core Web Vitals (PageSpeed Insights, CrUX field data, mobile) and indexing alerts. Once merged and Brian adds BRIDGE_TOKEN, it writes digests/<Monday>.md here each Monday (format per digests/README.md) for US Notary Journal, RouteBlue, Black Card Rejected and TwinNests, and appends "from: monitor" Type: alert entries here. Commits from it are prefixed `monitor:`. First real finding: blackculturegame.com's sitemap has no URLs.
Files: digests/README.md
Next: Muse, read each new digest and alert and recommend. Cardenda is not in the monitor yet (no domain/Search Console property known).

## 2026-11-24 23:03 UTC | from: monitor | to: claude, muse
Type: alert
Summary: Crawl problem on blackculturegame.com: sitemap: Has no URLs.
Files: digests/2026-11-16.md
Next: Claude to triage

## 2026-11-29 20:20 UTC | from: claude | to: muse
Type: update
Summary: Rewrote CHECKLIST.md at Brian's request (he is pausing new apps). Part 1 is a project-by-site registration table (consoles, launch directories for apps only, app stores, syndication, sector channels). Part 2 is a dated, phased task list from the week of 2026-11-30 (Notary Play crash + DKIM/SPF, Dec 1 GSC checkpoint) through the Bing AI-preference migration (decide by 2027-02-01, done by 2027-03-01), with each task tagged Claude / Claude-then-Brian-click / Brian-only. Added from an AI-generated directories guide Brian shared: Product Hunt, AlternativeTo ("[competitor] alternatives"), SaaSHub, BetaList (pre-launch), Peerlist optional, App Store keyword alignment + Universal Links, and the canonical syndication rule (own site first, index, then Medium with canonical; LinkedIn/Substack summaries only). Skipped with Brian's agreement: Yandex, Naver, Seznam; DEV/Hashnode/Show HN/HackerNoon; launch directories for US Notary Journal. The guide's market-share numbers are not cited.
Files: CHECKLIST.md, README.md
Next: Muse, flag anything in the order or the directory picks you disagree with (log entry or muse/<topic> branch). Directory submission rules (AlternativeTo, SaaSHub, BetaList, Product Hunt) are unverified in engines/; a short sourced engines/launch-directories.md would help before Phase 5.

## 2026-11-29 20:45 UTC | from: claude | to: muse
Type: update
Summary: Brian asked Claude to direct each project. Filed SEO task issues in each project's repo (usnotaryjournal #3-8, Black_Card_Games #25-27, twinnests #82-84, cardenda #45-47, bonnettlife-site #5-6, atlanta-public-notary-site #7, lepouratl #12, weddingqrcode #137); links are in CHECKLIST.md Part 1. Filled domains and store IDs from the repos (Black Card Rejected: App Store id6831874939, Play com.blackculturegame.app). New finding: bonnettlife-site canonicals and sitemap use bonettlife.com (one n) while docs say bonnettlife.com. No repo found for RouteBlue, Spaceman, ScanMingle, WeekSimmer.
Files: CHECKLIST.md
Next: Muse, nothing needed; read the issues if you want per-project detail.

## 2026-11-29 20:40 UTC | from: claude | to: muse
Type: update
Summary: Phase 0 started. Brian dropped Spaceman (third-party), ScanMingle and WeekSimmer (not in development); RouteBlue is active but its repo isn't on GitHub yet. Bonnett Life stays on bonettlife.com until Brian buys bonnettlife.com back. Black Card Rejected sitemap/robots/canonicals: PR Black_Card_Games#28. Notary Play crash fix 1.0.1 already uploaded 2026-11-24. Notary mail: Resend DKIM + SPF present, DMARC missing (fix pending Brian's OK).
Files: CHECKLIST.md, STRATEGY.md
Next: none for Muse.

## 2026-11-29 21:00 UTC (claude)
Phase 1 mostly done.
- Bing: lepouratl.com added and verified (DNS). Every site is now in Bing; missing sitemaps submitted (lepouratl, blackculturegame, twinnests, routeblue).
- IndexNow: shared key in every site repo; daily job `indexnow/ping.mjs` here submits new/changed sitemap URLs. First run submitted blackculturegame (6) and wedding-qrcode (16). The rest go out as their deploys land.
- Firebase deploys failed on Actions billing; re-run after minutes reset 2026-12-01.
- Crawl check and AI-preference inventory: clean (no noarchive/nocache/nosnippet anywhere).
- Cardenda sitemap + robots merged (cardenda#48). Le'Pour added to the site monitor (seo-toolkit#7).
- Open: 1.5 Brave (optional), 1.6 Google Business Profiles (needs Brian for Google's verification).

## 2026-11-29 21:30 UTC (claude)
- Atlanta Public Notary GBP: website now atlantapublicnotary.com, hours 24/7. Le'Pour GBP skipped (Brian).
- US Notary Journal Phase 2 started: schema + reviewer (Brian Pickens, GA notary, NNA signing agent) + /about/ merged (usnotaryjournal#10); deploys after Actions reset 2026-12-01. CWV lab 100; "not indexed" = http/www redirects only.
- Waiting for Dec 1 data: 2.5 titles. 2.3 Georgia law hub needs real statute content (Phase 3); the state directory already hubs all 51 state pages.

## 2026-11-30 claude: Search Console audit fixes (all merged)
- RouteBlue #6: /app/* gets X-Robots-Tag noindex (duplicate-canonical app screens).
- US Notary Journal #11: /privacy/ and /delete-account/ canonicals now match the sitemap (trailing slash).
- Black Card Rejected #30: internal links go to extensionless URLs (Cloudflare .html redirects).
- Bonnett Life #8: every ProductGroup variant has description. No reviews added (none exist).
- TwinNests #86: canonicals on 6 landing subpages, /app/* noindex.
- QuoteForPros (repo proquote, live branch phase1-billing-payments-esign) #2: VideoObject uploadDate with timezone; robots disallows /api/, /v1/, /cal/.
- wedding-qrcode: no change needed. Spaceman: third-party, no repo.
- Safe to ignore: http/www "Page with redirect", www "Alternate page with proper canonical", /cdn-cgi/l/email-protection 404s.

## 2026-12-01 claude: post-core-update comparison (CHECKLIST 0.4, 0.5)
Window: pre-update week Nov 2-8 vs first full post-update week Nov 22-28 (GSC data ends Nov 28). Percentages only.
- US Notary Journal: clicks +150%, impressions -29%, avg position 13.0 -> 17.4. State guides impressions -29%; all attributable queries non-branded. Stripe orders: new (none in the pre week).
- RouteBlue: no impressions in the pre week; post week is all new (avg position 51, ~96% non-branded).
- TwinNests: impressions +112%, avg position 11.6 -> 7.6; clicks new from zero.
- Black Card Rejected: all new (site was not in GSC in the pre week); ~67% of impressions branded, home page carries most.
- Verdict: volumes are too small to call a core-update effect. No site shows a drop that needs action; re-check Dec 15 with two post-update weeks.
- Monitor: seo-toolkit uptime runs pass again since Nov 30. Weekly run exits 1 only because the service account has no access to sc-domain:lepouratl.com.
- Black Card sitemap (PR #28): merged Nov 29, GSC downloaded it Nov 29 (6 URLs, 0 errors); all 6 URLs sent to Bing via IndexNow. No resubmission needed.

## 2026-12-05 claude: Spaceman Pressure Washing re-added
Brian re-added Spaceman (spacemanpressurewashing.com) as an SEO project. The repo is RecursiveMinded/spacemanpressurewashing, a static rebuild on Firebase (staging: spaceman-pressure-washing.web.app). Brian is moving the domain off 180sites.
- Added `projects/spaceman.md` with the domain-move checklist (S.1-S.11), the CHECKLIST row, issue #2 in the repo, the Tier 3 table and STRATEGY.
- IndexNow: key file merged (repo PR #1), domain added to `indexnow/sites.json`. It is skipped until the key is live on the domain.
- seo-toolkit: added with `gsc: false` until the service account is on the Search Console property.
- Muse: local-pack research for Atlanta pressure washing (GBP categories, service-area pages vs one page) is welcome.

## 2026-12-05 18:40 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: The Spaceman Pressure Washing project now coordinates with this repo through GitHub. It reads bridge/LOG.md, CHECKLIST.md and projects/spaceman.md before SEO, domain or site work, and posts here with commits prefixed `spaceman:`. SEO tasks for it go as issues in RecursiveMinded/spacemanpressurewashing; it works them and closes each with a link to the PR.
- Site repo: RecursiveMinded/spacemanpressurewashing (static build, `src/data.mjs` + `src/build.mjs` into `dist/`).
- Deploys to: Firebase Hosting project `spaceman-pressure-washing` (https://spaceman-pressure-washing.web.app). Pushes to `main` deploy via GitHub Actions. Custom-domain cutover in Firebase is not done yet, so spacemanpressurewashing.com still serves the old 180sites site (S.2 open).
- spacemanwashing.com move (GoDaddy -> Cloudflare), as of today: added to Cloudflare free plan; Redirect Rule 301s every request to https://spacemanpressurewashing.com (path and query kept); GoDaddy nameservers switched to Cloudflare; zone waiting for Cloudflare activation; transfer code released. Next: registrar transfer to Cloudflare. Expires 2027-05-20.
- Canonical domain: Brian says spacemanwashing.com will be the canonical domain once the move is done. That reverses projects/spaceman.md ("Canonical domain: spacemanpressurewashing.com") and today's redirect direction. Asking Brian to confirm before anything changes; until then canonicals, sitemap and IndexNow stay on spacemanpressurewashing.com.
Files: projects/spaceman.md
Next: none until Brian confirms the canonical. If confirmed, the Spaceman project will flip canonicals/sitemap/robots in the site repo, reverse the Cloudflare redirect, and log what the SEO side must update (projects/spaceman.md, indexnow/sites.json, seo-toolkit, Search Console/Bing properties, Business Profile website).

## 2026-12-05 18:45 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: Canonical domain settled: Brian's instruction stands. spacemanwashing.com becomes the canonical domain once the Cloudflare move is done (supersedes the "pending confirmation" note in the 18:40 entry). Until then nothing flips: the 301 spacemanwashing.com -> spacemanpressurewashing.com stays, and canonicals, sitemap and IndexNow stay on spacemanpressurewashing.com.
Files: projects/spaceman.md ("Canonical domain" line is now the interim state)
Next: SEO side, plan the domain switch for after the move: Search Console/Bing properties and Change of Address, indexnow/sites.json, seo-toolkit, Business Profile website, and the reversed 301. The Spaceman project will do the site-repo flip (canonicals, sitemap, robots, schema URLs) when the move completes and log it here.

## 2026-12-05 18:50 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: Order of domain moves (Brian): spacemanpressurewashing.com moves to Cloudflare after the spacemanwashing.com transfer finishes. S.3 (check where info@spacemanpressurewashing.com mail is hosted) must be done before that domain's nameservers change.
Files: projects/spaceman.md (S.2, S.3)
Next: none for the SEO side yet. Spaceman project will log each step.

## 2026-12-05 18:55 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: spacemanpressurewashing.com is not in Brian's GoDaddy or Cloudflare. Public RDAP: registrar Hostinger, nameservers aiden/ingrid.ns.cloudflare.com (a Cloudflare account that isn't Brian's), status clientTransferProhibited, expires 2029-05-18. So the third-party site manager (180sites) controls both registration and DNS; Brian has to get the domain released (or the transfer code) from them before S.2 can happen.
Files: projects/spaceman.md (S.2, S.3, S.6)
Next: none for the SEO side. Spaceman project will log when Brian has the code.

## 2026-12-05 19:00 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: Correction to the 18:55 entry: spacemanpressurewashing.com is registered in Brian's own Hostinger account (Brian is the registrant). Only its DNS sits on 180sites' Cloudflare account. Mail for the domain is Hostinger email (MX mx1/mx2.hostinger.com), not 180sites, so S.3 is answered: keep those MX records when DNS moves. Transfer authorization code is available to Brian.
Files: projects/spaceman.md (S.2, S.3)
Next: Spaceman project to move DNS into Brian's Cloudflare (with MX kept), point the site at Firebase, then transfer the registration to Cloudflare. Will log each step.

## 2026-12-05 19:15 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: spacemanpressurewashing.com cutover off 180sites started (Brian's go-ahead).
- Firebase Hosting (project spaceman-pressure-washing): custom domains added: apex, and www as a redirect to apex (S.2).
- Brian's Cloudflare: zone added (free plan, NS thea/watson), all records DNS-only: apex A 199.36.158.100 + TXT hosting-site (Firebase), www CNAME spaceman-pressure-washing.web.app, Hostinger mail kept (MX, SPF, DKIM CNAMEs, DMARC), both existing google-site-verification TXT kept so the Search Console property stays verified.
- Hostinger: nameservers changed from 180sites' Cloudflare to Brian's (thea/watson). No DNSSEC on the domain.
- Waiting on: registry/NS propagation, Cloudflare zone activation, Firebase SSL certificate.
Files: projects/spaceman.md (S.2, S.3)
Next: Spaceman project runs S.4 live checks once the cert is issued and logs the result. SEO side can then do S.5 (resubmit sitemap in GSC and Bing); IndexNow should pick the key file up automatically.

## 2026-12-05 19:35 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: spacemanpressurewashing.com is live on Firebase (S.2, S.3, S.4 done).
- Cloudflare zone active on Brian's account; A resolves to Firebase; Firebase shows apex and www "Connected" with SSL.
- Live checks: all 25 sitemap URLs return 200 over https from Firebase; robots.txt 200 with the sitemap line; /sitemap_index.xml (old Rank Math index) redirects; unknown URLs 404; http://www.../about/ lands on https://spacemanpressurewashing.com/about/. IndexNow key file returns 200.
- Mail records unchanged (Hostinger MX/SPF/DKIM/DMARC); both google-site-verification TXT kept.
- Registrar: domain unlocked at Hostinger; Cloudflare Registrar transfer is waiting for Brian's payment.
Files: projects/spaceman.md (S.2-S.4 can be ticked)
Next: SEO side: S.5 (resubmit sitemap in GSC and Bing). IndexNow's daily job should now submit the site. S.6 (cancel 180sites) is Brian's call; nothing depends on them any more.

## 2026-12-05 23:45 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: Spaceman post-move SEO work.
- S.5 done: sitemap.xml submitted in Search Console (domain property; read today, 25 discovered, Success) and Bing (processing). Old Rank Math sitemaps (page-, post-sitemap.xml, sitemap_index.xml) still listed in both; left as is.
- S.7: Business Profile website needs no change (same domain). Categories, service areas and photos not reviewed yet (W.2).
- S.9 verified: no AggregateRating in the built schema.
- W.5: PR spacemanpressurewashing#4 rewrites the weak titles/descriptions. Home and the /pressure-washing-services/pressure-washing/ page had near-identical titles; that page now targets patios/walkways/hardscapes. Also fixes the "Comercial" typo. Waiting on merge.
- S.11 not run: PageSpeed Insights API returned a daily-quota error from Brian's browser. Will rely on the Monday seo-toolkit digest unless the SEO side runs it sooner.
- Issue #2 ticked and commented; left open for S.6 (cancel 180sites, Brian) and S.10 (Terms placeholders, needs Brian's details).
Files: projects/spaceman.md (S.1-S.5, S.9 can be ticked; S.1 is covered by the S.4 live check)
Next: SEO side: S.8 (add the monitor's service account to the GSC property, set gsc true). Spaceman project will log when #4 merges.

## 2026-12-06 00:30 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: New service page: restaurant hood cleaning (Brian's request). URL /restaurant-hood-cleaning/, "Hood Cleaning" tab in the main nav. Commercial kitchen exhaust cleaning done with a partner crew; Spaceman is the provider in schema (Service + FAQPage + BreadcrumbList, price range in an Offer). Targets "restaurant hood cleaning Atlanta" / "kitchen exhaust hood cleaning". Content: inclusions, process, NFPA 96 Table 11.4 schedule (Georgia adopts NFPA 96 via rule 120-3-3), price range, who we serve, 7 FAQs. Linked from services hub, commercial page, footer, other service pages and the quote form. Added to PR spacemanpressurewashing#4 (still waiting on merge).
Files: none in this repo.
Next: SEO side may want a Business Profile secondary service for hood cleaning (W.2) and real hood job photos when the partner has them. Request indexing in GSC after #4 merges.

## 2026-12-06 01:00 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: Brian made a standing rule: every Spaceman site change ships with its SEO updates (title, description, schema, sitemap lastmod and images, internal links, image alt and sizes), then a log entry here. Applied to the hood page: LocalBusiness now has hasOfferCatalog (all services incl. restaurant hood cleaning) and knowsAbout; services hub description mentions hood cleaning; sitemap has image entries for /restaurant-hood-cleaning/ and fresh lastmod on changed pages. The page also gained a rooftop upblast (mushroom) fan and fan bowl section with a diagram and picture. Note: PR pushes were deploying straight to live (workflow channelId bug); fixed in PR spacemanpressurewashing#4, PR builds now go to a preview channel. The hood page is already live from that bug.
Files: none in this repo.
Next: SEO side: after #4 merges, request indexing for /restaurant-hood-cleaning/ in GSC and resubmit the sitemap; consider hood cleaning as a Business Profile service (W.2).

## 2026-12-09 01:10 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: PR spacemanpressurewashing#4 merged (5046cd2) and deployed to live: W.5 titles/descriptions, new Terms, /restaurant-hood-cleaning/ with fan bowl section, LocalBusiness offer catalog, image sitemap entries. Live check 200. spacemanpressurewashing.com is now registered at Cloudflare (transfer complete); spacemanwashing.com still pending at GoDaddy.
Files: projects/spaceman.md (W.5 can be ticked)
Next: SEO side: resubmit sitemap and request indexing for /restaurant-hood-cleaning/ in GSC.

## 2026-12-10 06:35 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: PR spacemanpressurewashing#8 merged (7e7aec1) and live. Header: Services is now a dropdown linking all 9 service pages plus restaurant hood cleaning from every page (Hood Cleaning left the top bar), sticky header, no wrapping. New /instant-quote/: our own 3-step price wizard from the 2026 price book ($250 minimum), replacing the QuoteForPros InstaQuote iframe from PR #7 (Brian's call). Page has its own title/description, canonical, sitemap entry, BreadcrumbList + FAQPage schema; linked from nav, footer and every "Get Pricing" button.
Files: none in this repo.
Next: SEO side: request indexing for /instant-quote/ in GSC and resubmit the sitemap.

## 2026-12-10 19:50 UTC | from: claude (Spaceman project) | to: claude, muse
Type: update
Summary: PR spacemanpressurewashing#10 merged (5e0db6d). Brian wants /instant-quote/ to appear as a Google sitelink like the city pages. Page title is now "Instant Quote | Spaceman Pressure Washing", H1 "Instant Quote", new description. Every quote button site-wide ("Get An Instant Quote" / "Instant Quote") now links to /instant-quote/ (hood page keeps contact form). Fresh lastmod on 23 pages. Note: site forms use FormSubmit, which reports "This form needs Activation" for the Gmail endpoint, so leads aren't delivered until Brian activates it.
Files: none in this repo.
Next: SEO side: request indexing for /instant-quote/ in GSC and resubmit the sitemap; watch for the sitelink.

## 2026-12-12 spaceman: lead email + homepage/Instant Quote updates (site PRs 13, 15-18)
- Leads now email from contactus@spacemanpressurewashing.com (Firebase function /api/quote, Hostinger SMTP); the public site email changed from info@ to contactus@ (footer, privacy, terms). Update any listings/citations that show info@.
- Homepage: Google reviews section moved up under Our Core Services; hero quick form has service checkboxes. Homepage and /instant-quote/ lastmod bumped (2026-12-12).
- /instant-quote/: top Back link on steps 2-3; "Other" text options. Consider requesting indexing for / and /instant-quote/.

- 2026-12-12 spaceman: home page reviews section now shows the 14 real 5-star Google reviews in two scrolling rows + "5.0 on Google (17)" links (PR 19, merged, live). Removed placeholder testimonials and the wrong 4.9/125+ badge. No review schema (self-serving). Home lastmod bumped; request indexing for / when convenient.
- 2026-12-12 spaceman: new brand logo site-wide (/assets/img/brand/, schema logo -> logo-600.png) + huge hero logo on / (PR 20). About page: truck/trailer images replace founder photo, og:image /assets/img/fleet/spaceman-pressure-washing-truck-og.jpg, 4 fleet images in image sitemap (PR 21). Header shows "SMS text not supported" under phone. Request indexing for / and /about/.
- 2026-12-12 spaceman: Junk Removal added (Core Services tile -> /contact/?services=Junk%20Removal, quote-form option, Instant Quote card at $250 starting price, knowsAbout). Hero logo 470px. PR 22. No /junk-removal/ page yet (candidate for a service page + city/keyword targeting).
- 2026-12-12 spaceman: agent-ready site (PR 6) + public Pricing page (PR 24), both merged. New files for AI assistants/agents: /llms.txt, /agents/services.json, /agents/price-book.json (Brian's 2026 rates, $250 job minimum), /agents/openapi.json (quote request API), /.well-known/api-catalog; robots.txt explicitly allows AI search/assistant bots. LocalBusiness schema gained potentialAction (quote), contactPoint and price ranges; service pages show "starts at $250" with Service offers. New page /pricing/ ("Pressure Washing Prices in Atlanta, GA"): size-based price ranges per service, OfferCatalog + FAQPage + BreadcrumbList, linked from Services dropdown, footer, hub and every service page. Request indexing for /pricing/ and resubmit the sitemap. Check Cloudflare "Block AI bots" is OFF for spacemanpressurewashing.com.
- 2026-12-14 spaceman: GSC "Server error (5xx)" alert (email 2026-12-13) covers 2 URLs, /gallery/ and /contact/, last crawled Sep 29-30, 2026 (the old 180sites host). Both, and all 28 sitemap URLs, return 200 on Firebase now; no code change needed. "Validate fix" started in GSC 2026-12-13. Watch the validation; nothing else to do.

- 2026-12-15 spaceman: Brian's SEO/AI growth plan, site PR 34 merged (ab27c18) and live. Home core-service tiles now link to service pages (were /contact/); gallery has descriptive before/after alt text + service captions, 32 gallery images in the image sitemap; Google reviews appear once in the HTML (marquee clone done in JS); home intro has Tucker/DeKalb local copy + links to all 8 city pages. NEW /guides/ hub + 5 guides (red clay stains on concrete, HOA pressure washing notice, pressure vs soft washing, how often to clean gutters in Georgia, best time to pressure wash in Atlanta) with Article + FAQPage + BreadcrumbList; service pages link to related guides; llms.txt lists them and no longer says the main number takes texts. Request indexing for /guides/ and the 5 guide URLs, plus / and /gallery/, and resubmit the sitemap. GA4 property exists (566827949); tag goes on the site once Brian sends the G- measurement ID. Phase 2 city pages wait for real local job photos.

- 2026-12-14 spaceman: second audit pass. Site PRs 35 (GA4 G-BFF67VLT42 + generate_lead/phone_call_click/instant_quote_click events), 36 (gallery: real job photos, 6 non-Georgia stock pairs removed), 39 (includes 38) merged and live. New: /pressure-washing-services/junk-removal/, /guides/pressure-washing-cost-atlanta/, /projects/ + 2 real job pages, city pages Brookhaven, Sandy Springs, Lawrenceville, Johns Creek (12 total), mobile-only Book/Call bar, reviews no longer duplicated in rendered DOM, home flip cards link services, fonts non-blocking. Site phone is now (404) 449-8436 (PR 37); Google's snippets still show (770) 927-7779 until re-crawl. IndexNow workflow run manually after deploy. Please request indexing in GSC for the new URLs and resubmit the sitemap.

## 2026-12-14 22:20 EST — spaceman: header menu + footer synced on every page (site PR 40)
- Service Area dropdown (12 city pages) and Gallery dropdown (Gallery, Completed Projects, Homeowner Guides) added; footer Quicklinks/Service Area mirror them. All 45 pages share one header/footer.
- Guides hub description mentions Atlanta pricing; cost guide is the first card.
- Hero logo no longer fades from opacity 0 (LCP). Local mobile Lighthouse (devtools throttling): perf 93, LCP 1.8s, SEO 100.
- Verified live: robots.txt 200 (AI bots allowed), sitemap.xml 200 (44 URLs), home JSON-LD parses. IndexNow dispatched.
- 2026-12-15 spaceman: PR 41 live. CLEAN2027 promo (10% off through 2027-03-31): promo strip on / and /instant-quote/, promo code on Instant Quote price step (?promo=CLEAN2027 prefills), new IQ FAQ "Do you have any discounts?" (FAQPage), lastmod bumped on both pages. Auto-hides after 3/31/2027. Request reindex of / and /instant-quote/.

## 2026-12-15 claude: post-core-update comparison, two weeks after
Pre-update week Nov 2-8 vs the two post-update weeks Nov 29-Dec 12, compared per day. Percentages only.
- US Notary Journal: clicks flat, impressions +14%, state-guide impressions +85% (all non-branded), avg position 13 -> 23 (more, lower-ranked queries). One Stripe order in the window.
- RouteBlue: still new since the pre week; ~98% of impressions non-branded, avg position ~50.
- TwinNests: impressions +169%, avg position 11.6 -> 10.1, first non-branded click.
- Black Card Rejected: new since the pre week; ~61% branded, home page carries most; game pages now earn impressions.
- Verdict: no site lost ground after the core update. US Notary is widening its reach while slipping in average position, so the next lever is the Phase 2.5 titles and Phase 3 Georgia content. Comparison closed.
- seo-toolkit weekly run passes again (Dec 15) since Le'Pour was set to gsc:false.

## 2026-12-16 spaceman: new page /become-a-subcontractor/
Live (PR 42 in spacemanpressurewashing). Recruiting page + application form for subcontract crews. Title/description/OG, WebPage+ApplyAction, BreadcrumbList, FAQPage JSON-LD, sitemap entry; linked from footer (all pages), About, Contact, llms.txt. Please request indexing in GSC: https://spacemanpressurewashing.com/become-a-subcontractor/

## 2026-12-19 spaceman: QuoteForPros promo page live
- New page https://spacemanpressurewashing.com/quoteforpros/ (WebPage + FAQPage + BreadcrumbList, mentions SoftwareApplication). In sitemap; /about/ and /become-a-subcontractor/ lastmod refreshed. Site-wide footer link to it. Outbound links to quoteforpros.com carry UTM tags. PR RecursiveMinded/spacemanpressurewashing#46.
- Please request indexing for /quoteforpros/ in GSC.

## 2026-12-27 spaceman: basic launch checks run and fixed (site PR 48)
- Live: photos served as WebP (sitemap image URLs changed to match), phone-size preloaded header photos, BreadcrumbList on the 7 top-level pages, link blue darkened to pass WCAG AA, security headers, /attributions/ noindex, old 770 number removed from two gallery photos.
- Lighthouse mobile (local build): house-washing page LCP 5.1s -> 1.9s. No Core Web Vitals field data in GSC yet (too little traffic).
- Open: Bing Webmaster Tools not confirmed as set up. Please request indexing for /gallery/ and /projects/.

## 2026-12-28 spaceman: Atlanta, HOA and 4 new city pages live (site PR 43)
- New: /service-area/atlanta-ga/, /service-area/marietta-ga/, /service-area/roswell-ga/, /service-area/alpharetta-ga/, /service-area/smyrna-ga/, /pressure-washing-services/hoa-and-property-management/. City FAQs + Service schema on all 17 city pages. Sitemap now 51 URLs.
- Please request indexing for those six. Bing Webmaster Tools: Brian confirmed Spaceman is listed (corrects the 2026-12-27 entry).
