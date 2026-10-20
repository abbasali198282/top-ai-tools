import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'AI Breaking News & Industry Archives | Top AI Tools (2026)',
  description: 'Daily real-time developments, model updates, and regulatory movements in artificial intelligence.',
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function NewsPage() {
  const { data: articles, error } = await supabase
    .from('news')
    .select('*')
    .order('published_at', { ascending: false });

  const newsList = articles || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="space-y-3">
          <nav className="flex items-center space-x-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">News &amp; Archives</span>
          </nav>

          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              AI Breaking News &amp; Industry Archives
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Live verified technical telemetry, model releases, and infrastructure movements.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {newsList.length === 0 ? (
            <div className="p-8 text-center text-slate-500 bg-[#0b101b] rounded-2xl border border-slate-800">
              No news items recorded in database. Ingest new articles into Supabase news table.
            </div>
          ) : (
            newsList.map((article: any) => {
              const dateStr = article.published_at 
                ? new Date(article.published_at).toLocaleDateString()
                : (article.created_at ? new Date(article.created_at).toLocaleDateString() : 'Live');

              const detailSlug = article.slug || String(article.id);
              const sourceLabel = article.source || 'Verified Source';
              const sourceLink = article.source_url || article.url || 'https://techcrunch.com';

              return (
                <div
                  key={article.id}
                  className="p-5 sm:p-6 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-slate-700/80 transition-all duration-200 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 group"
                >
                  <div className="space-y-2 flex-1 pr-0 sm:pr-4">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 font-bold text-[11px]">
                        {sourceLabel}
                      </span>
                      <span className="text-slate-500 text-[11px] font-mono">
                        {dateStr}
                      </span>
                    </div>

                    <Link href={'/news/' + detailSlug}>
                      <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug hover:text-cyan-400 transition cursor-pointer">
                        {article.title}
                      </h2>
                    </Link>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                      {article.summary || article.content || 'Read full analysis and technical impact.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                    <Link
                      href={'/news/' + detailSlug}
                      className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 rounded-xl transition shadow-md inline-flex items-center gap-1.5"
                    >
                      Full Story →
                    </Link>
                    <a
                      href={sourceLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-xl transition inline-flex items-center gap-1"
                      title="Open external source"
                    >
                      Source ↗
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}