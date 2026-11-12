import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface NewsComment {
  id: string;
  author: string;
  role: string;
  timestamp: string;
  content: string;
  rating: number;
}

export interface NewsGalleryImage {
  url: string;
  caption: string;
}

export interface NewsStory {
  id: string;
  title: string;
  targetDomain: string;
  category: string;
  publishedAt: string;
  sourceName: string;
  sourceUrl: string;
  image: string;
  imageCredit?: string;
/** Additional artwork taken from the publisher's own article page. */
  gallery: NewsGalleryImage[];
  enrichedFromSource?: boolean;
  videoUrl: string;
  summary: string;
  readabilityScore: string;
  wordCount: number;
  seoKeywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  initialComments: NewsComment[];
}

/**
 * Excerpt limit. We publish the publisher's own wording up to this length and
 * link out for the rest — republishing 1,200 words of someone else's article
 * would be copyright infringement, not an SEO win.
 */
const MAX_EXCERPT_WORDS = 300;

/**
 * Longer excerpt pulled from the publisher's own article page for the story
 * view. Still an excerpt with attribution and a link back — not a mirror of the
 * article.
 */
const MAX_ARTICLE_WORDS = 350;
const MAX_GALLERY_IMAGES = 4;

/** Used only when a feed carries no usable artwork. Always credited on the page. */
const STOCK_BY_CATEGORY: Record<string, string[]> = {
  World: [
    'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',
  ],
  Business: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
  ],
  Technology: [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  ],
  AI: [
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
  ],
  Science: [
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80',
  ],
  Health: [
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=80',
  ],
  Sports: [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
  ],
};

