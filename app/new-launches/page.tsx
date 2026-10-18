import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Newly Launched AI Tools (Latest Releases) | Top AI Tools',
  description: 'Real-time tracking of the newest artificial intelligence models, apps, and developer agents recently launched and benchmarked.',
  alternates: {
    canonical: 'https://www.topai-tools.org/new-launches',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function NewLaunchesPage() {
  // Query exactly 10 most newly submitted/launched tools
  const { data: tools } = await supabase
    .from('tools')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  const freshTools = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased">
      <NavbarHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="border-b border-slate-800 pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            Real-Time Automated Radar • 10 Latest Additions
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Newly Launched AI
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl">
            Live feed tracking the latest 10 models and tools published. As new tools are indexed, older tools transition automatically into the full directory archive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {freshTools.map((tool, idx) => (
            <div
              key={tool.id || tool.slug}
              className="bg-[#0b0f19] border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col justify-between transition group shadow-lg shadow-emerald-500/5"
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Release #{idx + 1}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {new Date(tool.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <span className="text-xs font-black text-amber-400">★ {tool.rating}</span>
                </div>

                <h2 className="text-xl font-bold text-white group-hover:text-emerald-400 transition">
                  {tool.name}
                </h2>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {tool.description}
                </p>
                {tool.best_for && (
                  <p className="mt-3 text-[11px] text-slate-500">
                    <span className="text-slate-400 font-semibold">Best for:</span> {tool.best_for}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                  {tool.category}
                </span>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition shadow-lg shadow-emerald-500/20"
                >
                  Open Benchmarks →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}