import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import TopToolIconCard from '@/components/TopToolIconCard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Top 50 AI Tools Leaderboard (2026 Rankings) | Top AI Tools',
  description: 'The definitive top 50 ranked artificial intelligence software platforms, evaluated by capability, accuracy benchmarks, and community trust.',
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
    .order('review_count', { ascending: false })
    .limit(50);

  const topTools = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased">
      <NavbarHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <header className="border-b border-slate-800 pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            ★ Official Leaderboard • Top 50 AI Platforms
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Top 50 AI Tools
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Empirically benchmarked models and platforms ranked by performance, real-world throughput, and community adoption.
          </p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {topTools.map((tool: any, index: number) => (
            <TopToolIconCard
              key={tool.id || index}
              rank={index + 1}
              name={tool.name}
              websiteUrl={tool.website_url}
              tagline={tool.tagline || tool.description}
              slug={tool.slug}
              iconUrl={tool.icon_url || tool.logo_url}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
