import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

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
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // 2. Dynamic Authentic Tools from Supabase (Only clean slugs without numbers)
  const { data: tools } = await supabase
    .from('tools')
    .select('slug, updated_at')
    .not('slug', 'is', null);

  const toolRoutes: MetadataRoute.Sitemap = (tools || [])
    .filter((t) => !/-\d+$/.test(t.slug)) // Safety check to prevent numbered duplicates
    .map((t) => ({
      url: `${BASE_URL}/tools/${t.slug}`,
      lastModified: t.updated_at ? new Date(t.updated_at) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  // 3. Dynamic Permanent News Dispatches from Supabase
  const { data: newsItems } = await supabase
    .from('live_news')
    .select('id, published_at');

  const newsRoutes: MetadataRoute.Sitemap = (newsItems || []).map((n) => ({
    url: `${BASE_URL}/news/${n.id}`,
    lastModified: n.published_at ? new Date(n.published_at) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...toolRoutes, ...newsRoutes];
}