function isUsableImage(url: string | null): url is string {
  if (!url) return false;
  if (!/^https?:\/\//i.test(url)) return false;
  if (/undefined|null/i.test(url)) return false;
  // Tracking pixels and spacers are not artwork.
  if (/pixel|tracking|spacer|transparent|blank\.(gif|png)/i.test(url)) return false;
  if (/\/1x1[./]/i.test(url)) return false;
  return true;
}

export interface NewsSource {
  url: string;
  name: string;
  domain: string;
  category: string;
}

/**
 * International desks. Each entry is a public RSS feed; the category shown on
 * the story is the desk it came from, not a guess about the story.
 */
export const NEWS_SOURCES: NewsSource[] = [
  { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', name: 'BBC World', domain: 'bbc.com', category: 'World' },
  { url: 'https://www.aljazeera.com/xml/rss/all.xml', name: 'Al Jazeera', domain: 'aljazeera.com', category: 'World' },
  { url: 'https://www.theguardian.com/world/rss', name: 'The Guardian', domain: 'theguardian.com', category: 'World' },
  { url: 'https://feeds.npr.org/1004/rss.xml', name: 'NPR World', domain: 'npr.org', category: 'World' },
  { url: 'https://feeds.bbci.co.uk/news/business/rss.xml', name: 'BBC Business', domain: 'bbc.com', category: 'Business' },
  { url: 'https://www.theguardian.com/uk/business/rss', name: 'The Guardian', domain: 'theguardian.com', category: 'Business' },
  { url: 'https://feeds.bbci.co.uk/news/technology/rss.xml', name: 'BBC Technology', domain: 'bbc.com', category: 'Technology' },
  { url: 'https://www.theguardian.com/uk/technology/rss', name: 'The Guardian', domain: 'theguardian.com', category: 'Technology' },
  { url: 'https://techcrunch.com/category/artificial-intelligence/feed/', name: 'TechCrunch AI', domain: 'techcrunch.com', category: 'AI' },
  { url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml', name: 'The Verge AI', domain: 'theverge.com', category: 'AI' },
  { url: 'https://venturebeat.com/category/ai/feed/', name: 'VentureBeat AI', domain: 'venturebeat.com', category: 'AI' },
  { url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', name: 'BBC Science', domain: 'bbc.com', category: 'Science' },
  { url: 'https://www.sciencedaily.com/rss/all.xml', name: 'ScienceDaily', domain: 'sciencedaily.com', category: 'Science' },
  { url: 'https://feeds.bbci.co.uk/news/health/rss.xml', name: 'BBC Health', domain: 'bbc.com', category: 'Health' },
  { url: 'https://feeds.npr.org/1128/rss.xml', name: 'NPR Health', domain: 'npr.org', category: 'Health' },
  { url: 'https://www.espn.com/espn/rss/news', name: 'ESPN', domain: 'espn.com', category: 'Sports' },
];

export function createSlugId(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 75);
}

function decodeEntities(input: string): string {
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
    // Double-encoded markup (&lt;p&gt;) becomes real tags after the pass above.
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const match = block.match(re);
  return match ? match[1] : '';
}

function extractAttr(block: string, tag: string, attr: string): string {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}[^>]*${attr}=["']([^"']+)["']`, 'i');
  const match = block.match(re);
  return match ? match[1] : '';
}

/** Feed HTML -> plain paragraphs, keeping the publisher's sentence order. */
function htmlToParagraphs(html: string): string[] {
  if (!html) return [];

  const withoutNoise = html
    // Unwrap CDATA first, otherwise the tag stripper eats the whole payload.
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<figure[\s\S]*?<\/figure>/gi, '\n')
    .replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');

  return withoutNoise
    .split('\n')
    .map((p) => decodeEntities(p))
    .filter((p) => p.length > 40);
}

function firstSentence(text: string, maxLength = 220): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;

  const cut = cleaned.slice(0, maxLength);
  const lastStop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  return lastStop > 80 ? cut.slice(0, lastStop + 1) : `${cut.trim()}…`;
}

function limitWords(paragraphs: string[], maxWords: number): string[] {
  const out: string[] = [];
  let count = 0;

  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (count >= maxWords) break;

    if (count + words.length <= maxWords) {
      out.push(paragraph);
      count += words.length;
    } else {
      out.push(`${words.slice(0, maxWords - count).join(' ')}…`);
      count = maxWords;
    }
  }

  return out;
}

/** Flesch Reading Ease — computed from the text we actually publish. */
function fleschReadingEase(text: string): number {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return 0;

  const sentences = Math.max(1, (text.match(/[.!?]+(\s|$)/g) || []).length);
  const syllables = words.reduce((total, word) => {
    const groups = word.toLowerCase().replace(/[^a-z]/g, '').match(/[aeiouy]+/g);
    return total + Math.max(1, groups ? groups.length : 1);
  }, 0);

  const score = 206.835 - 1.015 * (words.length / sentences) - 84.6 * (syllables / words.length);
  return Math.round(Math.min(100, Math.max(0, score)));
}

function extractImageUrl(itemXml: string, contentHtml: string): string | null {
  const candidates = [
    extractAttr(itemXml, 'media:content', 'url'),
    extractAttr(itemXml, 'media:thumbnail', 'url'),
    extractAttr(itemXml, 'enclosure', 'url'),
    (contentHtml.match(/<img[^>]+src=["']([^"']+)["']/i) || [])[1] || '',
  ].map((raw) => decodeEntities(raw));

  return candidates.find(isUsableImage) ?? null;
}

function extractVideoUrl(contentHtml: string): string {
  const match = contentHtml.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/
  );
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : '';
}

const ARTICLE_BOILERPLATE =
  /^(sign up|subscribe|follow us|read more|advertisement|share this|posts from this topic|this article (was|is)|image source|image caption|photograph:|video caption|©|copyright|support the guardian|most read|related:|listen to this article|getty images|all rights reserved)/i;

/** Publisher article HTML -> the publisher's own paragraphs. */
function extractArticleParagraphs(html: string, wholePage = false): string[] {
  const scope = wholePage
    ? html
    : html.match(/<article[\s\S]*?<\/article>/i)?.[0] ??
      html.match(/<main[\s\S]*?<\/main>/i)?.[0] ??
      html;

  const withoutScripts = scope
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ');

  return [...withoutScripts.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi)]
    .map((match) => decodeEntities(match[1]))
    .filter((paragraph) => paragraph.length > 60)
    .filter((paragraph) => !ARTICLE_BOILERPLATE.test(paragraph))
    .filter((paragraph, index, all) => all.indexOf(paragraph) === index);
}

function imageKey(url: string): string {
  try {
    const parsed = new URL(url);
    const segments = parsed.pathname.split('/').filter(Boolean);
    let file = segments.pop() ?? '';

    // Same photo, several widths (/240/, /932/, ...) or a CDN wrapper:
    // identify it by its real filename.
    if (!/\.[a-z0-9]{2,5}$/i.test(file) || /^(webp|jpe?g|png|gif|avif)$/i.test(file)) {
      const wrapped = parsed.searchParams.get('url');
      file = wrapped?.split('/').pop() || `${parsed.pathname}${parsed.search}`;
    }

    return `${parsed.host}/${file}`;
  } catch {
    return url;
  }
}

function extractOgImage(html: string): string {
  const raw =
    html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i)?.[1] ??
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ??
    '';
  return decodeEntities(raw);
}

/** Captioned figures from the article itself — the publisher's own artwork. */
function extractGalleryImages(html: string, heroImage: string): NewsGalleryImage[] {
  const scope =
    html.match(/<article[\s\S]*?<\/article>/i)?.[0] ??
    html.match(/<main[\s\S]*?<\/main>/i)?.[0] ??
    html;

  const figures = [...scope.matchAll(/<figure[\s\S]*?<\/figure>/gi)].map(
    (match) => match[0]
  );

  const seen = new Set<string>([imageKey(heroImage)]);
  const gallery: NewsGalleryImage[] = [];

  for (const figure of figures) {
    const tag = figure.match(/<img[^>]+>/i)?.[0] ?? '';
    const src = decodeEntities((tag.match(/src=["']([^"']+)/i) || [])[1] || '');
    const alt = (tag.match(/alt=["']([^"']*)/i) || [])[1] || '';
    const className = (tag.match(/class=["']([^"']*)/i) || [])[1] || '';

    if (!isUsableImage(src) || /\.svg(\?|$)/i.test(src)) continue;
    // Related cards, author avatars and promo tiles are not this report.
    if (/thumbnail|avatar|author|logo|icon|promo|banner|advert|card-block/i.test(`${className} ${alt}`)) {
      continue;
    }
    if (/\/(?:240|320|480)\//i.test(src)) continue;
    // Unsigned or tiny crops 401 at the CDN; only take display-size artwork.
    if (/[?&]s=none(?:&|$)/i.test(src)) continue;
    const widthParam = src.match(/[?&]width=(\d+)/i);
    if (widthParam && Number(widthParam[1]) < 600) continue;
    if (/^https?:\/\/i\.guim\.co\.uk\//i.test(src) && !/[?&]s=[a-f0-9]{16,}/i.test(src)) {
      continue;
    }

    const key = imageKey(src);
    if (seen.has(key)) continue;
    seen.add(key);

    const caption = decodeEntities(
      (figure.match(/<figcaption[\s\S]*?>([\s\S]*?)<\/figcaption>/i) || [])[1] || ''
    ).replace(/^image caption,?\s*/i, '');

    gallery.push({ url: src, caption: caption.slice(0, 200) });
    if (gallery.length >= MAX_GALLERY_IMAGES) break;
  }

  return gallery;
}

function extractPageVideo(html: string): string {
  // Only real embeds: scanning for watch links would pull in unrelated
  // recommendations from the page's sidebar.
  const iframe = html.match(
    /<iframe[^>]+src=["']([^"']*(?:youtube(?:-nocookie)?\.com\/embed\/|player\.vimeo\.com\/video\/)[^"']*)["']/i
  );
  return iframe ? decodeEntities(iframe[1]) : '';
}

/**
 * Reads the publisher's own article page once (cached for an hour) to add the
 * real description text, extra artwork and any video the feed left out.
 */
export async function enrichStoryFromSource(story: NewsStory): Promise<NewsStory> {
  if (story.enrichedFromSource) return story;

  try {
    const res = await fetch(story.sourceUrl, {
      next: { revalidate: 3600 },
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept-Language': 'en-GB,en;q=0.9',
      },
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) return story;

    const html = await res.text();
    const scoped = extractArticleParagraphs(html);
    const scopedWords = scoped.join(' ').split(/\s+/).filter(Boolean).length;
    // Live blogs keep their body outside <article>; widen the search when the
    // first pass comes back thin.
    const paragraphs = limitWords(
      scoped.length >= 3 && scopedWords >= 120
        ? scoped
        : extractArticleParagraphs(html, true),
      MAX_ARTICLE_WORDS
    );
    const body = paragraphs.join(' ');
    const words = body ? body.split(/\s+/).filter(Boolean).length : 0;

    // If the feed gave us no artwork, use the publisher's own lead image
    // instead of the generic stock fallback.
    const ogImage = extractOgImage(html);
    const useOgHero =
      story.imageCredit === 'Stock image (Unsplash)' && isUsableImage(ogImage);
    const image = useOgHero ? ogImage : story.image;
    const imageCredit = useOgHero ? undefined : story.imageCredit;

    const gallery = extractGalleryImages(html, image);
    const videoUrl = story.videoUrl || extractPageVideo(html);

    if (
      !useOgHero &&
      words <= story.wordCount &&
      gallery.length === 0 &&
      videoUrl === story.videoUrl
    ) {
      return story;
    }

    const sections: NewsStory['sections'] =
      words === 0
        ? story.sections
        : paragraphs.length <= 3
          ? [{ heading: `Reported by ${story.sourceName}`, paragraphs }]
          : [
              { heading: `Reported by ${story.sourceName}`, paragraphs: paragraphs.slice(0, 3) },
              { heading: 'More from the original report', paragraphs: paragraphs.slice(3) },
            ];

    return {
      ...story,
      summary: words > 0 ? firstSentence(paragraphs[0]) : story.summary,
      sections,
      wordCount: words > 0 ? words : story.wordCount,
      readabilityScore:
        words > 0
          ? `Flesch Reading Ease: ${fleschReadingEase(body)}`
          : story.readabilityScore,
      image,
      imageCredit,
      gallery,
      videoUrl,
      enrichedFromSource: true,
    };
  } catch {
    return story;
  }
}

function buildStoryFromItem(itemXml: string, source: NewsSource): NewsStory | null {
  const title = decodeEntities(extractTag(itemXml, 'title'));
  if (!title || title.length < 15) return null;

  const link =
    decodeEntities(extractTag(itemXml, 'link')) ||
    extractAttr(itemXml, 'link', 'href') ||
    `https://${source.domain}`;

  const publishedRaw =
    decodeEntities(extractTag(itemXml, 'pubDate')) ||
    decodeEntities(extractTag(itemXml, 'published')) ||
    decodeEntities(extractTag(itemXml, 'updated'));
  const publishedAt = publishedRaw && !isNaN(Date.parse(publishedRaw))
    ? new Date(publishedRaw).toISOString()
    : new Date().toISOString();

  const contentHtml =
    extractTag(itemXml, 'content:encoded') ||
    extractTag(itemXml, 'description') ||
    extractTag(itemXml, 'summary');

  const paragraphs = limitWords(htmlToParagraphs(contentHtml), MAX_EXCERPT_WORDS);
  const body = paragraphs.join(' ');
  const publishedLabel = new Date(publishedAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const summary =
    paragraphs.length > 0
      ? firstSentence(paragraphs[0])
      : `${source.name} published this headline on ${publishedLabel}. The desk's feed carries no article excerpt, so the full report stays at the original source.`;
  const id = createSlugId(title);

  const feedImage = extractImageUrl(itemXml, contentHtml);
  const categoryPool =
    STOCK_BY_CATEGORY[source.category] ?? STOCK_BY_CATEGORY.World;
  const stockIndex =
    id.split('').reduce((total, char) => total + char.charCodeAt(0), 0) %
    categoryPool.length;

  const sections: NewsStory['sections'] =
    paragraphs.length === 0
      ? []
      : paragraphs.length <= 3
        ? [{ heading: `Reported by ${source.name}`, paragraphs }]
        : [
            { heading: `Reported by ${source.name}`, paragraphs: paragraphs.slice(0, 3) },
            { heading: 'Further details', paragraphs: paragraphs.slice(3) },
          ];

  return {
    id,
    title,
    targetDomain: source.domain,
    category: source.category,
    publishedAt,
    sourceName: source.name,
    sourceUrl: link,
    image: feedImage ?? categoryPool[stockIndex],
    imageCredit: feedImage ? undefined : 'Stock image (Unsplash)',
    gallery: [],
    videoUrl: extractVideoUrl(contentHtml),
    summary,
    readabilityScore: body
      ? `Flesch Reading Ease: ${fleschReadingEase(body)}`
      : 'Headline only — no body text in feed',
    wordCount: body ? body.split(/\s+/).filter(Boolean).length : 0,
    seoKeywords: [source.category, source.name, source.domain],
    sections,
    initialComments: [],
  };
}

async function fetchSource(source: NewsSource): Promise<NewsStory[]> {
  try {
    const res = await fetch(source.url, {
      next: { revalidate: 300 },
      headers: { 'User-Agent': 'TopAITools-LiveNewsEngine/3.0 (+https://www.topai-tools.org)' },
    });
    if (!res.ok) return [];

    const xml = await res.text();
    const items = xml.match(/<item[\s\S]*?<\/item>|<entry[\s\S]*?<\/entry>/gi) || [];

    return items
      .slice(0, 5)
      .map((itemXml) => buildStoryFromItem(itemXml, source))
      .filter((story): story is NewsStory => story !== null);
  } catch {
    return [];
  }
}

/**
 * Pulls every desk in parallel and returns real, attributed stories.
 * Nothing is generated: no template paragraphs, no invented benchmarks,
 * no synthetic comments, no appended domain strings.
 */
export async function fetchLiveNewsFeed(): Promise<NewsStory[]> {
  const results = await Promise.allSettled(NEWS_SOURCES.map(fetchSource));

  const collected = results.flatMap((result) =>
    result.status === 'fulfilled' ? result.value : []
  );

  const unique = new Map<string, NewsStory>();
  for (const story of collected) {
    if (!unique.has(story.id)) unique.set(story.id, story);
  }

  const stories = Array.from(unique.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  await persistStories(stories);
  return stories;
}

/**
 * Shared five-minute cache for the feed. The ticker, the news index and the
 * sitemap all read through this so a burst of requests parses the desks once.
 */
export const getCachedLiveNewsFeed = unstable_cache(
  async () => fetchLiveNewsFeed(),
  ['live-news-feed'],
  { revalidate: 300, tags: ['live-news'] }
);

// The page and its generateMetadata both ask for the same story, so the
// per-request memo keeps the publisher enrichment from running twice.
export const getNewsStoryById = cache(async (id: string): Promise<NewsStory | null> => {
  const stories = await getCachedLiveNewsFeed();
  const live = stories.find((item) => item.id === id) ?? null;
  if (live) return enrichStoryFromSource(live);
  return getCachedArchivedStory(id);
});

/* ------------------------------------------------------------------------ */
/* Story archive                                                            */
/*                                                                          */
/* Feed items rotate out of their source RSS feeds after a news cycle,      */
/* which used to turn /news/[id] URLs into 404s or redirects within days of */
/* publication. Every story seen by the wire is upserted into news_stories  */
/* so published URLs keep resolving forever. Reads fall back to the archive */
/* when a story is no longer on the wire.                                   */
/* ------------------------------------------------------------------------ */

let archiveClient: SupabaseClient | null = null;

function getArchiveClient(): SupabaseClient | null {
  if (typeof window !== 'undefined') return null;
  if (archiveClient) return archiveClient;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url.includes('placeholder')) return null;
  archiveClient = createClient(url, key);
  return archiveClient;
}

async function persistStories(stories: NewsStory[]): Promise<void> {
  const client = getArchiveClient();
  if (!client || stories.length === 0) return;
  const rows = stories.map((story) => ({
    id: story.id,
    title: story.title,
    target_domain: story.targetDomain,
    category: story.category,
    source_name: story.sourceName,
    source_url: story.sourceUrl,
    image: story.image,
    published_at: story.publishedAt,
    story,
  }));
  const { error } = await client.from('news_stories').upsert(rows, { onConflict: 'id' });
  if (error) console.error('news archive upsert failed:', error.message);
}

async function getArchivedStory(id: string): Promise<NewsStory | null> {
  const client = getArchiveClient();
  if (!client) return null;
  const { data, error } = await client
    .from('news_stories')
    .select('story')
    .eq('id', id)
    .maybeSingle();
  if (error || !data?.story) return null;
  return { ...(data.story as NewsStory), enrichedFromSource: true };
}

const getCachedArchivedStory = unstable_cache(
  async (id: string) => getArchivedStory(id),
  ['archived-news-story'],
  { revalidate: 3600 }
);
