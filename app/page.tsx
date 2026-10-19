import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import DirectoryToolCard from '@/components/DirectoryToolCard';
import NewsTicker from '@/components/NewsTicker';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Top AI Tools: 1,000+ Best AI Software, Reviews, Comparisons & Benchmarks (2026)',
  description: 'Explore comprehensive pricing comparisons, raw context benchmark scores, hands-on user feedback, and daily technology breakthroughs for LLMs, autonomous coding agents, and productivity copilots.',
  alternates: {
    canonical: 'https://www.topai-tools.org',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface HomePageProps {
  searchParams?: Promise<{ page?: string }> | { page?: string };
}

export default async function HomePage(props: HomePageProps) {
  const resolvedParams = await Promise.resolve(props.searchParams);
  const currentPage = Math.max(1, parseInt(resolvedParams?.page || '1', 10));
  const PAGE_SIZE = 24;
  const offset = (currentPage - 1) * PAGE_SIZE;

  const { data: tools, count } = await supabase
    .from('tools')
    .select('*', { count: 'exact' })
    .order('rating', { ascending: false })
    .range(offset, offset + PAGE_SIZE - 1);

  const totalIndexed = count || 1048;
  const totalPages = Math.ceil(totalIndexed / PAGE_SIZE);
  const toolList = tools || [];

  // Generate pagination page numbers array (e.g. 1, 2, 3, 4...)
  const visiblePages = [];
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + 4);
  for (let i = startPage; i <= endPage; i++) {
    visiblePages.push(i);
  }

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      
      {/* 1. TOP METADATA BAR */}
      <div className="border-b border-slate-800/80 bg-[#080b13] px-4 py-2 text-xs text-slate-400">
        <div className="max-w-[1700px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3">
            <span className="hover:text-slate-200 transition cursor-pointer">&lt;/&gt; JSON-LD Schema Inspector</span>
            <span className="text-slate-600">•</span>
            <span className="hover:text-slate-200 transition cursor-pointer">🛡️ Editorial Review Policy</span>
            <span className="text-slate-600">•</span>
            <span className="text-cyan-400 font-medium">🕒 Updated: Oct 2026 Live Index</span>
          </div>
          <div className="text-slate-400 font-mono text-[11px]">
            Canonical Authority v4.2
          </div>
        </div>
      </div>

      {/* 2. PRIMARY NAVBAR */}
      <header className="border-b border-slate-800/80 bg-[#070a12]/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1700px] mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-lg shadow-purple-500/20">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <span className="text-xl">⚡</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white tracking-tight">Top AI Tools</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 uppercase tracking-wider">
                  {totalIndexed.toLocaleString()} INDEXED
                </span>
              </div>
              <p className="text-[11px] text-slate-400 tracking-wide">
                The Authority Directory &amp; Benchmark
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-7 text-sm font-semibold text-slate-300">
            <Link href="/tools" className="hover:text-white transition">Directory</Link>
            <Link href="/top-50" className="hover:text-amber-400 transition flex items-center gap-1.5 text-slate-200">
              <span className="text-amber-400">★</span> Top 50
            </Link>
            <Link href="/new-launches" className="hover:text-emerald-400 transition flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              New Launched AI
            </Link>
            <Link href="/tools" className="hover:text-cyan-400 transition flex items-center gap-1.5">
              <span className="px-1.5 py-0.2 rounded text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300">NEW</span>
              Articles &amp; Benchmarks
            </Link>
            <Link href="/tools" className="hover:text-white transition">News</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/20 active:scale-95"
            >
              <span className="text-base font-black leading-none">＋</span> Submit Tool
            </Link>
          </div>
        </div>
      </header>

      {/* 3. ANIMATED MOVING NEWS TICKER */}
      <NewsTicker />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        
        {/* 4. HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto space-y-6 pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 shadow-inner">
            <span className="text-cyan-400 font-bold">{totalIndexed.toLocaleString()} Verified AI Tools Listed</span>
            <span className="text-slate-600">•</span>
            <span className="text-amber-400 font-bold">50 Best Curated Flags</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.15]">
            Top AI Tools: 1,000+ Best AI Software,<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
              Reviews, Comparisons &amp; Benchmarks
            </span>
          </h1>

          <div className="p-5 rounded-2xl bg-[#0a0f1d] border border-cyan-500/20 text-center space-y-2 max-w-3xl mx-auto shadow-xl">
            <p className="text-xs sm:text-[13px] text-cyan-400 font-semibold leading-relaxed">
              (Seo Experts Says : Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Explore comprehensive pricing comparisons, raw context benchmark scores, hands-on user feedback, and daily technology breakthroughs for LLMs, autonomous coding agents, multimodal generators, and productivity copilots.
            </p>
          </div>
        </section>

        {/* 5. 4-METRIC STATS GRID */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-[#090d18] border border-slate-800 text-center shadow-md">
            <span className="text-2xl sm:text-3xl font-black text-white block">{totalIndexed.toLocaleString()}</span>
            <span className="text-xs text-slate-400 font-medium">Indexed Tools</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#090d18] border border-slate-800 text-center shadow-md">
            <span className="text-2xl sm:text-3xl font-black text-amber-400 block">50 / Page</span>
            <span className="text-xs text-slate-400 font-medium">Paged Directory</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#090d18] border border-slate-800 text-center shadow-md">
            <span className="text-2xl sm:text-3xl font-black text-emerald-400 block">24/7 Live</span>
            <span className="text-xs text-slate-400 font-medium">Model Tracking</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#090d18] border border-slate-800 text-center shadow-md">
            <span className="text-2xl sm:text-3xl font-black text-cyan-400 block">99.4%</span>
            <span className="text-xs text-slate-400 font-medium">Benchmark Precision</span>
          </div>
        </section>

        {/* 6. QUICK INTENT FILTER PILLS */}
        <section className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto text-xs font-semibold">
          <span className="text-slate-400 uppercase tracking-wider text-[11px] mr-1">QUICK INTENT:</span>
          <Link href="/tools" className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition">
            All Tools
          </Link>
          <Link href="/tools?pricing=Free" className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition">
            🎁 100% Free Tools
          </Link>
          <Link href="/tools?license=open_source" className="px-3.5 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition">
            💡 Open Source Only
          </Link>
          <Link href="/tools?has_api=true" className="px-3.5 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20 transition">
            🧩 API Available
          </Link>
          <Link href="/tools?no_cc=true" className="px-3.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 transition">
            💳 No CC Required
          </Link>
        </section>

        {/* 7. LAUNCH COMPARISON ACTION BAR */}
        <section className="max-w-4xl mx-auto">
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0b1020] via-[#0d1427] to-[#0b1020] border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.15)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-lg">
                ⇄
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                  Compare Staged Tools (3/3 Selected)
                </h3>
                <p className="text-xs text-slate-400">
                  ChatGPT (GPT-4o) vs Claude 3.5 Sonnet vs DeepSeek V3
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/compare"
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition shadow-lg shadow-indigo-500/25 active:scale-95 inline-flex items-center gap-2"
              >
                Launch Comparison →
              </Link>
            </div>
          </div>
        </section>

        {/* 8. 6-COLUMN RESPONSIVE SQUIRCLE GRID */}
        <section className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-lg">★</span>
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                Top Rated AI Systems
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-medium">
              Showing Page {currentPage} of {totalPages}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {toolList.map((tool: any, index: number) => (
              <DirectoryToolCard
                key={tool.id || index}
                index={offset + index}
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

          {/* 9. INTERACTIVE NUMBERED PAGINATION (1, 2, 3, 4 ...) */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-8 border-t border-slate-800/80">
            {/* Previous Page Button */}
            {currentPage > 1 ? (
              <Link
                href={`/?page=${currentPage - 1}`}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
              >
                ← Prev
              </Link>
            ) : (
              <span className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-900/40 border border-slate-800/40 cursor-not-allowed">
                ← Prev
              </span>
            )}

            {/* First Page Link if scrolled far */}
            {startPage > 1 && (
              <>
                <Link
                  href="/?page=1"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
                >
                  1
                </Link>
                {startPage > 2 && <span className="text-slate-600 px-1">...</span>}
              </>
            )}

            {/* Page Number Pills (1, 2, 3, 4...) */}
            {visiblePages.map((pageNum) => (
              <Link
                key={pageNum}
                href={`/?page=${pageNum}`}
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition ${
                  pageNum === currentPage
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                    : 'text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {pageNum}
              </Link>
            ))}

            {/* Last Page Link if not reaching end */}
            {endPage < totalPages && (
              <>
                {endPage < totalPages - 1 && <span className="text-slate-600 px-1">...</span>}
                <Link
                  href={`/?page=${totalPages}`}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
                >
                  {totalPages}
                </Link>
              </>
            )}

            {/* Next Page Button */}
            {currentPage < totalPages ? (
              <Link
                href={`/?page=${currentPage + 1}`}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
              >
                Next →
              </Link>
            ) : (
              <span className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-900/40 border border-slate-800/40 cursor-not-allowed">
                Next →
              </span>
            )}
          </div>

        </section>

      </main>
    </div>
  );
}
