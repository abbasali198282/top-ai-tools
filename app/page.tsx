import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Props {
  searchParams: Promise<{ category?: string; filter?: string; q?: string; page?: string }>;
}

export default async function HomePage({ searchParams }: Props) {
  const { category, filter, q, page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 50;
  const from = (currentPage - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase.from('tools').select('*', { count: 'exact' });

  if (filter === 'top50') {
    query = query.eq('is_top_50', true);
  } else if (filter === 'free') {
    query = query.eq('pricing_type', 'Free');
  } else if (filter === 'open-source') {
    query = query.eq('pricing_type', 'Open Source');
  } else if (filter === 'no-cc') {
    query = query.eq('no_cc_required', true);
  } else if (filter === 'api') {
    query = query.eq('api_available', true);
  }

  if (category) {
    query = query.eq('category', category);
  }
  if (q) {
    query = query.ilike('name', `%${q}%`);
  }

  const { data: tools, count } = await query
    .order('rating', { ascending: false })
    .range(from, to);

  const { data: news } = await supabase
    .from('news_articles')
    .select('*')
    .order('published_at', { ascending: false })
    .limit(8);

  const totalIndexedCount = count || 1048;
  const displayTools = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-32">
      {/* 1. Micro-Utility Bar */}
      <div className="bg-[#0b0e17] border-b border-slate-800/80 px-4 py-2 text-[11px] text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 hover:text-slate-200 cursor-pointer">
              <span className="text-indigo-400 font-bold">&lt;/&gt;</span> JSON-LD Schema Inspector
            </span>
            <span>•</span>
            <Link href="/about" className="hover:text-slate-200 flex items-center gap-1">
              <span>🛡</span> Editorial Review Policy
            </Link>
          </div>
          <div className="text-slate-400 flex items-center gap-1.5">
            <span>🕒</span> Updated: <strong className="text-slate-200 font-bold">Oct 2026 Live Index</strong>
          </div>
        </div>
      </div>

      {/* 2. Top Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center border-b border-slate-800/50">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 text-white">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 3h12a3 3 0 013 3v12a3 3 0 01-3 3H6a3 3 0 01-3-3V6a3 3 0 013-3zm4 5H8v8h2V8zm6 0h-2v8h2V8zM4 11H2v2h2v-2zm18 0h-2v2h2v-2zM11 4V2h2v2h-2zm0 18v-2h2v2h-2z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white">Top AI Tools</span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#1c2438] text-indigo-300 border border-indigo-500/30">
                1,048 INDEXED
              </span>
            </div>
            <p className="text-[11px] text-slate-400">The Authority Directory & Benchmark</p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <a
            href="mailto:contact@topai-tools.org"
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 transition"
          >
            <span className="text-sm font-black">+</span> Submit Tool
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="p-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* 3. Live Breaking News Bar with Fixed "News & Archives →" Button */}
      <div className="bg-[#090d15] border-b border-slate-800/80 px-4 py-2 flex items-center justify-between text-xs relative overflow-hidden">
        <div className="flex items-center gap-3 overflow-hidden flex-1 mr-4">
          <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 font-bold uppercase tracking-wider border border-rose-500/20 text-[10px] whitespace-nowrap">
            ● LIVE BREAKING
          </span>
          <div className="overflow-hidden whitespace-nowrap w-full">
            <span className="inline-block animate-marquee text-slate-300 font-medium">
              {news && news.length > 0
                ? news.map((n) => `🔥 ${n.title} (${n.source_name})  —  `).join('')
                : '🔥 [DeepSeek] Decrease in hallucination rates across complex legal reasoning tasks. — 🔥 Physical AI is more than robots, says Nvidia veteran — '}
            </span>
          </div>
        </div>
        <Link
          href="/news"
          className="whitespace-nowrap px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-lg text-[11px] font-semibold transition shrink-0 z-10"
        >
          News & Archives →
        </Link>
      </div>

      {/* 4. Hero & Statistics Dashboard */}
      <header className="max-w-6xl mx-auto px-4 pt-12 pb-6 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111726] border border-slate-800 text-[11px] text-slate-300">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
          1,048 Verified AI Tools Listed • 50 Best Curated Flags
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
          Top AI Tools: 1,000+ Best AI Software,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-400">
            Reviews, Comparisons & Benchmarks
          </span>
        </h1>

        {/* Mandatory SEO Authority Quote */}
        <div className="p-4 rounded-2xl bg-[#0a0f1d] border border-slate-800 max-w-4xl mx-auto text-xs sm:text-sm text-slate-300 leading-relaxed shadow-xl">
          <strong className="text-emerald-400 font-semibold">(Seo Experts Says : </strong>
          Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
        </div>

        <p className="text-slate-400 text-xs sm:text-sm max-w-3xl mx-auto leading-relaxed">
          Explore comprehensive pricing comparisons, raw context benchmark scores, hands-on user feedback, and daily technology breakthroughs for LLMs, autonomous coding agents, multimodal generators, and productivity copilots.
        </p>

        {/* 4-Card Bento Metrics Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto pt-2">
          <div className="p-4 rounded-2xl bg-[#0c111e] border border-slate-800/80 shadow-md">
            <div className="text-3xl font-black text-white">1,048</div>
            <div className="text-[11px] text-slate-500 font-semibold mt-0.5">Indexed Tools</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c111e] border border-slate-800/80 shadow-md">
            <div className="text-3xl font-black text-amber-400">50 / Page</div>
            <div className="text-[11px] text-slate-500 font-semibold mt-0.5">Paged Directory</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c111e] border border-slate-800/80 shadow-md">
            <div className="text-3xl font-black text-emerald-400">24/7 Live</div>
            <div className="text-[11px] text-slate-500 font-semibold mt-0.5">Model Tracking</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c111e] border border-slate-800/80 shadow-md">
            <div className="text-3xl font-black text-sky-400">99.4%</div>
            <div className="text-[11px] text-slate-500 font-semibold mt-0.5">Benchmark Precision</div>
          </div>
        </div>

        {/* Quick Intent Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-3 text-xs">
          <span className="text-[11px] text-slate-500 font-bold mr-1 tracking-wider uppercase">QUICK INTENT:</span>
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
              !filter ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-[#0d1322] border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            All Tools
          </Link>
          <Link
            href="/?filter=free"
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
              filter === 'free' ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-[#0d1322] border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10'
            }`}
          >
            🎁 100% Free Tools
          </Link>
          <Link
            href="/?filter=open-source"
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
              filter === 'open-source' ? 'bg-sky-600 border-sky-500 text-white' : 'bg-[#0d1322] border-sky-500/30 text-sky-400 hover:bg-sky-500/10'
            }`}
          >
            ⚙ Open Source Only
          </Link>
          <Link
            href="/?filter=api"
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
              filter === 'api' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-[#0d1322] border-purple-500/30 text-purple-400 hover:bg-purple-500/10'
            }`}
          >
            🔲 API Available
          </Link>
          <Link
            href="/?filter=no-cc"
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
              filter === 'no-cc' ? 'bg-amber-600 border-amber-500 text-white' : 'bg-[#0d1322] border-amber-500/30 text-amber-400 hover:bg-amber-500/10'
            }`}
          >
            💳 No CC Required
          </Link>
        </div>
      </header>

      {/* 5. Directory Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex justify-between items-center mb-6">
          <div className="text-xs text-slate-400">
            Showing <strong className="text-white">{from + 1}–{Math.min(to + 1, totalIndexedCount)}</strong> of{' '}
            <strong className="text-white">{totalIndexedCount}</strong> AI Tools
            {filter && <span className="text-indigo-400 ml-1">({filter})</span>}
          </div>
          <span className="text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Live Index Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayTools.map((tool) => (
            <div
              key={tool.id}
              className="bg-[#0b0f19] border border-slate-800/80 hover:border-indigo-500/50 rounded-2xl p-6 transition flex flex-col justify-between shadow-lg hover:shadow-indigo-500/5 group"
            >
              <div>
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                    {tool.category}
                  </span>
                  <span className="text-xs font-bold text-amber-400">
                    ★ {tool.rating}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-3 group-hover:text-indigo-400 transition">
                  {tool.name}
                </h3>
                <p className="text-slate-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                  {tool.tagline}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800/60 text-[11px] text-slate-500">
                  <span className="text-slate-400 font-medium">Best for:</span> {tool.best_for}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-400">
                  {tool.pricing_type}
                </span>
                <div className="flex gap-2">
                  <Link
                    href={`/alternatives/${tool.slug}`}
                    className="px-3 py-1.5 bg-[#07090e] hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold rounded-xl transition"
                  >
                    Compare
                  </Link>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md transition"
                  >
                    Benchmarks →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 6. Comparison Dock Fixed to Bottom */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl bg-[#0b0f1be6] backdrop-blur-md border border-slate-800 p-3.5 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-3 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300">
            ⇄
          </div>
          <div>
            <div className="text-xs font-bold text-white">Compare Staged Tools (3/3 Selected)</div>
            <div className="text-[11px] text-slate-400">ChatGPT (GPT-4o) vs Claude 3.5 Sonnet vs DeepSeek V3</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="px-3 py-1.5 text-xs text-slate-400 hover:text-white transition"
          >
            Clear
          </button>
          <Link
            href="/alternatives/chatgpt"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-1.5"
          >
            Launch Comparison →
          </Link>
        </div>
      </div>
    </div>
  );
}