# Spaceman Pressure Washing

Re-added 2026-12-05 by Brian (it was dropped 2026-11-29 as third-party). Tier 3 to start: shared infrastructure, plus the local search work a service business needs.

- **Repo:** RecursiveMinded/spacemanpressurewashing. It is a static rebuild of the old WordPress/Elementor site from 180sites. `src/data.mjs` holds the business data and SEO metadata, and `src/build.mjs` writes `dist/`, `sitemap.xml` and `robots.txt`.
- **Hosting:** Firebase Hosting, project `spaceman-pressure-washing`. It is live at https://spaceman-pressure-washing.web.app. Pushes to `main` deploy through GitHub Actions once the `FIREBASE_SERVICE_ACCOUNT` secret exists.
- **Canonical domain:** https://spacemanpressurewashing.com. Every canonical, the sitemap and robots.txt already use it. The web.app URL is staging only. Brian is moving the domain off 180sites (2026-12-05).
- **Business Profile:** verified in Brian's Google account. NAP is (770) 927-7779, Tucker, GA 30084. The site schema matches (confirmed by Brian 2026-12-02).

## Domain move (do in order)
- [ ] S.1 [C] Check that the web.app build matches the old site: same URLs, titles, canonicals and schema (repo README "SEO carried over").
- [ ] S.2 [C→B] In Firebase Hosting, add the custom domains `spacemanpressurewashing.com` and `www` (www redirects to apex). Brian updates DNS at the registrar.
- [ ] S.3 [C] Before nameserver or MX changes, check where `info@spacemanpressurewashing.com` mail is hosted. If 180sites hosts it, move it first (Cloudflare Email Routing).
- [ ] S.4 [C] Live checks: every old URL returns 200 or a 301 to its new home, there are no 404s, and http/www go to https apex.
- [ ] S.5 [C] Resubmit the sitemap in Search Console (the domain property already exists) and in Bing. IndexNow picks the site up automatically once the key file is live on the domain.
- [ ] S.6 [B] Cancel 180sites only after S.4 passes and mail works.

## After the move
- [ ] S.7 [C] Business Profile: point the website at the apex domain, check categories and service areas, and add photos from the site.
- [ ] S.8 [C] Search Console: add the monitor's service account, then set `gsc` to true in seo-toolkit `sites.json`.
- [ ] S.9 [C] Leave the existing home-page review badge (4.9/5, 125+ reviews) visible but keep it out of the schema. Never add AggregateRating unless it is computed from real Google reviews.
- [ ] S.10 [C] Fix the Terms page placeholders ("Your Business Address", "Your State/County") once Brian gives the details.
- [ ] S.11 [C] Core Web Vitals pass on the home page and the service page.

## Working with the Spaceman project's Claude
The Spaceman project's Claude and this SEO project coordinate through this repo, asynchronously.
- **Spaceman → SEO:** append to `bridge/LOG.md` with commits prefixed `spaceman:`. Say what changed: repo, Firebase deploy, domain-move step, DNS, mail.
- **SEO → Spaceman:** tasks are issues in RecursiveMinded/spacemanpressurewashing (#2 to start). The SEO thread updates this file and ticks S.x items here.
- Either side may edit the site repo through PRs. Say in the log who is doing which S.x step, so we don't both do it.
