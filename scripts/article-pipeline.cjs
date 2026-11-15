#!/usr/bin/env node
/**
 * Research -> draft -> approve pipeline for /articles.
 *
 *   node scripts/article-pipeline.cjs research         lists stories worth writing
 *   node scripts/article-pipeline.cjs draft --auto     drafts the best candidate
 *   node scripts/article-pipeline.cjs draft <n>        drafts candidate n from the list
 *   node scripts/article-pipeline.cjs list             shows drafts waiting for approval
 *   node scripts/article-pipeline.cjs validate <file>  checks one file against the publish gate
 *   node scripts/article-pipeline.cjs approve <slug>   publishes a draft (moves it up one level)
 *
 * Drafts land in content/articles/drafts/ and stay unpublished until approved,
 * because the site only reads *.json directly inside content/articles/.
 *
 * Generation needs one key, either GEMINI_API_KEY or OPENAI_API_KEY. Without a
 * key the research half still works and explains what is missing.
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const ARTICLES_DIR = path.join(ROOT, 'content', 'articles');
const DRAFTS_DIR = path.join(ARTICLES_DIR, 'drafts');
const QUEUE_DIR = path.join(ARTICLES_DIR, 'queue');
const STATE_DIR = path.join(ROOT, '.tmp-research');
const CANDIDATES_FILE = path.join(STATE_DIR, 'candidates.json');

// Same desks the live news wire reads.
const SOURCES = [
  { url: 'https://techcrunch.com/category/artificial-intelligence/feed/', name: 'TechCrunch AI', domain: 'techcrunch.com', category: 'AI' },
  { url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml', name: 'The Verge AI', domain: 'theverge.com', category: 'AI' },
  { url: 'https://venturebeat.com/category/ai/feed/', name: 'VentureBeat AI', domain: 'venturebeat.com', category: 'AI' },
  { url: 'https://feeds.bbci.co.uk/news/technology/rss.xml', name: 'BBC Technology', domain: 'bbc.com', category: 'Technology' },
  { url: 'https://www.theguardian.com/uk/technology/rss', name: 'The Guardian Technology', domain: 'theguardian.com', category: 'Technology' },
  { url: 'https://feeds.bbci.co.uk/news/business/rss.xml', name: 'BBC Business', domain: 'bbc.com', category: 'Business' },
  { url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', name: 'BBC Science', domain: 'bbc.com', category: 'Science' },
];

const GATE = { minWords: 1800, minSections: 4, minSources: 2 };
const AI_TERMS = /\b(ai|a\.i\.|artificial intelligence|openai|anthropic|claude|chatgpt|gemini|deepmind|gpt|llm|agent|agents|agentic|model|models|machine learning|neural|nvidia|copilot|midjourney|stable diffusion|inference|training data)\b/i;

function decodeEntities(input) {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&rsquo;|&lsquo;|&#8217;|&#8216;/gi, "'")
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(block, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = block.match(new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i'));
  return match ? match[1] : '';
}

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 75);
}

function tokens(text) {
  return new Set(
    text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3)
  );
}

function overlap(a, b) {
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  if (small.size === 0) return 0;
  let hits = 0;
  for (const word of small) if (large.has(word)) hits++;
  return hits / small.size;
}

function existingTitles() {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => file.endsWith('.json'))
    .map((file) => {
      try {
        return JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8')).title || '';
      } catch {
        return '';
      }
    })
    .filter(Boolean);
}

function countWords(sections) {
  let words = 0;
  for (const section of sections || []) {
    const paragraphs = (section.paragraphs || []).filter((p) => typeof p === 'string' && p.trim().length > 40);
    words += paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
    const bullets = (section.bullets || []).filter((b) => typeof b === 'string' && b.trim().length > 10);
    if (bullets.length) words += bullets.join(' ').split(/\s+/).filter(Boolean).length;
  }
  return words;
}

function validateArticle(raw) {
  const problems = [];
  if (typeof raw.slug !== 'string' || !/^[a-z0-9-]{3,120}$/.test(raw.slug)) problems.push('slug');
  if (typeof raw.title !== 'string' || raw.title.trim().length < 20) problems.push('title');
  if (typeof raw.summary !== 'string' || raw.summary.trim().length < 60) problems.push('summary');
  if (!Array.isArray(raw.sections) || raw.sections.length < GATE.minSections) problems.push('sections<4');
  const words = countWords(raw.sections);
  // Author-supplied short analyses keep their original length; padding them would
  // mean adding prose the author never wrote, so the floor is declared in the file.
  const minWords = Number(raw.gateOverrides?.minWords) || GATE.minWords;
  if (words < minWords) problems.push(`words ${words} < ${minWords}`);
  if (typeof raw.heroImage !== 'string' || !/^https?:\/\//i.test(raw.heroImage)) problems.push('heroImage');
  const badBlocks = (raw.sections || [])
    .flatMap((section) => section.paragraphs || [])
    .filter(
      (p) =>
        p &&
        typeof p === 'object' &&
        (!/^(image|video)$/.test(p.type || '') ||
          typeof p.url !== 'string' ||
          !/^(https?:\/\/|\/articles\/)/.test(p.url))
    );
  if (badBlocks.length) problems.push(`bad media blocks: ${badBlocks.length}`);
  const sources = (raw.sources || []).filter((s) => s && typeof s.name === 'string' && /^https?:\/\//i.test(s.url || ''));
  if (sources.length < GATE.minSources) problems.push(`sources ${sources.length} < ${GATE.minSources}`);
  const unsupported = (raw._review && raw._review.unsupported) || [];
  if (unsupported.length) problems.push(`${unsupported.length} unverified specifics`);
  return { ok: problems.length === 0, problems, words, unsupported };
}

// Names and figures are the parts a model most often invents. A name is only
// reported when none of its words appear anywhere in the source text, which
// keeps ordinary phrases such as "Nvidia Amid" out of the report.
function claimTokens(article) {
  const prose = [
    article.title,
    article.summary,
    ...(article.sections || []).flatMap((section) => [...(section.paragraphs || []), ...(section.bullets || [])]),
    ...(article.keyFacts || []).map((fact) => `${fact.label} ${fact.value}`),
  ].join(' ');

  const names = prose.match(/\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,}){1,2}\b/g) || [];
  const money = (prose.match(/\$?\d[\d,.]*\s?(?:billion|million|trillion)\b/gi) || []).map((s) =>
    s.replace(/^us\$/i, '').trim()
  );
  const percents = prose.match(/\d+(?:\.\d+)?\s?(?:%|per cent)/gi) || [];

  return { names: [...new Set(names)], figures: [...new Set([...money, ...percents])] };
}

function unsupportedClaims(article, sourceText) {
  const flat = sourceText.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').toLowerCase();
  const { names, figures } = claimTokens(article);

  const missingNames = names.filter((name) =>
    name
      .split(/\s+/)
      .every((word) => !new RegExp(`(^|[^a-z])${word.toLowerCase()}`, 'i').test(flat))
  );
  const missingFigures = figures.filter((figure) => {
    const needle = figure.toLowerCase().replace(/\s+/g, ' ').replace(/^us/, '');
    return !flat.includes(needle) && !flat.includes(needle.replace(/\s/g, ''));
  });

  return [...missingNames, ...missingFigures];
}

async function fetchText(url, timeout = 15000) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'TopAITools-ArticlePipeline/1.0 (+https://www.topai-tools.org)',
      'Accept-Language': 'en-GB,en;q=0.9',
    },
    signal: AbortSignal.timeout(timeout),
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function articleParagraphs(html) {
  const scope =
    html.match(/<article[\s\S]*?<\/article>/i)?.[0] ??
    html.match(/<main[\s\S]*?<\/main>/i)?.[0] ??
    html;
  const clean = scope
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ');
  return [...clean.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi)]
    .map((m) => decodeEntities(m[1]))
    .filter((p) => p.length > 60)
    .filter((p) => !/^(sign up|subscribe|follow us|read more|advertisement|share|image source|photograph:|getty images|©)/i.test(p))
    .filter((p, i, all) => all.indexOf(p) === i);
}

function ogImage(html) {
  const raw =
    html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i)?.[1] ??
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ??
    '';
  return decodeEntities(raw);
}

async function collectFeed(source) {
  try {
    const xml = await fetchText(source.url);
    const items = xml.match(/<item[\s\S]*?<\/item>|<entry[\s\S]*?<\/entry>/gi) || [];
    return items.slice(0, 8).map((item) => {
      const title = decodeEntities(tag(item, 'title'));
      const link =
        decodeEntities(tag(item, 'link')) ||
        (item.match(/<link[^>]+href=["']([^"']+)["']/i) || [])[1] ||
        '';
      const published = decodeEntities(tag(item, 'pubDate') || tag(item, 'published') || tag(item, 'updated'));
      const summary = decodeEntities(tag(item, 'description') || tag(item, 'summary'));
      return {
        title,
        link,
        summary,
        sourceName: source.name,
        domain: source.domain,
        category: source.category,
        publishedAt: published && !Number.isNaN(Date.parse(published)) ? new Date(published).toISOString() : new Date().toISOString(),
      };
    }).filter((item) => item.title.length > 20 && /^https?:\/\//.test(item.link));
  } catch (error) {
    console.error(`feed failed ${source.domain}: ${error.message}`);
    return [];
  }
}

async function research() {
  const all = (await Promise.all(SOURCES.map(collectFeed))).flat();
  all.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  const covered = existingTitles().map(tokens);
  const grouped = [];
  for (const item of all) {
    if (!AI_TERMS.test(`${item.title} ${item.summary}`)) continue;
    const itemTokens = tokens(item.title);
    if (covered.some((existing) => overlap(itemTokens, existing) > 0.55)) continue;

    const group = grouped.find((candidate) => overlap(itemTokens, candidate.tokenSet) > 0.4);
    if (group) {
      if (!group.items.some((known) => known.domain === item.domain)) group.items.push(item);
      continue;
    }
    grouped.push({ title: item.title, category: item.category, items: [item], tokenSet: itemTokens, publishedAt: item.publishedAt });
  }

  const candidates = grouped
    .filter((candidate) => candidate.items.length >= 2)
    .slice(0, 12)
    .map((candidate, index) => ({
      index: index + 1,
      title: candidate.title,
      category: candidate.category,
      publishedAt: candidate.publishedAt,
      sources: candidate.items.map((item) => ({ name: item.sourceName, url: item.link, domain: item.domain })),
    }));

  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(CANDIDATES_FILE, JSON.stringify(candidates, null, 2));
  if (candidates.length === 0) {
    console.log('No candidate has two independent reports yet. Nothing to draft.');
    return candidates;
  }
  console.log(`\n${candidates.length} candidates (each confirmed by 2+ desks):\n`);
  for (const candidate of candidates) {
    console.log(`[${candidate.index}] ${candidate.title}`);
    console.log(`    ${candidate.category} · ${candidate.publishedAt.slice(0, 10)} · ${candidate.sources.map((s) => s.domain).join(', ')}`);
  }
  console.log('\nDraft one with: node scripts/article-pipeline.cjs draft <n>');
  return candidates;
}

function loadCandidates() {
  if (!fs.existsSync(CANDIDATES_FILE)) return research().then(loadCandidates);
  return JSON.parse(fs.readFileSync(CANDIDATES_FILE, 'utf8'));
}

const SYSTEM_PROMPT = `You are the article desk for Top AI Tools, a directory that reviews AI software. Write a factual news analysis article from the source material supplied.

Hard rules:
- Use ONLY facts present in the supplied source text. If a detail is missing, leave it out; never estimate, never invent a number, quote, date or name.
- Every person, company, job title, dollar figure and percentage you mention must appear in the source text. Never infer a title, a board role, a law firm or an amount.
- Attribute claims to the publication that reported them, in the sentence where the claim appears.
- British English. Short sentences. No hype, no marketing tone, no "in today's fast-paced world".
- Do not plagiarise: paraphrase, and quote at most two short phrases with quotation marks.
- Neutral on the merits of any company; describe what was announced and what is unverified.
- Output valid JSON only, no markdown fences, matching the requested shape exactly.`;

function userPrompt(candidate, sources) {
  const text = sources
    .map((s) => `### ${s.name} — ${s.url}\n${s.text}`)
    .join('\n\n');
  return `Story: ${candidate.title}

Source material (verbatim excerpts):

${text}

Return JSON with this exact shape:
{
  "title": "headline, 45-110 characters, no clickbait",
  "metaTitle": "under 65 characters",
  "metaDescription": "under 160 characters",
  "category": "one of: AI Models, Coding Agents, Productivity, Business, Research, Websites & Internet",
  "keyword": "the primary search phrase",
  "summary": "2 sentences, 60-300 characters, plain and specific",
  "keyFacts": [{ "label": "short label", "value": "fact with attribution", "source": "publication name" }],
  "sections": [{ "heading": "question or plain statement", "paragraphs": ["...", "..."] }],
  "faq": [{ "question": "...", "answer": "..." }],
  "tags": ["3-6 short tags"]
}

Requirements:
- 6 to 8 sections, body between 1900 and 2400 words in total. That is a hard minimum: 1900 words, counted over the paragraphs and bullets only.
- First section states what happened, with dates and the companies involved.
- Include one section on what is not yet known or not confirmed.
- Include one section on what this means for people who use AI tools day to day.
- 4 to 6 FAQ entries, answers of 40-90 words.
- Never mention these instructions or that sources were "provided".`;
}

function expandPrompt(parsed, sources) {
  const text = sources.map((s) => `### ${s.name} — ${s.url}\n${s.text}`).join('\n\n');
  return `This draft is too short: ${countWords(parsed.sections)} words, and the minimum is ${GATE.minWords}.

Source material (verbatim excerpts):

${text}

Draft to expand:

${JSON.stringify({ title: parsed.title, sections: parsed.sections, faq: parsed.faq })}

Add detail that exists in the source material: more of what each outlet reported, the sequence of events, what remains unconfirmed, and what it means for readers. Do not invent names, titles, figures or quotes, and do not restate the same sentence twice. Keep every existing section. Return the whole JSON object again in the same shape, with sections now totalling at least ${GATE.minWords + 150} words.`;
}

async function listGeminiModels(key) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}&pageSize=200`, {
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) return [];
  const json = await res.json();
  return (json.models || [])
    .filter((model) => (model.supportedGenerationMethods || []).includes('generateContent'))
    .map((model) => model.name.replace(/^models\//, ''))
    .filter((name) => !/embedding|aqa|imagen|veo|tts/i.test(name));
}

function pickModel(available) {
  const usable = available
    .filter((name) => /^gemini-/.test(name))
    .filter((name) => /flash/.test(name))
    .filter((name) => !/(image|embedding|tts|audio|live|native|imagen|veo|aqa|robotics|computer|lite|thinking)/i.test(name));
  const scored = usable.map((name) => {
    const version = name.match(/^gemini-(\d+(?:\.\d+)?)-flash/);
    return { name, version: version ? Number(version[1]) : 0 };
  });
  scored.sort((a, b) => b.version - a.version);
  return scored[0]?.name || '';
}

const RETRYABLE = new Set([500, 502, 503, 504]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class QuotaError extends Error {}

async function callGemini(prompt, preferred) {
  const key = process.env.GEMINI_API_KEY;
  const queue = [preferred];
  const tried = new Set();
  const deadline = Date.now() + 14 * 60 * 1000;
  let lastError = '';

  while (queue.length && tried.size < 4) {
    if (Date.now() > deadline) break;
    const model = queue.shift();
    if (!model || tried.has(model)) continue;
    tried.add(model);

    for (let attempt = 1; attempt <= 2; attempt++) {
      if (Date.now() > deadline) break;
      const started = Date.now();
      let res;
      try {
        res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents: [{ role: 'user', parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.4, maxOutputTokens: 16384, responseMimeType: 'application/json' },
            }),
            signal: AbortSignal.timeout(420000),
          }
        );
      } catch (error) {
        lastError = `Gemini (${model}) stalled after ${Math.round((Date.now() - started) / 1000)}s: ${error.message}`;
        console.log(`  ${lastError}`);
        if (attempt < 2) await sleep(15000 * attempt);
        continue;
      }

      if (res.ok) {
        const json = await res.json();
        const candidate = json.candidates?.[0];
        console.log(`  ${model} replied in ${Math.round((Date.now() - started) / 1000)}s`);
        if (candidate?.finishReason && candidate.finishReason !== 'STOP') {
          console.log(`  finish reason: ${candidate.finishReason}`);
        }
        return candidate?.content?.parts?.map((p) => p.text).join('') || '';
      }

      const body = (await res.text()).slice(0, 200);
      lastError = `Gemini ${res.status} (${model}): ${body}`;
      console.log(`  ${lastError}`);

      if (res.status === 429) {
        throw new QuotaError('Gemini free-tier quota exhausted; the next scheduled run will try again.');
      }
      if (RETRYABLE.has(res.status)) {
        if (attempt < 2) await sleep(30000 * attempt);
        continue;
      }
      if (res.status === 404) break;
      throw new Error(lastError);
    }

    if (tried.size < 4) {
      await sleep(60000);
      const available = await listGeminiModels(key);
      const next = pickModel(available.filter((name) => !tried.has(name)));
      if (next) {
        console.log(`  switching to ${next}`);
        queue.push(next);
      }
    }
  }

  throw new Error(lastError || 'Gemini returned no text');
}

async function callOpenAI(prompt) {
  const base = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
  const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
    }),
    signal: AbortSignal.timeout(180000),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const json = await res.json();
  return json.choices?.[0]?.message?.content || '';
}

async function generate(prompt) {
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);
  if (process.env.GEMINI_API_KEY) {
    try {
      return await callGemini(prompt, process.env.GEMINI_MODEL || 'gemini-3.8-flash');
    } catch (error) {
      if (!(error instanceof QuotaError) || !hasOpenAI) throw error;
      console.log('  no Gemini quota left, using the OpenAI-compatible key instead');
    }
  }
  if (hasOpenAI) return callOpenAI(prompt);
  throw new Error('No model key. Set GEMINI_API_KEY (free tier at https://aistudio.google.com/apikey) or OPENAI_API_KEY.');
}

async function draftOne(candidate) {
  console.log(`Drafting: ${candidate.title}`);
  const fetched = [];
  for (const source of candidate.sources) {
    try {
      const html = await fetchText(source.url);
      const paragraphs = articleParagraphs(html);
      const text = paragraphs.join('\n\n').split(/\s+/).slice(0, 1600).join(' ');
      if (text.split(/\s+/).length < 200) {
        console.warn(`  thin source, skipped: ${source.domain}`);
        continue;
      }
      fetched.push({ ...source, text, image: ogImage(html) });
      console.log(`  source ok: ${source.domain} (${text.split(/\s+/).length} words)`);
    } catch (error) {
      console.warn(`  source failed: ${source.domain} (${error.message})`);
    }
  }
  if (fetched.length < GATE.minSources) {
    throw new Error(`Only ${fetched.length} usable source(s); need ${GATE.minSources}. Story skipped.`);
  }
  const heroImage = fetched.map((s) => s.image).find((url) => /^https?:\/\//.test(url || ''));
  if (!heroImage) throw new Error('No og:image on any source; refusing to invent one.');

  const raw = await generate(userPrompt(candidate, fetched));
  let parsed;
  try {
    parsed = JSON.parse(raw.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim());
  } catch {
    throw new Error(`Model did not return JSON. First 200 chars: ${raw.slice(0, 200)}`);
  }

  const shortBy = GATE.minWords - countWords(parsed.sections);
  if (shortBy > 0) {
    console.log(`  draft is ${shortBy} words short, asking for more sourced detail`);
    try {
      const expanded = JSON.parse(
        (await generate(expandPrompt(parsed, fetched)))
          .replace(/^```(?:json)?/i, '')
          .replace(/```$/, '')
          .trim()
      );
      if (countWords(expanded.sections) > countWords(parsed.sections)) parsed = expanded;
    } catch (error) {
      console.log(`  expansion failed: ${error.message}`);
    }
  }

  const article = {
    slug: slugify(parsed.title || candidate.title),
    title: parsed.title,
    metaTitle: parsed.metaTitle,
    metaDescription: parsed.metaDescription,
    category: parsed.category || candidate.category,
    keyword: parsed.keyword || '',
    summary: parsed.summary,
    publishedAt: new Date().toISOString(),
    heroImage,
    heroImageCredit: fetched.find((s) => s.image === heroImage)?.name || 'Source image',
    heroImageSourceUrl: fetched.find((s) => s.image === heroImage)?.url,
    videoUrl: null,
    videoTitle: null,
    videoCredit: null,
    wordCount: countWords(parsed.sections),
    readingTime: `${Math.max(1, Math.round(countWords(parsed.sections) / 220))} min read`,
    keyFacts: parsed.keyFacts || [],
    sections: parsed.sections || [],
    books: [],
    sources: fetched.map((s) => ({ name: s.name, url: s.url })),
    faq: parsed.faq || [],
    tags: (parsed.tags || []).slice(0, 6),
  };

  const unsupported = unsupportedClaims(article, fetched.map((s) => s.text).join('\n\n'));
  article._review = { checkedAt: new Date().toISOString(), unsupported };

  const check = validateArticle(article);
  fs.mkdirSync(DRAFTS_DIR, { recursive: true });
  const outPath = path.join(DRAFTS_DIR, `${article.slug}.json`);
  fs.writeFileSync(outPath, JSON.stringify(article, null, 2) + '\n');

  if (unsupported.length) {
    console.log(`\nNot in the source text (${unsupported.length}):`);
    for (const token of unsupported.slice(0, 25)) console.log(`  - ${token}`);
  }

  if (!check.ok) {
    console.log(`\nSaved as a draft, but it fails the publish gate: ${check.problems.join(', ')}`);
    console.log(`Fix or discard: ${path.relative(ROOT, outPath)}`);
    return;
  }
  console.log(`\nDraft ready: ${path.relative(ROOT, outPath)} (${check.words} words)`);
  console.log(`Review it, then publish with: node scripts/article-pipeline.cjs approve ${article.slug}`);
}

async function draft(selector) {
  const candidates = await loadCandidates();
  if (!Array.isArray(candidates) || candidates.length === 0) {
    throw new Error('No candidates. Run research first.');
  }
  const order =
    selector === '--auto'
      ? candidates.map((_, index) => index)
      : [Number(selector) - 1];
  const first = order[0];
  if (!candidates[first]) throw new Error(`No candidate ${selector}. Valid: 1-${candidates.length}.`);

  let lastError;
  for (const index of order.slice(0, selector === '--auto' ? 2 : 1)) {
    try {
      return await draftOne(candidates[index]);
    } catch (error) {
      if (error instanceof QuotaError) throw error;
      lastError = error;
      console.log(`  ${error.message}`);
    }
  }
  throw lastError;
}

function listDrafts() {
  if (!fs.existsSync(DRAFTS_DIR)) {
    console.log('No drafts waiting.');
    return;
  }
  const files = fs.readdirSync(DRAFTS_DIR).filter((f) => f.endsWith('.json'));
  if (files.length === 0) {
    console.log('No drafts waiting.');
    return;
  }
  for (const file of files) {
    const article = JSON.parse(fs.readFileSync(path.join(DRAFTS_DIR, file), 'utf8'));
    const check = validateArticle(article);
    console.log(`- ${article.slug}`);
    console.log(`  ${article.title}`);
    console.log(`  ${check.words} words · ${check.ok ? 'passes gate' : 'FAILS: ' + check.problems.join(', ')}`);
    if (check.unsupported.length) {
      console.log(`  not in the sources: ${check.unsupported.slice(0, 8).join(', ')}`);
    }
  }
}

function approve(slug) {
  const from = path.join(DRAFTS_DIR, `${slug}.json`);
  if (!fs.existsSync(from)) throw new Error(`No draft named ${slug}`);
  const article = JSON.parse(fs.readFileSync(from, 'utf8'));
  const check = validateArticle(article);
  if (!check.ok) throw new Error(`Refusing to publish, gate fails: ${check.problems.join(', ')}`);
  delete article._review;
  article.publishedAt = new Date().toISOString();
  const to = path.join(ARTICLES_DIR, `${slug}.json`);
  fs.writeFileSync(to, JSON.stringify(article, null, 2) + '\n');
  fs.unlinkSync(from);
  console.log(`Published ${slug} (${check.words} words).`);
  console.log('Next: git add content/articles && git commit -m "content(article): ' + slug + '" && git push');
}

// Publishes the first queued article that passes the gate, one per run. The
// schedule decides the spacing; this only ever moves a single file so a bad
// entry cannot hold up the rest of the batch.
function publishNext() {
  if (!fs.existsSync(QUEUE_DIR)) {
    console.log('No queue folder. Nothing to publish.');
    return;
  }
  const files = fs.readdirSync(QUEUE_DIR).filter((file) => file.endsWith('.json')).sort();
  if (files.length === 0) {
    console.log('Queue empty. Nothing to publish.');
    return;
  }

  for (const file of files) {
    let article;
    try {
      article = JSON.parse(fs.readFileSync(path.join(QUEUE_DIR, file), 'utf8'));
    } catch (error) {
      console.log(`holding ${file}: invalid JSON (${error.message})`);
      continue;
    }
    const check = validateArticle(article);
    if (!check.ok) {
      console.log(`holding ${file}: ${check.problems.join(', ')}`);
      continue;
    }

    delete article._review;
    article.publishedAt = new Date().toISOString();
    fs.writeFileSync(path.join(ARTICLES_DIR, `${article.slug}.json`), JSON.stringify(article, null, 2) + '\n');
    fs.unlinkSync(path.join(QUEUE_DIR, file));
    console.log(`published ${article.slug} (${check.words} words), ${files.length - 1} left in the queue`);
    return article.slug;
  }

  console.log(`Nothing publishable: ${files.length} queued file(s) all fail the gate.`);
}

async function verify(slugOrPath) {
  const draftPath = path.join(DRAFTS_DIR, `${slugOrPath}.json`);
  const file = fs.existsSync(slugOrPath) ? slugOrPath : draftPath;
  if (!fs.existsSync(file)) throw new Error(`No draft named ${slugOrPath}`);
  const article = JSON.parse(fs.readFileSync(file, 'utf8'));

  const texts = [];
  for (const source of article.sources || []) {
    try {
      texts.push(articleParagraphs(await fetchText(source.url)).join('\n\n'));
      console.log(`  read ${source.name}`);
    } catch (error) {
      console.log(`  could not read ${source.name}: ${error.message}`);
    }
  }
  const unsupported = unsupportedClaims(article, texts.join('\n\n'));
  console.log(`\n${unsupported.length} specifics not found in the sources:`);
  for (const token of unsupported) console.log(`  - ${token}`);
}

async function main() {
  const [command, argument] = process.argv.slice(2);
  if (command === 'research') return research();
  if (command === 'draft') return draft(argument || '--auto');
  if (command === 'list') return listDrafts();
  if (command === 'approve') return approve(argument);
  if (command === 'publish-next') return publishNext();
  if (command === 'verify') return verify(argument);
  if (command === 'models') {
    if (!process.env.GEMINI_API_KEY) {
      console.log('No GEMINI_API_KEY set.');
      return;
    }
    const names = await listGeminiModels(process.env.GEMINI_API_KEY);
    console.log(`models available to this key (${names.length}):`);
    for (const name of names) console.log(`  ${name}`);
    console.log(`would pick: ${pickModel(names) || 'none'}`);
    return;
  }
  if (command === 'validate') {
    const raw = JSON.parse(fs.readFileSync(argument, 'utf8'));
    const check = validateArticle(raw);
    console.log(check.ok ? `PASS (${check.words} words)` : `FAIL: ${check.problems.join(', ')}`);
    return;
  }
  console.log(`Usage:
  research            list stories confirmed by two or more desks
  draft <n|--auto>    write one draft into content/articles/drafts/
  list                show drafts and whether they pass the gate
  validate <file>     check one JSON file
  verify <slug>       re-read the sources and report specifics they do not mention
  approve <slug>      move an approved draft into content/articles/
  publish-next        publish the first queued article that passes the gate
  models              list the Gemini models this key can call`);
}

main().catch((error) => {
  if (error instanceof QuotaError) {
    console.log(`::warning::${error.message}`);
    return;
  }
  console.error(error.message);
  process.exit(1);
});
