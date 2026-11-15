import fs from 'node:fs';
import path from 'node:path';

export interface KeyFact {
  label: string;
  value: string;
  source?: string;
}

export interface ArticleImageBlock {
  type: 'image';
  url: string;
  caption?: string;
  credit?: string;
}

export interface ArticleVideoBlock {
  type: 'video';
  url: string;
  title?: string;
  credit?: string;
}

export type ArticleBlock = ArticleImageBlock | ArticleVideoBlock;

export interface ArticleSection {
  heading: string;
  paragraphs: (string | ArticleBlock)[];
  bullets?: string[];
}

export interface BookReference {
  title: string;
  author: string;
  year?: string;
  link?: string;
  note?: string;
}

export interface ArticleSource {
  name: string;
  url: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface StoredArticle {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  category: string;
  keyword: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
  heroImage: string;
  heroImageCredit: string;
  heroImageSourceUrl?: string;
  videoUrl?: string | null;
  videoTitle?: string | null;
  videoCredit?: string | null;
  wordCount: number;
  readingTime: string;
  keyFacts: KeyFact[];
  sections: ArticleSection[];
  books: BookReference[];
  sources: ArticleSource[];
  faq: ArticleFaq[];
  tags: string[];
}

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');

function isUsableUrl(value: unknown): value is string {
  return typeof value === 'string' && /^https?:\/\//i.test(value) && value.length < 2048;
}

function isMediaBlock(value: unknown): value is ArticleBlock {
  if (!value || typeof value !== 'object') return false;
  const block = value as Record<string, unknown>;
  if (block.type !== 'image' && block.type !== 'video') return false;
  const url = block.url;
  return typeof url === 'string' && url.length <= 2048 && (/^https?:\/\//i.test(url) || url.startsWith('/articles/'));
}

function normalise(raw: unknown): StoredArticle | null {
  if (!raw || typeof raw !== 'object') return null;
  const a = raw as Record<string, unknown>;

  if (typeof a.slug !== 'string' || !/^[a-z0-9-]{3,120}$/.test(a.slug)) return null;
  if (typeof a.title !== 'string' || a.title.trim().length < 20) return null;
  if (typeof a.summary !== 'string' || a.summary.trim().length < 60) return null;
  if (!Array.isArray(a.sections) || a.sections.length < 4) return null;

  const sections: ArticleSection[] = a.sections
    .map((section) => {
      const s = section as Record<string, unknown>;
      if (typeof s.heading !== 'string' || !Array.isArray(s.paragraphs)) return null;
      const paragraphs = (s.paragraphs as unknown[]).filter(
        (p): p is string | ArticleBlock =>
          typeof p === 'string' ? p.trim().length > 40 : isMediaBlock(p)
      );
      if (!paragraphs.some((p) => typeof p === 'string')) return null;
      const bullets = Array.isArray(s.bullets)
        ? (s.bullets as unknown[]).filter((b): b is string => typeof b === 'string' && b.trim().length > 10)
        : undefined;
      return { heading: s.heading, paragraphs, bullets };
    })
    .filter(Boolean) as ArticleSection[];

  if (sections.length < 4) return null;

  const words = sections.reduce(
    (total, section) =>
      total +
      section.paragraphs
        .filter((p): p is string => typeof p === 'string')
        .join(' ')
        .split(/\s+/)
        .filter(Boolean).length +
      (section.bullets?.join(' ').split(/\s+/).filter(Boolean).length ?? 0),
    0
  );

  // A dispatch below 1,800 words is treated as incomplete and stays unpublished,
  // unless the file declares its own floor for a shorter author-supplied piece.
  const overrides = a.gateOverrides as { minWords?: unknown } | undefined;
  const minWords = Number(overrides?.minWords) || 1800;
  if (words < minWords) return null;

  const image = isUsableUrl(a.heroImage) ? a.heroImage : '';
  if (!image) return null;

  const published = typeof a.publishedAt === 'string' ? new Date(a.publishedAt) : new Date();
  if (Number.isNaN(published.getTime())) return null;

  const sources = Array.isArray(a.sources)
    ? (a.sources as unknown[])
        .map((source) => {
          const s = source as Record<string, unknown>;
          return typeof s.name === 'string' && isUsableUrl(s.url)
            ? { name: s.name, url: s.url }
            : null;
        })
        .filter(Boolean) as ArticleSource[]
    : [];

  if (sources.length < 2) return null;

  const books = Array.isArray(a.books)
    ? (a.books as unknown[])
        .map((book) => {
          const b = book as Record<string, unknown>;
          if (typeof b.title !== 'string' || typeof b.author !== 'string') return null;
          return {
            title: b.title.trim(),
            author: b.author.trim(),
            year: typeof b.year === 'string' ? b.year : undefined,
            link: isUsableUrl(b.link) ? b.link : undefined,
            note: typeof b.note === 'string' ? b.note : undefined,
          };
        })
        .filter(Boolean) as BookReference[]
    : [];

  const keyFacts = Array.isArray(a.keyFacts)
    ? (a.keyFacts as unknown[])
        .map((fact) => {
          const f = fact as Record<string, unknown>;
          if (typeof f.label !== 'string' || typeof f.value !== 'string') return null;
          return {
            label: f.label.trim(),
            value: f.value.trim(),
            source: typeof f.source === 'string' ? f.source : undefined,
          };
        })
        .filter(Boolean) as KeyFact[]
    : [];

  const faq = Array.isArray(a.faq)
    ? (a.faq as unknown[])
        .map((item) => {
          const f = item as Record<string, unknown>;
          return typeof f.question === 'string' && typeof f.answer === 'string'
            ? { question: f.question.trim(), answer: f.answer.trim() }
            : null;
        })
        .filter(Boolean) as ArticleFaq[]
    : [];

  const tags = Array.isArray(a.tags)
    ? (a.tags as unknown[]).filter((t): t is string => typeof t === 'string' && t.length < 40)
    : [];

  const videoUrl = isUsableUrl(a.videoUrl) ? a.videoUrl : null;

  return {
    slug: a.slug,
    title: a.title.trim(),
    metaTitle: typeof a.metaTitle === 'string' ? a.metaTitle : undefined,
    metaDescription:
      typeof a.metaDescription === 'string' ? a.metaDescription : a.summary.trim().slice(0, 300),
    category: typeof a.category === 'string' ? a.category : 'Technology',
    keyword: typeof a.keyword === 'string' ? a.keyword : '',
    summary: a.summary.trim(),
    publishedAt: published.toISOString(),
    updatedAt: typeof a.updatedAt === 'string' ? a.updatedAt : undefined,
    heroImage: image,
    heroImageCredit:
      typeof a.heroImageCredit === 'string' ? a.heroImageCredit : 'Image supplied by the cited source',
    heroImageSourceUrl: isUsableUrl(a.heroImageSourceUrl) ? a.heroImageSourceUrl : undefined,
    videoUrl,
    videoTitle: typeof a.videoTitle === 'string' ? a.videoTitle : null,
    videoCredit: typeof a.videoCredit === 'string' ? a.videoCredit : null,
    wordCount: typeof a.wordCount === 'number' && a.wordCount > 0 ? a.wordCount : words,
    readingTime: typeof a.readingTime === 'string' ? a.readingTime : `${Math.max(1, Math.round(words / 220))} min read`,
    keyFacts,
    sections,
    books,
    sources,
    faq,
    tags,
  };
}

function readArticles(): StoredArticle[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];

  const articles: StoredArticle[] = [];
  for (const file of fs.readdirSync(ARTICLES_DIR)) {
    if (!file.endsWith('.json') || file.startsWith('.')) continue;
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8'));
      const article = normalise(raw);
      if (article) articles.push(article);
    } catch {
      // A malformed draft must not take the whole index down.
    }
  }

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getAllArticles(): StoredArticle[] {
  return readArticles();
}

export function getArticleBySlug(slug: string): StoredArticle | null {
  return readArticles().find((article) => article.slug === slug) ?? null;
}

export function getRelatedArticles(slug: string, category: string, limit = 3): StoredArticle[] {
  const all = readArticles().filter((article) => article.slug !== slug);
  const sameCategory = all.filter((article) => article.category === category);
  return [...sameCategory, ...all.filter((article) => article.category !== category)].slice(0, limit);
}
