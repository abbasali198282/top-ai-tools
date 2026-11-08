import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { createClient } from '@supabase/supabase-js';

/**
 * Single source of truth for the "N INDEXED" badge.
 * Both the home header and the shared NavbarHeader read this, so the two
 * numbers can never drift apart again.
 */
export const FALLBACK_TOOL_COUNT = 100;

const fetchIndexedToolCount = unstable_cache(
  async (): Promise<number> => {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { count, error } = await supabase
        .from('tools')
        .select('id', { count: 'exact', head: true });

      if (error || !count) return FALLBACK_TOOL_COUNT;
      return count;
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
