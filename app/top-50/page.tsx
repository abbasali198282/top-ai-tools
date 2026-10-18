import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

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
  // Query top 50 by highest rating, then highest review count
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
        <div className="border-b border-slate-800 pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-3">
            ★ Official Leaderboard • 50 Elite Models & Platforms
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Top 50 AI Tools Rankings
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-3xl">
            (Seo Experts Says : Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
          </p>
        </div>

        <div className="space-y-3">
          {topTools.map((tool, index) => (
            <div
              key={tool.id || tool.slug}
              className="bg-[#0b0f19] border border-slate-800/80 hover:border-amber-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition group"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                  index === 0 ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30' :
                  index === 1 ? 'bg-slate-300 text-slate-950' :
                  index === 2 ? 'bg-amber-700 text-white' :
                  'bg-slate-900 border border-slate-800 text-slate-400'
                }`}>
                  #{index + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-bold text-white group-hover:text-amber-400 transition">
                      {tool.name}
                    </h2>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-900 text-slate-400 border border-slate-800">
                      {tool.category}
                    </span>
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-0.5">
                      ★ {tool.rating}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                    {tool.tagline || tool.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                <span className="text-xs font-semibold text-emerald-400">{tool.pricing_type}</span>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="px-4 py-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 border border-slate-800 font-bold text-xs rounded-xl transition"
                >
                  View Benchmarks →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}