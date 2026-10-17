import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import InteractiveDirectoryControls from '@/components/InteractiveDirectoryControls';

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

  // Filter conditions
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

  // Category Pill mappings (Screenshot_8)
  if (category && category !== 'All AI Titans') {
    if (category === 'Writing') query = query.ilike('category', '%Productivity%');
    else if (category === 'Coding') query = query.ilike('category', '%Coding%');
    else if (category === 'Image') query = query.ilike('category', '%Image%');
    else if (category === 'Video') query = query.ilike('category', '%Video%');
    else if (category === 'Audio') query = query.ilike('category', '%Audio%');
    else if (category === 'Research') query = query.ilike('category', '%Reasoning%');
    else if (category === 'Agentic') query = query.ilike('category', '%Agents%');
    else query = query.eq('category', category);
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
    .limit(10);

  const totalIndexedCount = count || 1048;
  const totalPages = Math.ceil(totalIndexedCount / pageSize);
  const displayTools = tools || [];

  const categoryPills = [
    { label: '⚡ All AI Titans', value: '' },
    { label: 'Writing', value: 'Writing' },
    { label: 'Coding', value: 'Coding' },
    { label: 'Image', value: 'Image' },
    { label: 'Video', value: 'Video' },
    { label: 'Audio', value: 'Audio' },
    { label: 'Research', value: 'Research' },
    { label: 'Agentic', value: 'Agentic' },
  ];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-28">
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

      {/* 2. Top Header Navigation (Screenshot_7) */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center border-b border-slate-800/50">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 text-white font-black text-lg">
            ⚡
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
            aria-label="Open menu drawer"
            className="p-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* 3. Live News Ticker - WHITE BACKGROUND (Screenshot_4) */}
      <div className="bg-white text-slate-900 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between text-xs relative overflow-hidden shadow-sm">
        <div className="flex items-center gap-3 overflow-hidden flex-1 mr-4">
          <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-bold uppercase tracking-wider text-[10px] whitespace-nowrap shadow-sm">
            ● LIVE BREAKING
          </span>
          <div className="overflow-hidden whitespace-nowrap w-full">
            <span className="inline-block animate-marquee text-slate-900 font-semibold">
              {news && news.length > 0
                ? news.map((n) => `🔥 ${n.title} (${n.source_name})  —  `).join('')
                : '🔥 [DeepSeek] Hallucination benchmarks dropped across technical contracts — 🔥 Physical AI expansion announced by Nvidia — '}
            </span>
          </div>
        </div>
        <Link
          href="/news"
          className="whitespace-nowrap px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[11px] font-bold transition shrink-0 z-10 shadow"
        >
          News & Archives →
        </Link>
      </div>

      {/* 4. Hero Section */}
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

        {/* SEO Quote */}
        <div className="p-4 rounded-2xl bg-[#0a0f1d] border border-slate-800 max-w-4xl mx-auto text-xs sm:text-sm text-slate-300 leading-relaxed shadow-xl">
          <strong className="text-emerald-400 font-semibold">(Seo Experts Says : </strong>
          Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
        </div>

        {/* 4-Card Bento Metrics */}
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

        {/* Search Bar with ⌘K Badge (Screenshot_8) */}
        <form method="GET" action="/" className="max-w-2xl mx-auto pt-3">
          <div className="relative flex items-center">
            <input
              type="text"
              name="q"
              defaultValue={q || ''}
              placeholder="Search Claude 3.7, Devin, Cursor, FLUX.1, reasoning, cancer AI..."
              className="w-full bg-[#0d1322] border border-slate-800 rounded-2xl px-5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition shadow-inner pr-14"
            />
            <div className="absolute right-3 px-2 py-1 bg-slate-800/80 border border-slate-700/60 rounded-lg text-[10px] text-slate-400 font-mono">
              ⌘K
            </div>
          </div>
        </form>

        {/* Pill Categories Bar (Screenshot_8) */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
          {categoryPills.map((pill) => {
            const isActive =
              (!category && pill.value === '') || category === pill.value;
            return (
              <Link
                key={pill.label}
                href={pill.value ? `/?category=${pill.value}` : '/'}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/25 font-bold'
                    : 'bg-[#0d1322] border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {pill.label}
              </Link>
            );
          })}
        </div>
      </header>

      {/* 5. Directory Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex justify-between items-center mb-6">
          <div className="text-xs text-slate-400">
            Showing <strong className="text-white">{from + 1}–{Math.min(to + 1, totalIndexedCount)}</strong> of{' '}
            <strong className="text-white">{totalIndexedCount}</strong> AI Tools
            {category && <span className="text-cyan-400 ml-1">({category})</span>}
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
                <h3 className="text-xl font-bold text-white mt-3 group-hover:text-cyan-400 transition">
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

      {/* 6. Mount Client Controls (Pagination, Staging Modal, Mobile Drawer) */}
      <InteractiveDirectoryControls
        tools={displayTools.slice(0, 20)}
        currentPage={currentPage}
        totalPages={totalPages}
        activeCategory={category}
        activeFilter={filter}
      />
    </div>
  );
}