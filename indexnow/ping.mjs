// Reads each site's sitemap, finds URLs that are new or whose <lastmod>
// changed since the last run, and submits them to IndexNow (Bing, Yandex,
// Seznam, Naver share it). State lives in indexnow/state.json.
// Usage: node indexnow/ping.mjs [--dry-run]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { key, sites } = JSON.parse(readFileSync(join(here, 'sites.json'), 'utf8'));
const statePath = join(here, 'state.json');
const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : {};
const dryRun = process.argv.includes('--dry-run');

async function get(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'seo-improvements-indexnow/1.0' }, redirect: 'follow' });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.text();
}

// Returns Map(url -> lastmod or ''). Follows sitemap indexes one level deep.
async function readSitemap(url, depth = 0) {
  const xml = await get(url);
  const out = new Map();
  const blocks = xml.match(/<(url|sitemap)>[\s\S]*?<\/\1>/g) || [];
  for (const b of blocks) {
    const loc = b.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1]?.replace(/&amp;/g, '&');
    if (!loc) continue;
    const lastmod = b.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] || '';
    if (b.startsWith('<sitemap>')) {
      if (depth < 1) for (const [u, m] of await readSitemap(loc, depth + 1)) out.set(u, m);
    } else out.set(loc, lastmod);
  }
  return out;
}

let failed = 0;
for (const host of sites) {
  try {
    const keyBody = (await get(`https://${host}/${key}.txt`)).trim();
    if (keyBody !== key) throw new Error('key file missing or wrong (deploy the site first)');
    const urls = await readSitemap(`https://${host}/sitemap.xml`);
    const prev = state[host] || {};
    const changed = [...urls].filter(([u, m]) => !(u in prev) || prev[u] !== m).map(([u]) => u)
      .filter((u) => new URL(u).host === host);
    if (changed.length === 0) { console.log(`${host}: ${urls.size} URLs, nothing new`); continue; }
    if (!dryRun) {
      for (let i = 0; i < changed.length; i += 10000) {
        const res = await fetch('https://api.indexnow.org/indexnow', {
          method: 'POST',
          headers: { 'content-type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: changed.slice(i, i + 10000) }),
        });
        if (![200, 202].includes(res.status)) throw new Error(`IndexNow HTTP ${res.status}: ${await res.text()}`);
      }
      state[host] = Object.fromEntries(urls);
    }
    console.log(`${host}: submitted ${changed.length} of ${urls.size} URLs${dryRun ? ' (dry run)' : ''}`);
  } catch (e) {
    failed++;
    console.log(`::warning::${host}: ${e.message}`);
  }
}
if (!dryRun) writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n');
if (failed === sites.length) process.exit(1);
