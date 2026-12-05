# Master checklist: where to register, then what to do in order

Rewritten 2026-11-29 by Claude. Brian is pausing new apps, so this covers only the existing projects. Dropped 2026-11-29 (Brian): ScanMingle and WeekSimmer (not in development). Spaceman Pressure Washing re-added 2026-12-05 (Brian); see `projects/spaceman.md`.
Work it top to bottom. Tick boxes here (`[x]`) as items finish; per-project detail stays in `projects/*.md`.

**Who does it**
- **[C]** Claude does it end to end (repo, site code, browser, research).
- **[C→B]** Claude does every step and leaves Brian one click: sign-in, passkey, "Submit/Launch", or a yes on something that can't be undone.
- **[B]** Brian only (his face, voice, accounts or money). Kept to the minimum.

---

## Part 1: Full list of sites to register each project on

✅ = register it. `opt` = optional, do if time allows. `later` = only when the project is promoted out of Tier 3. Blank = skip.

### Search consoles and indexing (every project)

| Project | Domain | Google Search Console | Bing Webmaster Tools (covers Yahoo, DuckDuckGo, Ecosia) | IndexNow key | Brave Search URL submit | Google Business Profile |
|---|---|---|---|---|---|---|
| US Notary Journal | usnotaryjournal.com | ✅ | ✅ | ✅ | opt | |
| RouteBlue | routeblue.app | ✅ | ✅ | ✅ | opt | |
| Black Card Rejected | blackculturegame.com | ✅ | ✅ | ✅ | opt | |
| TwinNests | twinnests.com | ✅ | ✅ | ✅ | opt | |
| Cardenda | cardenda.com | ✅ | ✅ | ✅ | opt | |
| wedding-qrcode.com | wedding-qrcode.com | ✅ | ✅ | ✅ | opt | |
| Atlanta's Public Notary | atlantapublicnotary.com | ✅ | ✅ | ✅ | opt | ✅ (local business) |
| Le'Pour ATL | lepouratl.com | ✅ | ✅ | ✅ | opt | ✅ (local business) |
| Bonnett Life | bonettlife.com now; bonnettlife.com once bought back | ✅ | ✅ | ✅ | opt | |

### Launch directories (apps only) and app stores

US Notary Journal is deliberately left out of launch directories: its wedge is Georgia statute pages, Bing GEO and LinkedIn.
Tier 3 apps get no directory work until promoted (shared infra only).

| Project | Product Hunt | AlternativeTo (+ "[competitor] alternatives") | SaaSHub | BetaList | Peerlist | App Store keywords + Universal Links (AASA) |
|---|---|---|---|---|---|---|
| RouteBlue | ✅ | ✅ as alternative to Skimmer | ✅ | | opt | ✅ com.routeblue.app (assetlinks done; AASA to add) |
| Black Card Rejected | ✅ | ✅ as alternative to similar party/card games | | | opt | ✅ App Store id6831874939, Play com.blackculturegame.app |
| TwinNests | ✅ at launch | ✅ as alternative to co-parenting apps | ✅ | ✅ (pre-launch) | opt | ✅ at store launch (com.twinnests.app) |
| Cardenda | ✅ at launch | ✅ as alternative to card/greeting apps | | ✅ (pre-launch) | opt | ✅ at store launch (com.cardenda.app) |
| US Notary Journal | | | | | | Play crash fix first, then store keywords + Universal Links (com.usnotaryjournal.app, iOS and Android) |

### Content syndication and sector channels

Syndication rule: publish on our own site first, wait until Google has indexed it, then repost the full piece to Medium with the canonical set to our URL. LinkedIn and Substack get a short summary that links back, never the full copy.

| Project | Medium (canonical) | LinkedIn | Substack | Sector channels (from `projects/`) |
|---|---|---|---|---|
| US Notary Journal | opt | ✅ profile + summaries | | Bing GEO, LinkedIn |
| RouteBlue | ✅ | opt | | YouTube demos, Facebook pool-tech groups |
| Black Card Rejected | | | | TikTok first, Instagram Reels, YouTube Shorts |
| TwinNests | ✅ | | opt | Pinterest |
| Cardenda | | | | Pinterest, Instagram/Facebook, TikTok |
| Tier 3 | | | | none until promoted (Bonnett Life: Pinterest product feed accuracy only) |

