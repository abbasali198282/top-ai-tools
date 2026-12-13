import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';
import { getCachedLiveNewsFeed, isNewsStoryOnWire } from '@/lib/news-engine';
import { getAllArticles } from '@/lib/article-store';
import { getAlternativesSlugs } from '@/lib/alternatives-content';
import { CATEGORIES } from '@/lib/categories';
import { COMPARISON_PAIRS } from '@/lib/comparisons';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
);

const BASE_URL = 'https://www.topai-tools.org';


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Static Core Pages & High-Intent Guides
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}`,
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/news`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/reviews`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/alternatives`,
      lastModified: new Date('2026-10-29'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/compare`,
      lastModified: new Date('2026-10-29'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/free-ai-tools`,
      lastModified: new Date('2026-10-31'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/tavily-api`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/perplexity-sonar-api`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/brave-search-api`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/exa-api`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/top-50`,
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/new-launches`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/submit`,
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date('2026-12-13'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date('2026-10-20'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // 2. Category landing pages. Each one has its own title, description, intro
  // and tool list, so they are indexed independently of the homepage.
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${BASE_URL}/category/${category.slug}`,
    lastModified: new Date('2026-12-13'),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 3. Dynamic Authentic Tools from Supabase (Selecting valid columns)
  const { data: tools } = await supabase
    .from('tools')
    .select('slug, created_at')
    .not('slug', 'is', null);

  const toolRoutes: MetadataRoute.Sitemap = (tools || [])
    .filter((t) => !/-\d+$/.test(t.slug))
    .map((t) => ({
      url: `${BASE_URL}/tools/${t.slug}`,
      lastModified: t.created_at ? new Date(t.created_at) : new Date('2026-10-29'),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  // 3. Live sourced stories — only pages that actually resolve today, from a
  // publisher the wire still carries. Archived stories from retired desks are
  // left out.
  const liveStories = (await getCachedLiveNewsFeed()).filter(isNewsStoryOnWire);

  const newsRoutes: MetadataRoute.Sitemap = liveStories.map((story) => ({
    url: `${BASE_URL}/news/${story.id}`,
    lastModified: story.publishedAt ? new Date(story.publishedAt) : new Date(),
    changeFrequency: 'hourly',
    priority: 0.6,
  }));

  // 4. Original research dispatches published from the article desk.
  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${BASE_URL}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  // 5. Sourced alternatives comparisons written from vendor pricing pages.
  // Generic per-tool alternatives pages are deliberately NOT listed: they are
  // noindexed utility pages, and submitting them made Google crawl hundreds
  // of near-duplicate pages ("Crawled - currently not indexed").
  const alternativeRoutes: MetadataRoute.Sitemap = getAlternativesSlugs().map((slug) => ({
    url: `${BASE_URL}/alternatives/${slug}`,
    lastModified: new Date('2026-10-29'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // 6. Curated head-to-head comparison pages. Only the hand-picked pairs are
  // generated, so every URL here has a real page with recorded data behind it.
  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISON_PAIRS.map((pair) => ({
    url: `${BASE_URL}/compare/${pair.a}-vs-${pair.b}`,
    lastModified: new Date('2026-12-13'),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...toolRoutes,
    ...articleRoutes,
    ...comparisonRoutes,
    ...alternativeRoutes,
    ...newsRoutes,
  ];
}