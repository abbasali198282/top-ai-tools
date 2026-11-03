import fs from 'node:fs';
import path from 'node:path';

const file = process.argv[2];
if (!file) {
  console.error('usage: node scripts/validate-article.mjs content/articles/<slug>.json');
  process.exit(2);
}

const errors = [];
const warnings = [];

let article;
try {
  article = JSON.parse(fs.readFileSync(file, 'utf8'));
} catch (err) {
  console.error('FAIL: JSON does not parse —', err.message);
  process.exit(1);
}

const filename = path.basename(file, '.json');
if (article.slug !== filename) errors.push(`slug "${article.slug}" does not match filename "${filename}"`);
if (!/^[a-z0-9-]{3,120}$/.test(article.slug || '')) errors.push('slug must be kebab-case');

for (const field of ['title', 'summary', 'category', 'keyword', 'heroImage', 'heroImageCredit', 'publishedAt']) {
  if (typeof article[field] !== 'string' || article[field].trim().length < 5) {
    errors.push(`missing or too short: ${field}`);
  }
}
if (article.title && article.title.length > 110) errors.push('title is longer than 110 characters');

if (!Array.isArray(article.sections) || article.sections.length < 4) {
  errors.push('need at least 4 sections');
}

const sections = Array.isArray(article.sections) ? article.sections : [];
const bodyText = sections
  .map((s) => [...(s.paragraphs || []), ...(s.bullets || [])].join(' '))
  .join(' ')
  .replace(/\s+/g, ' ')
  .trim();
const words = bodyText ? bodyText.split(' ').filter(Boolean).length : 0;
if (words < 1800) errors.push(`body is ${words} words; minimum is 1800 (matches the publish gate in lib/article-store.ts)`);
if (words > 2600) errors.push(`body is ${words} words; maximum is 2500 (2600 hard limit)`);

const sentences = bodyText.split(/(?<=[.!?])\s+/).filter((s) => s.split(' ').length > 3);
const avgSentence = sentences.length ? bodyText.split(' ').filter(Boolean).length / sentences.length : 0;
if (avgSentence > 22) errors.push(`average sentence is ${avgSentence.toFixed(1)} words; keep it at or below 20`);
if (avgSentence < 8) warnings.push(`average sentence is only ${avgSentence.toFixed(1)} words; may read choppily`);

if (!Array.isArray(article.sources) || article.sources.length < 3) {
  errors.push('need at least 3 cited sources');
}
if (!Array.isArray(article.books) || article.books.length < 2) {
  errors.push('need at least 2 real book references');
}
if (!Array.isArray(article.keyFacts) || article.keyFacts.length < 3) {
  errors.push('need at least 3 key facts');
}
if (!Array.isArray(article.faq) || article.faq.length < 3) {
  errors.push('need at least 3 FAQ entries');
}
if (!Array.isArray(article.tags) || article.tags.length < 3) {
  errors.push('need at least 3 tags');
}

const published = new Date(article.publishedAt);
if (Number.isNaN(published.getTime())) errors.push('publishedAt is not a valid date');
else if (Math.abs(Date.now() - published.getTime()) > 1000 * 60 * 60 * 72) {
  errors.push('publishedAt must be within 72 hours of the run');
}

const raw = JSON.stringify(article).toLowerCase();
for (const banned of ['lorem ipsum', 'example.com', 'tbd', 'placeholder', 'insert here', 'xxx']) {
  if (raw.includes(banned)) errors.push(`contains placeholder text: ${banned}`);
}

async function checkUrl(url, { image = false } = {}) {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        Accept: image ? 'image/avif,image/webp,image/*,*/*' : 'text/html,application/xhtml+xml',
      },
    });
    const type = res.headers.get('content-type') || '';
    if (image && !type.startsWith('image/')) {
      return { ok: false, note: `HTTP ${res.status}, content-type ${type || 'unknown'}` };
    }
    return { ok: res.status < 400, note: `HTTP ${res.status}` };
  } catch (err) {
    return { ok: false, note: String(err.message || err) };
  }
}

const checks = [];
if (article.heroImage) {
  const result = await checkUrl(article.heroImage, { image: true });
  checks.push({ what: 'heroImage', ...result });
  if (!result.ok) errors.push(`heroImage is not reachable: ${result.note}`);
}

let okSources = 0;
for (const source of Array.isArray(article.sources) ? article.sources : []) {
  if (!source || typeof source.url !== 'string') {
    errors.push('source without a url');
    continue;
  }
  if (source.url.includes('openlibrary.org')) continue;
  const result = await checkUrl(source.url);
  checks.push({ what: `source ${source.name}`, ...result });
  if (result.ok) okSources++;
}
if (okSources < 2) errors.push(`only ${okSources} sources responded successfully`);

for (const book of Array.isArray(article.books) ? article.books : []) {
  if (!book.title || !book.author) errors.push('book needs title and author');
  if (book.link && !/openlibrary\.org|worldcat\.org|publisher|books\.google/i.test(book.link)) {
    warnings.push(`book link may not be a catalogue record: ${book.link}`);
  }
}

if (article.videoUrl) {
  const isVideoEmbed = /youtube(-nocookie)?\.com\/embed\/|player\.vimeo\.com\/video\//i.test(article.videoUrl);
  if (!isVideoEmbed) errors.push('videoUrl must be a YouTube or Vimeo embed');
  if (!article.videoTitle) errors.push('videoTitle is required when a video is embedded');
  if (!article.videoCredit) errors.push('videoCredit is required when a video is embedded');
}

console.log(JSON.stringify({ words, avgSentence: Number(avgSentence.toFixed(1)), okSources, checks, errors, warnings }, null, 2));

if (errors.length > 0) {
  console.error(`FAIL (${errors.length})`);
  process.exit(1);
}
console.log('PASS');
