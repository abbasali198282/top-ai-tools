import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import Top50Card from '@/components/Top50Card';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Top 50 AI Tools Leaderboard (2026) | Top AI Tools',
  description: 'The definitive empirical ranking of the top 50 artificial intelligence tools, software, and platforms.',
  alternates: {
    canonical: 'https://www.topai-tools.org/top-50',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function Top50Page() {
  const { data: tools } = await supabase
    .from('tools')
    .select('*')
    .order('rating', { ascending: false })
    .limit(100);

  // De-duplicate tools so LangGraph, Descript, Magnific only appear once in Top 50
  const seenBrands = new Set<string>();
  const uniqueTopTools: any[] = [];

  for (const tool of (tools || [])) {
    const brandToken = (tool.name || '').toLowerCase().split(' ')[0].replace(/[^a-z0-9]/g, '');
    if (!seenBrands.has(brandToken)) {
      seenBrands.add(brandToken);
      uniqueTopTools.push(tool);
    }
    if (uniqueTopTools.length >= 50) break;
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10">
        <header className="border-b border-slate-800 pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-3">
            ★ Official Rankings • 2026 Edition
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Top 50 AI Tools Leaderboard
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Empirically benchmarked on user satisfaction, model throughput, accuracy, and enterprise adoption.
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
