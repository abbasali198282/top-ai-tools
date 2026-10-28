import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';

/**
 * Single source of truth for the "N INDEXED" badge.
 * Both the home header and the shared NavbarHeader read this, so the two
 * numbers can never drift apart again.
 */
export const FALLBACK_TOOL_COUNT = 1048;

export const getIndexedToolCount = cache(async (): Promise<number> => {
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
});