### Skipped on purpose (Brian agreed 2026-11-29)
- Yandex, Naver, Seznam: no audience there for these projects. IndexNow still reaches them for free.
- DEV, Hashnode, Show HN, HackerNoon: developer audiences, wrong fit for consumer apps.
- Launch directories for US Notary Journal.
- Paid or automated "submit to 500 engines" services: they don't feed Google or Bing.
- Market-share numbers in the AI-generated guide are treated as rough and not cited. Our figures stay in `STRATEGY.md`.

### Where each project's tasks live (GitHub issues, filed 2026-11-29)
Each project picks up its SEO tasks from issues in its own repo. Close the issue when done and tick the matching item below.

| Project | Issues |
|---|---|
| US Notary Journal | [#3 Play crash](https://github.com/RecursiveMinded/usnotaryjournal/issues/3), [#4 DKIM/SPF](https://github.com/RecursiveMinded/usnotaryjournal/issues/4), [#5 indexing + IndexNow](https://github.com/RecursiveMinded/usnotaryjournal/issues/5), [#6 schema, reviewer, Georgia hub](https://github.com/RecursiveMinded/usnotaryjournal/issues/6), [#7 CWV, titles, conversion, GEO](https://github.com/RecursiveMinded/usnotaryjournal/issues/7), [#8 store keywords + Universal Links](https://github.com/RecursiveMinded/usnotaryjournal/issues/8) |
| Black Card Rejected | [#25 sitemap fix](https://github.com/RecursiveMinded/Black_Card_Games/issues/25), [#26 IndexNow, schema, CWV](https://github.com/RecursiveMinded/Black_Card_Games/issues/26), [#27 store keywords + Universal Links](https://github.com/RecursiveMinded/Black_Card_Games/issues/27) |
| TwinNests | [#82 indexing + IndexNow](https://github.com/RecursiveMinded/twinnests/issues/82), [#83 foundation pass](https://github.com/RecursiveMinded/twinnests/issues/83), [#84 store keywords + Universal Links](https://github.com/RecursiveMinded/twinnests/issues/84) |
| Cardenda | [#45 sitemap, robots, IndexNow](https://github.com/RecursiveMinded/cardenda/issues/45), [#46 foundation pass](https://github.com/RecursiveMinded/cardenda/issues/46), [#47 store keywords + Universal Links](https://github.com/RecursiveMinded/cardenda/issues/47) |
| Bonnett Life | [#5 move to bonnettlife.com later](https://github.com/RecursiveMinded/bonnettlife-site/issues/5), [#6 shared infra + Pinterest feed](https://github.com/RecursiveMinded/bonnettlife-site/issues/6) |
| Atlanta's Public Notary | [#7 shared infra + Business Profile](https://github.com/RecursiveMinded/atlanta-public-notary-site/issues/7) |
| Le'Pour ATL | [#12 shared infra + Business Profile](https://github.com/RecursiveMinded/lepouratl/issues/12) |
| Spaceman Pressure Washing | [#2 domain move + local SEO](https://github.com/RecursiveMinded/spacemanpressurewashing/issues/2) (`projects/spaceman.md`). Firebase; canonical spacemanpressurewashing.com. |
| wedding-qrcode.com | [#137 shared infra](https://github.com/RecursiveMinded/weddingqrcode/issues/137) |
| RouteBlue | [#1 foundation pass](https://github.com/RecursiveMinded/routeblue/issues/1), [#2 vs-Skimmer data + test](https://github.com/RecursiveMinded/routeblue/issues/2), [#3 store keywords + Universal Links](https://github.com/RecursiveMinded/routeblue/issues/3). Work in `website/`, deploy with `scripts/deploy.sh`; `main` is live, `next` awaits Apple. |

Console registration (Search Console, Bing Webmaster Tools, Business Profile, directories) is done from the SEO project, not the project repos.

---

## Part 2: Chronological task list

Week dates are Monday to Sunday. If a week slips, push everything after it; don't skip ahead past Phase 0.

### Phase 0: Blockers and baseline (week of 2026-11-30)
- [ ] 0.1 [C] US Notary Journal: diagnose and fix the Google Play crash. Fix is in (1.0.1, ManageDataLauncherActivity) and the bundle was uploaded 2026-11-24. [B] Brian: Play Console > Publishing overview > "Send changes for review" if it's still waiting.
- [x] 0.2 [C] US Notary Journal mail: Resend DKIM and send-subdomain SPF already in place; DMARC added 2026-11-29 (`_dmarc` TXT `v=DMARC1; p=none; rua=mailto:support@usnotaryjournal.com`), verified live. Later: move to p=quarantine after a few weeks of clean reports.
- [x] 0.3 [C] Black Card Rejected: sitemap, robots, canonicals (Black_Card_Games#28, merged 2026-11-29); sitemap submitted in GSC (6 pages discovered). Bing submit moves to Phase 1.
- [ ] 0.4 [C] Confirm the site monitor runs again after GitHub Actions minutes reset on 2026-12-01 (see seo-toolkit).
- [ ] 0.4b [C] Bonnett Life: bonettlife.com is correct for now; switch to bonnettlife.com when Brian buys it back (bonnettlife-site #5).
- [ ] 0.5 [C] Dec 1 checkpoint: compare one full post-core-update week in GSC for US Notary Journal, RouteBlue, TwinNests, Black Card Rejected, split by page type and branded vs non-branded, judged on conversions not clicks. Write the result to `bridge/LOG.md` (percentages only). No content changes until this is done.
- [x] 0.6 RouteBlue code is in RecursiveMinded/routeblue (Brian, 2026-11-29).

### Phase 1: Register every site with the consoles (week of 2026-12-07)
Do all of them in one sitting so Brian signs in once per service.
- [x] 1.1 [C→B] Google Search Console: all live sites verified with sitemaps (2026-11-29). Cardenda sitemap merged (cardenda#48); submit after its next deploy.
- [x] 1.2 [C→B] Bing Webmaster Tools: every site is in Bing (lepouratl.com added + DNS-verified 2026-11-29). Sitemaps submitted 2026-11-29 for lepouratl, blackculturegame, twinnests, routeblue; Notary, Bonnett, Atlanta notary, wedding-qrcode already had them. Cardenda after deploy.
- [x] 1.3 [C] IndexNow: one shared key, file merged in every site repo (2026-11-29). `indexnow/ping.mjs` runs daily in this repo (free Actions), submitting new/changed sitemap URLs. Live 2026-12-01: 8 of 9 sites submitting (usnotaryjournal, routeblue, blackculturegame, twinnests, wedding-qrcode, atlantapublicnotary, lepouratl, bonettlife). Waiting: Cardenda key file (needs a manual `firebase deploy --only hosting`; no CI deploy).
- [x] 1.4 [C] (2026-11-29, from the repos: noindex only on private/utility pages such as admin, login, portal, 404, thank-you, app shell; no noarchive/nocache/nosnippet anywhere) Crawl check on all sites: robots.txt, no stray noindex, canonical-only sitemaps with accurate lastmod, no noarchive/nocache/nosnippet on pages we want found.
- [ ] 1.5 [C] Brave Search URL submit for the Tier 1 and Tier 2 sites (optional, a few minutes).
- [x] 1.6 Google Business Profile: Atlanta Public Notary was already verified in Brian's account; website fixed to atlantapublicnotary.com and hours set to 24/7 (2026-11-29). Le'Pour: skipped (Brian, 2026-11-29).
- [x] 1.7 [C] Site monitor covers every site; Le'Pour ATL added (seo-toolkit#7, 2026-11-29).
- [x] 1.8 [C] Bing AI-preference inventory: none. No page on any site uses noarchive, nocache or nosnippet (2026-11-29).

### Phase 2: US Notary Journal foundation (week of 2026-12-14)
- [x] 2.1 [C] (usnotaryjournal#10, 2026-11-29: Organization, WebSite, WebPage+reviewedBy on state pages; FAQ already on home and help) Schema: Organization + WebSite site-wide; Article with author and reviewer on statute pages; FAQ where it fits.
- [x] 2.2 (Reviewer: Brian Pickens, commissioned GA Notary Public + NNA certified signing agent, per Brian 2026-11-29; block + /about/ live via usnotaryjournal#10) [B] Name the legal reviewer: name, credential, permission to show it. [C] Add reviewer block (name, credential, review date) to each statute page and an About/reviewers page.
- [ ] 2.3 [C] Georgia notary law topical hub linking every statute page, each linking back.
- [x] 2.4 [C] (lab score 100 on home and state template, 2026-11-16 digest; nothing to fix) Core Web Vitals (mobile) pass on home, hub and statute templates.
- [ ] 2.5 [C] Titles and meta descriptions written for revenue-intent queries.
- [ ] 2.6 [C] Conversion tracking tied to the money event (Stripe paid order).
- [x] 2.7 [C] (2026-11-29: the 3 left are http:// and www redirects, correctly not indexed; all real pages indexed) Get the 4 not-indexed sitemap pages indexed (digest 2026-11-16).

### Phase 3: US Notary Journal content and LinkedIn (week of 2026-12-21, light holiday week)
- [ ] 3.1 [C] Rewrite top statute pages in Bing GEO format: answer first, structured, citable, dated, with original worked journal examples AI can't summarise away.
- [ ] 3.2 [C] Authorship audit: real named author on every guide, no AI headshots or invented experts.
- [ ] 3.3 [C] Draft LinkedIn headline, About and skills stating "electronic notary journal / Georgia notary" in plain language. [C→B] Brian approves; Claude pastes it in.
- [ ] 3.4 [C] First syndication: once the hub is indexed, draft a LinkedIn summary post linking back. [C→B] Brian approves before it posts.

### Phase 4: RouteBlue foundation (week of 2026-12-28)
- [ ] 4.1 [C] Foundation items: schema (SoftwareApplication), topical hub, CWV, titles/meta, conversion tracking.
- [ ] 4.2 [C] vs-skimmer page: add a dated pricing dataset and an original hands-on test. [B] Brian supplies real route photos.
- [ ] 4.3 [C] If iOS listing: align App Store name, subtitle and keywords with site keywords; add apple-app-site-association (Universal Links). [C→B] Brian submits the App Store metadata update.
- [ ] 4.4 [C] Publish the first how-to on routeblue.app; after indexing, import to Medium with canonical.

### Phase 5: RouteBlue launch directories and channels (week of 2027-01-04)
- [ ] 5.1 [C→B] AlternativeTo: list RouteBlue and attach it as an alternative to Skimmer (approval queue is slow, so submit early).
- [ ] 5.2 [C→B] SaaSHub listing against category competitors.
- [ ] 5.3 [C] Prepare the Product Hunt page (tagline, gallery, first comment, web + store links) and pick a launch date. [C→B] Brian schedules from his maker account and is around on launch day.
- [ ] 5.4 [C] Script two YouTube demo videos (titles, chapters, description). [B] Brian records them; [C] Claude uploads metadata.
- [ ] 5.5 [B] Join and take part in 2-3 Facebook pool-tech groups (personal account, genuine answers only). [C] Claude drafts answers on request.

### Phase 6: Black Card Rejected (week of 2027-01-11)
- [ ] 6.1 [C] Foundation items: schema, CWV, titles/meta. No page-per-card.
- [ ] 6.2 [C] If iOS listing: App Store keyword alignment + Universal Links. [C→B] Brian submits.
- [ ] 6.3 [C] TikTok plan: topics from Creator Search Insights, spoken keyword in the first 10 seconds, caption text. [B] Brian films; Instagram Content Protection on for originals.
- [ ] 6.4 [C→B] AlternativeTo listing, and Product Hunt prep + scheduled launch (same steps as 5.3). Peerlist optional.

### Phase 7: TwinNests and Cardenda (weeks of 2027-01-18 and 2027-01-25)
- [ ] 7.1 [C] TwinNests foundation: schema, topical hub, CWV, trust-first guides with real named authors and no overstated legal claims.
- [ ] 7.2 [C] TwinNests original material: two-home schedule templates and handoff checklists; Medium repost with canonical after indexing.
- [ ] 7.3 [C→B] TwinNests: BetaList (about 2 weeks to approve) and AlternativeTo now; SaaSHub and Product Hunt held for launch.
- [ ] 7.4 [C] TwinNests Pinterest board plan and first seasonal pins. [C→B] Brian connects the account once.
- [ ] 7.5 [C] Cardenda foundation: landing page, distinct occasion pages (no doorway pages), schema, CWV, signup capture.
- [ ] 7.6 [C] Cardenda Pinterest: weekly fresh pins (check the 2026-11-12 spam guidelines first), accurate price data on any product pins. Valentine's and Mother's Day pins go up well ahead of the date.
- [ ] 7.7 [C→B] Cardenda: BetaList and AlternativeTo now; Product Hunt held for launch.
- [ ] 7.8 [C] If iOS listings: App Store keyword alignment + Universal Links for both.

### Phase 8: Bing AI-preference migration (decide by 2027-02-01, finish by 2027-03-01)
- [ ] 8.1 [B] One decision for all sites: allow Bing to use content for AI training, yes or no. Recommended: grounding = Allow; training = Brian's call.
- [ ] 8.2 [C] Apply the new preference controls on all sites and replace noarchive/nocache from the Phase 1 inventory.
- [ ] 8.3 [C] Verify in Bing Webmaster Tools before 2027-03-01 and log it.

### Phase 9: Tier 3 shared infra (weeks of 2027-02-01 to 2027-02-15)
For wedding-qrcode.com, Atlanta's Public Notary, Bonnett Life, Le'Pour ATL, Spaceman Pressure Washing (its domain move, S.1-S.6 in `projects/spaceman.md`, comes first, as soon as Brian's move is underway).
- [ ] 9.1 [C] Schema (LocalBusiness for the two Atlanta businesses, SoftwareApplication for the apps, Organization/WebSite for all).
- [ ] 9.2 [C] Core Web Vitals pass on each home page.
- [ ] 9.3 [C] Yahoo/Scout referral baseline in analytics.
- [ ] 9.4 [C] Bonnett Life: Pinterest product feed accuracy (price, stock, reviews).
- [ ] 9.5 [C] Tick each site in `projects/tier-3.md`.

### Phase 10: Launch-day pushes (whenever TwinNests or Cardenda launches)
- [ ] 10.1 [C] Coordinate a launch week across 3-4 directories, not one day: Product Hunt, SaaSHub, AlternativeTo update, Peerlist optional.
- [ ] 10.2 [C→B] Brian clicks Launch and answers comments on launch day.

---

## Part 3: Repeating loop (starts once Phase 1 is done)

**Every week (Monday)**
- [C] Read the site monitor digest in `digests/` and alerts in `bridge/LOG.md`; fix what broke.
- [C] IndexNow ping for anything published or updated.
- [C] Pinterest fresh pins for Cardenda and TwinNests.

**Every month**
- [C] Bing Webmaster Tools AI Performance report (US Notary Journal first).
- [C] YouTube Studio Research tab for RouteBlue video topics.
- [C] Check AlternativeTo, SaaSHub and Product Hunt listings are still accurate; refresh dated pricing on vs-skimmer page.
- [C] Syndicate one indexed article per syndicating project (rule above).

**Every quarter**
- [C] Re-check `engines/*.md` rules with Muse; re-verify anything older than 90 days.

## Foundation items every promoted project must pass
Kept from the original checklist. Phases 2, 4, 6 and 7 apply these per project.
- GSC verified + sitemap; Bing Webmaster Tools + sitemap; IndexNow pinging
- robots.txt reviewed; no accidental noindex
- Schema: Organization/WebSite site-wide plus page-type schema
- Topical hub per app
- Core Web Vitals (LCP, INP, CLS) pass on mobile for key templates
- People-first content with named, credentialed authors and cited sources
- Titles and meta for revenue-intent queries
- Conversion tracking tied to money
