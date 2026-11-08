import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';
import { getCachedLiveNewsFeed } from '@/lib/news-engine';
import { getAllArticles } from '@/lib/article-store';
import { getAlternativesSlugs } from '@/lib/alternatives-content';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
);

const BASE_URL = 'https://www.topai-tools.org';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Static Core Pages & High-Intent Guides
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}`,
      lastModified: new Date(),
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
      lastModified: new Date(),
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
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/perplexity-sonar-api`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/guides/brave-search-api`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guides/exa-api`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // 2. Dynamic Authentic Tools from Supabase (Selecting valid columns)
  const { data: tools } = await supabase
    .from('tools')
    .select('slug, created_at')
    .not('slug', 'is', null);

  const toolRoutes: MetadataRoute.Sitemap = (tools || [])
    .filter((t) => !/-\d+$/.test(t.slug))
    .map((t) => ({
      url: `${BASE_URL}/tools/${t.slug}`,
      lastModified: t.created_at ? new Date(t.created_at) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  // 3. Live sourced stories — only pages that actually resolve today.
  const liveStories = await getCachedLiveNewsFeed();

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
  const curatedSlugs = new Set(getAlternativesSlugs());
  const alternativeRoutes: MetadataRoute.Sitemap = getAlternativesSlugs().map((slug) => ({
    url: `${BASE_URL}/alternatives/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Generic per-tool alternatives pages (same-category comparisons). Every
  // tool page links to these; listing them in the sitemap gets Google to
  // crawl them instead of leaving them "discovered - currently not indexed".
  const genericAlternativeRoutes: MetadataRoute.Sitemap = (tools || [])
    .filter((t) => !/-\d+$/.test(t.slug) && !curatedSlugs.has(t.slug))
    .map((t) => ({
      url: `${BASE_URL}/alternatives/${t.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    }));

  return [...staticRoutes, ...toolRoutes, ...articleRoutes, ...alternativeRoutes, ...genericAlternativeRoutes, ...newsRoutes];
}