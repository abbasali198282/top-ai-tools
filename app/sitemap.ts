import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: tools } = await supabase.from('tools').select('slug, created_at');

  const siteUrl = 'https://top-ai-tools-tau.vercel.app';

  const toolEntries: MetadataRoute.Sitemap = (tools || []).map((t) => ({
    url: `${siteUrl}/tools/${t.slug}`,
    lastModified: new Date(t.created_at || Date.now()),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...toolEntries,
  ];
}