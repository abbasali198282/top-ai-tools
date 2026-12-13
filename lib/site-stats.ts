import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { createClient } from '@supabase/supabase-js';

/**
 * Single source of truth for the "N INDEXED" badge.
 * Both the home header and the shared NavbarHeader read this, so the two
 * numbers can never drift apart again.
 *
 * Rows are deduplicated by slug and name exactly like the directory pages, so
 * the badge matches the number of tools a reader can actually open. A raw row
 * count would include the duplicate-slug rows removed everywhere else.
 */
export const FALLBACK_TOOL_COUNT = 100;

const fetchIndexedToolCount = unstable_cache(
  async (): Promise<number> => {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('tools')
        .select('id,slug,name')
        .order('id', { ascending: true })
        .limit(1000);

      if (error || !data) return FALLBACK_TOOL_COUNT;

      const seenIds = new Set<string>();
      const seenSlugs = new Set<string>();
      const seenNames = new Set<string>();
      let count = 0;

      for (const row of data) {
        const id = row.id;
        const cleanSlug = (row.slug || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
        const cleanName = (row.name || '').toLowerCase().trim();
        if (!cleanSlug || !cleanName) continue;
        if ((id && seenIds.has(id)) || seenSlugs.has(cleanSlug) || seenNames.has(cleanName)) continue;
        if (id) seenIds.add(id);
        seenSlugs.add(cleanSlug);
        seenNames.add(cleanName);
        count += 1;
      }

      return count || FALLBACK_TOOL_COUNT;
    } catch {
      return FALLBACK_TOOL_COUNT;
    }
  },
  ['indexed-tool-count'],
  // Cached for the life of the deployment: every hourly deploy recounts, and a
  // timed revalidation here would turn every page that renders the badge into
  // an ISR page that rewrites itself every hour.
  { revalidate: false, tags: ['tool-count'] }
);

export const getIndexedToolCount = cache(fetchIndexedToolCount);
