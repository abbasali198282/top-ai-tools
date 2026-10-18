import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const siteUrl = 'https://www.topai-tools.org';

  // 1. Fetch all tools
  const { data: tools } = await supabase
    .from('tools')
    .select('slug, created_at')
    .order('created_at', { ascending: false });

  const toolEntries: MetadataRoute.Sitemap = (tools || []).map((t) => ({
    url: `${siteUrl}/tools/${t.slug}`,
    lastModified: new Date(t.created_at || Date.now()),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 2. Fetch all published benchmark articles
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, published_at')
    .order('published_at', { ascending: false });

  const articleEntries: MetadataRoute.Sitemap = (articles || []).map((a) => ({
    url: `${siteUrl}/articles/${a.slug}`,
    lastModified: new Date(a.published_at || Date.now()),
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  // 3. Core Static and Category Directory Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${siteUrl}/top-50`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${siteUrl}/new-launches`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.95,
    },
    {
      url: `${siteUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/news`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  return [...staticPages, ...toolEntries, ...articleEntries];
}