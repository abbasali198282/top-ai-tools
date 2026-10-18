import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Complete AI Tools Directory (1,000+ Software Tools) | Top AI Tools',
  description: 'Browse the complete, searchable directory of verified AI software, models, coding agents, and productivity platforms.',
  alternates: {
    canonical: 'https://www.topai-tools.org/tools',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function ToolsDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;

  let query = supabase.from('tools').select('*').order('created_at', { ascending: false });

  if (category && category !== 'All') {
    query = query.ilike('category', `%${category}%`);
  }

  if (q) {
    query = query.or(`name.ilike.%${q}%,description.ilike.%${q}%,best_for.ilike.%${q}%`);
  }

  const { data: tools } = await query;
  const toolList = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased">
      <NavbarHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="border-b border-slate-800 pb-8 mb-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-3">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
            Full Repository • {toolList.length} Live Indexed AI Tools
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Complete AI Tools Directory
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl">
            Explore every verified artificial intelligence product, reasoning model, and developer agent indexed in our benchmark database.
          </p>
        </div>

        {/* Directory Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {toolList.map((tool) => (
            <div
              key={tool.id || tool.slug}
              className="bg-[#0b0f19] border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-5 flex flex-col justify-between transition group shadow-sm hover:shadow-indigo-500/10"
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {tool.category || 'AI Software'}
                  </span>
                  <span className="text-xs font-black text-amber-400 flex items-center gap-1">
                    ★ {tool.rating || '4.8'}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white group-hover:text-indigo-400 transition">
                  {tool.name}
                </h2>
                <p className="mt-2 text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {tool.description || tool.tagline}
                </p>
                {tool.best_for && (
                  <p className="mt-3 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-400">Best for:</span> {tool.best_for}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400">
                  {tool.pricing_type || 'Freemium'}
                </span>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition shadow-md shadow-indigo-600/20"
                >
                  Benchmarks →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}