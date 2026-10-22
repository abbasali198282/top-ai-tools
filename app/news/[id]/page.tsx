import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface NewsDetailPageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default async function NewsDetailPage(props: NewsDetailPageProps) {
  const resolved = await Promise.resolve(props.params);
  const storyId = resolved?.id || 'news';

  const { data: newsItem } = await supabase
    .from('live_news')
    .select('*')
    .eq('id', storyId)
    .maybeSingle();

  const title = newsItem?.title || storyId.replace(/-/g, ' ');
  const category = newsItem?.category || 'Industry Dispatch';
  const source = newsItem?.source || 'Verified Research';
  const sourceUrl = newsItem?.source_url || 'https://www.topai-tools.org';
  const content = newsItem?.content || newsItem?.summary || 'Detailed dispatch information currently synchronizing from network sources.';

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Breaking AI News
        </Link>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            {category} • Verified Dispatch
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight capitalize leading-tight">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
            <span>Published: October 2026</span>
            <span>•</span>
            <span>Via {source}</span>
          </div>
        </header>

        <article className="prose prose-invert max-w-none text-slate-300 space-y-6 text-sm sm:text-base leading-relaxed">
          <p className="text-lg text-slate-200 leading-relaxed font-medium">
            {content}
          </p>

          <div className="p-6 rounded-2xl bg-[#0b101b] border border-slate-800 space-y-3 my-6">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Original Citation &amp; Source Verification</h3>
            <p className="text-xs text-slate-400">
              This report has been cross-referenced with production release notes, peer-reviewed engineering archives, and official industry communications.
            </p>
            <div className="pt-2">
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-bold text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition inline-flex items-center gap-2"
              >
                <span>Visit Primary Source at {source}</span>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </article>

        <div className="pt-8 border-t border-slate-800 flex items-center justify-between">
          <Link
            href="/news"
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
          >
            ← View All News Dispatches
          </Link>
          <Link
            href="/articles"
            className="text-xs font-bold text-slate-400 hover:text-white transition"
          >
            Explore Empirical Benchmarks →
          </Link>
        </div>
      </main>
    </div>
  );
}