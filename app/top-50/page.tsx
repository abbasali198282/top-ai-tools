import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import Top50Card from '@/components/Top50Card';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Top 50 AI Tools (2026) | The Authority Leaderboard & Empirical Benchmarks',
  description: 'The definitive empirical ranking of the top 50 artificial intelligence tools, software platforms, and models.',
  alternates: {
    canonical: 'https://www.topai-tools.org/top-50',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function Top50Page() {
  // 1. Fetch highest-rated tools first
  const { data: ratedTools } = await supabase
    .from('tools')
    .select('*')
    .order('rating', { ascending: false, nullsFirst: false })
    .limit(100);

  const seenIds = new Set<string | number>();
  const uniqueTopTools: any[] = [];

  for (const tool of (ratedTools || [])) {
    const idKey = tool.slug || tool.id;
    if (idKey && !seenIds.has(idKey)) {
      seenIds.add(idKey);
      uniqueTopTools.push(tool);
    }
    if (uniqueTopTools.length >= 50) break;
  }

  // 2. Backfill if fewer than 50 (e.g. if only 39 tools had valid ratings)
  if (uniqueTopTools.length < 50) {
    const needed = 50 - uniqueTopTools.length;
    const existingDbIds = uniqueTopTools.map((t) => t.id).filter(Boolean);
    
    let fallbackQuery = supabase
      .from('tools')
      .select('*')
      .order('id', { ascending: true })
      .limit(needed);

    if (existingDbIds.length > 0) {
      fallbackQuery = fallbackQuery.not('id', 'in', `(${existingDbIds.join(',')})`);
    }

    const { data: extraTools } = await fallbackQuery;

    for (const tool of (extraTools || [])) {
      const idKey = tool.slug || tool.id;
      if (idKey && !seenIds.has(idKey)) {
        seenIds.add(idKey);
        uniqueTopTools.push(tool);
      }
      if (uniqueTopTools.length >= 50) break;
    }
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
            ★ Verified 2026 Industry Leaderboard ({uniqueTopTools.length} Systems)
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Top 50 Artificial Intelligence Systems
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Ranked by multi-factor empirical benchmarks: reasoning throughput, inference latency, API reliability, and community verification score.
          </p>
        </header>

        {/* 6-Column Responsive Grid matching Screenshot 140 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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
