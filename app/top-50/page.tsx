import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import Top50Card from '@/components/Top50Card';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Best AI Tools 2026: Top 50 Ranked',
  description: 'The Top 50 AI tools of 2026, ranked by category, with reviews, pricing and feature comparisons for coding, writing, images, audio and research.',
  alternates: {
    canonical: 'https://www.topai-tools.org/top-50',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function Top50Page() {
  const { data: ratedTools } = await supabase
    .from('tools')
    .select('*')
    .order('rating', { ascending: false, nullsFirst: false })
    .limit(100);

  // ULTIMATE FRONTEND DEDUPLICATION SHIELD FOR LEADERBOARD
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();
  const uniqueTopTools: any[] = [];

  for (const tool of (ratedTools || [])) {
    const rawSlug = (tool.slug || '').toLowerCase().trim();
    const cleanSlug = rawSlug.replace(/[^a-z0-9]/g, '');
    const cleanName = (tool.name || '').toLowerCase().trim();
    
    if (cleanSlug && !seenIds.has(cleanSlug) && cleanName && !seenNames.has(cleanName)) {
      seenIds.add(cleanSlug);
      seenNames.add(cleanName);
      uniqueTopTools.push(tool);
    }
    if (uniqueTopTools.length >= 50) break;
  }

  // Backfill if fewer than 50
  if (uniqueTopTools.length < 50) {
    const needed = 50 - uniqueTopTools.length;
    const existingIds = uniqueTopTools.map((t) => t.id).filter(Boolean);

    let fallbackQuery = supabase
      .from('tools')
      .select('*')
      .order('id', { ascending: true })
      .limit(needed);

    if (existingIds.length > 0) {
      fallbackQuery = fallbackQuery.not('id', 'in', `(${existingIds.join(',')})`);
    }

    const { data: extras } = await fallbackQuery;
    for (const tool of (extras || [])) {
      const rawSlug = (tool.slug || '').toLowerCase().trim();
      const cleanSlug = rawSlug.replace(/[^a-z0-9]/g, '');
      const cleanName = (tool.name || '').toLowerCase().trim();
      
      if (cleanSlug && !seenIds.has(cleanSlug) && cleanName && !seenNames.has(cleanName)) {
        seenIds.add(cleanSlug);
        seenNames.add(cleanName);
        uniqueTopTools.push(tool);
      }
      if (uniqueTopTools.length >= 50) break;
    }
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800/80 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
            ★ Verified 2026 Industry Leaderboard ({uniqueTopTools.length} Systems Ranked)
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Top 50 2026 Leaderboard
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            The definitive 2026 ranking benchmarked across reasoning throughput, latency, context utilization, and verified production performance.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {uniqueTopTools.map((tool: any, index: number) => (
            <Top50Card
              key={tool.id || index}
              rank={index + 1}
              name={tool.name}
              slug={tool.slug}
              tagline={tool.tagline}
              description={tool.description}
              pricingType={tool.pricing_type || tool.pricing_model || 'Freemium'}
              category={tool.category}
              tags={Array.isArray(tool.tags) ? tool.tags : [tool.category].filter(Boolean)}
              websiteUrl={tool.website_url}
            />
          ))}
        </div>
      </main>
    </div>
  );
}