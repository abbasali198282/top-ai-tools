#!/usr/bin/env node
// Crawls every URL in the live sitemap and writes a URL-by-URL SEO table.
// Usage: node scripts/seo-audit.mjs [baseUrl] [concurrency]

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = (process.argv[2] || 'https://www.topai-tools.org').replace(/\/$/, '');
const CONCURRENCY = Number(process.argv[3] || 6);
const OUT_DIR = join(process.cwd(), 'audit');
const UA = 'TopAIToolsSEOAudit/1.0 (+https://www.topai-tools.org/about)';

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function first(html, regex) {
  const m = html.match(regex);
  return m ? m[1] : '';
}

async function fetchText(url, redirect = 'follow') {
  const started = Date.now();
  const res = await fetch(url, {
    redirect,
    headers: { 'user-agent': UA, accept: 'text/html,*/*' },
    signal: AbortSignal.timeout(25000),
  });
  const body = redirect === 'manual' ? '' : await res.text();
  return { res, body, ms: Date.now() - started };
}

async function loadSitemapUrls() {
  const { body } = await fetchText(`${BASE}/sitemap.xml`);
  const locs = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (!locs.length) throw new Error('No <loc> entries found in sitemap.xml');
  // Sitemap index support (nested sitemaps).
  const nested = locs.filter((u) => u.endsWith('.xml'));
  if (nested.length) {
    const urls = [];
    for (const sm of nested) {
      const { body: sub } = await fetchText(sm);
      urls.push(...[...sub.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
    }
    return [...new Set(urls)];
  }
  return [...new Set(locs)];
}

function analyse(url, finalUrl, status, html, bytes, ms) {
  const title = decodeEntities(first(html, /<title[^>]*>([\s\S]*?)<\/title>/i)).trim();
  const desc = decodeEntities(
    first(html, /<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
      first(html, /<meta[^>]+content=["']([^"']*)["'][^>]*name=["']description["']/i)
  ).trim();
  const robotsMeta = first(html, /<meta[^>]+name=["']robots["'][^>]*content=["']([^"']*)["']/i);
  const canonical = first(html, /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1])).filter(Boolean);
  const jsonld = [...html.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((m) => m[1]);
  // next/image fill mode is sized by an absolutely positioned container, so
  // width/height attributes are intentionally absent; exclude it from the
  // unsized-image metric.
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)]
    .map((m) => m[0])
    .filter((tag) => !/data-nimg="fill"/.test(tag));
  const noAlt = imgs.filter((tag) => !/\balt\s*=/.test(tag)).length;
  const noDims = imgs.filter((tag) => !(/\bwidth\s*=/.test(tag) && /\bheight\s*=/.test(tag))).length;
  const internalLinks = [...html.matchAll(/href=["'](\/[^"'#?]*)/g)].length;
  const words = stripTags(html.replace(/<head[\s\S]*?<\/head>/i, ' ')).split(/\s+/).filter(Boolean).length;

  return {
    url,
    status,
    finalUrl,
    ms,
    bytes,
    titleLen: title.length,
    title,
    descLen: desc.length,
    desc,
    h1Count: h1s.length,
    h1: h1s[0] || '',
    canonical,
    noindex: /noindex/i.test(robotsMeta),
    wordCount: words,
    internalLinks,
    jsonld: [...new Set(jsonld)].join('|'),
    imgs: imgs.length,
    imgsNoAlt: noAlt,
    imgsNoDims: noDims,
  };
}

async function auditOne(url) {
  try {
    const { res, body, ms } = await fetchText(url);
    const bytes = Buffer.byteLength(body);
    return analyse(url, res.url, res.status, body, bytes, ms);
  } catch (err) {
    try {
      const { res, body, ms } = await fetchText(url);
      return analyse(url, res.url, res.status, body, Buffer.byteLength(body), ms);
    } catch (err2) {
      return {
        url,
        status: 0,
        finalUrl: '',
        ms: 0,
        bytes: 0,
        titleLen: 0,
        title: '',
        descLen: 0,
        desc: '',
        h1Count: 0,
        h1: '',
        canonical: '',
        noindex: false,
        wordCount: 0,
        internalLinks: 0,
        jsonld: '',
        imgs: 0,
        imgsNoAlt: 0,
        imgsNoDims: 0,
        error: String(err2?.message || err2),
      };
    }
  }
}

function csvCell(value) {
  const str = String(value ?? '');
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function sectionOf(url) {
  const path = new URL(url).pathname;
  if (path === '/') return 'home';
  return path.split('/')[1] || 'root';
}

async function main() {
  console.log(`Loading sitemap from ${BASE}...`);
  const urls = await loadSitemapUrls();
  console.log(`${urls.length} URLs to audit with concurrency ${CONCURRENCY}`);

  const results = new Array(urls.length);
  let next = 0;
  let done = 0;
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (true) {
      const index = next++;
      if (index >= urls.length) return;
      results[index] = await auditOne(urls[index]);
      done += 1;
      if (done % 50 === 0 || done === urls.length) console.log(`  ${done}/${urls.length}`);
    }
  });
  await Promise.all(workers);

  await mkdir(OUT_DIR, { recursive: true });
  const date = new Date().toISOString().slice(0, 10);

  const columns = [
    'url', 'status', 'finalUrl', 'ms', 'bytes', 'titleLen', 'title', 'descLen', 'desc',
    'h1Count', 'h1', 'canonical', 'noindex', 'wordCount', 'internalLinks', 'jsonld',
    'imgs', 'imgsNoAlt', 'imgsNoDims',
  ];
  const csv = [columns.join(',')]
    .concat(results.map((r) => columns.map((c) => csvCell(r[c])).join(',')))
    .join('\n');
  const csvPath = join(OUT_DIR, `seo-audit-${date}.csv`);
  await writeFile(csvPath, csv, 'utf8');

  const groupBy = (keyFn) => {
    const map = new Map();
    for (const r of results) {
      const key = keyFn(r);
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(r.url);
    }
    return [...map.entries()].filter(([, v]) => v.length > 1).sort((a, b) => b[1].length - a[1].length);
  };

  const non200 = results.filter((r) => r.status !== 200);
  const noindex = results.filter((r) => r.noindex);
  const thin = results.filter((r) => r.status === 200 && !r.noindex && r.wordCount < 200);
  const noDesc = results.filter((r) => r.status === 200 && !r.noindex && r.descLen === 0);
  const shortDesc = results.filter((r) => r.status === 200 && r.descLen > 0 && r.descLen < 70);
  const longTitle = results.filter((r) => r.titleLen > 60);
  const missingTitle = results.filter((r) => r.status === 200 && r.titleLen === 0);
  const h1Issues = results.filter((r) => r.status === 200 && !r.noindex && r.h1Count !== 1);
  const canonicalMismatch = results.filter((r) => {
    if (!r.canonical || r.status !== 200) return false;
    const norm = (u) => u.replace(/\/$/, '').replace(/^http:/, 'https:');
    return norm(r.canonical) !== norm(r.url);
  });
  const dupTitles = groupBy((r) => (r.status === 200 && !r.noindex && r.title ? r.title : ''));
  const dupDescs = groupBy((r) => (r.status === 200 && !r.noindex && r.desc ? r.desc : ''));
  const redirects = results.filter((r) => r.status >= 300 && r.status < 400);
  const imgIssues = results.filter((r) => r.imgsNoAlt > 0 || r.imgsNoDims > 0);

  const bySection = new Map();
  for (const r of results) {
    const s = sectionOf(r.url);
    const entry = bySection.get(s) || { total: 0, thin: 0, noindex: 0, non200: 0, words: 0 };
    entry.total += 1;
    if (thin.includes(r)) entry.thin += 1;
    if (r.noindex) entry.noindex += 1;
    if (r.status !== 200) entry.non200 += 1;
    entry.words += r.wordCount;
    bySection.set(s, entry);
  }

  const list = (rows, n = 15) =>
    rows.slice(0, n).map((r) => `- ${r.url} (${r.status}, ${r.wordCount} words, title ${r.titleLen}, desc ${r.descLen})`).join('\n') || '- none';

  const md = `# URL-by-URL SEO audit — ${date}

Base: ${BASE}
URLs crawled from sitemap: ${results.length}

## Summary
- 200 OK: ${results.filter((r) => r.status === 200).length}
- Non-200: ${non200.length}
- noindex: ${noindex.length}
- Thin (<200 words, indexable): ${thin.length}
- Missing meta description: ${noDesc.length}
- Short meta description (<70 chars): ${shortDesc.length}
- Title >60 chars: ${longTitle.length}
- Missing title: ${missingTitle.length}
- H1 count ≠ 1 (indexable): ${h1Issues.length}
- Canonical mismatch: ${canonicalMismatch.length}
- Duplicate title groups: ${dupTitles.length}
- Duplicate description groups: ${dupDescs.length}
- Images missing alt/dimensions (pages): ${imgIssues.length}

## By section
| Section | URLs | Thin | noindex | Non-200 | Avg words |
|---|---|---|---|---|---|
${[...bySection.entries()]
  .sort((a, b) => b[1].total - a[1].total)
  .map(([s, e]) => `| /${s} | ${e.total} | ${e.thin} | ${e.noindex} | ${e.non200} | ${Math.round(e.words / e.total)} |`)
  .join('\n')}

## Non-200
${list(non200, 30)}

## Redirects served
${list(redirects, 20)}

## Thin indexable pages
${list(thin, 40)}

## Missing descriptions
${list(noDesc, 30)}

## Titles over 60 chars
${list(longTitle, 30)}

## H1 issues
${h1Issues.slice(0, 30).map((r) => `- ${r.url} (h1 count ${r.h1Count})`).join('\n') || '- none'}

## Duplicate titles
${dupTitles.slice(0, 15).map(([title, urls]) => `- "${title}" → ${urls.length} URLs: ${urls.slice(0, 4).join(', ')}${urls.length > 4 ? '…' : ''}`).join('\n') || '- none'}

## Duplicate descriptions
${dupDescs.slice(0, 15).map(([desc, urls]) => `- "${desc.slice(0, 80)}…" → ${urls.length} URLs: ${urls.slice(0, 4).join(', ')}${urls.length > 4 ? '…' : ''}`).join('\n') || '- none'}

## Canonical mismatches
${canonicalMismatch.slice(0, 30).map((r) => `- ${r.url} → ${r.canonical}`).join('\n') || '- none'}
`;

  const mdPath = join(OUT_DIR, `seo-audit-${date}.md`);
  await writeFile(mdPath, md, 'utf8');
  console.log(`Wrote ${csvPath}`);
  console.log(`Wrote ${mdPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
