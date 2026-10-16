import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Props {
  searchParams: Promise<{ category?: string; filter?: string; q?: string }>;
}

export default async function HomePage({ searchParams }: Props) {
  const { category, filter, q } = await searchParams;

  // Build Supabase dynamic query
  let query = supabase.from('tools').select('*');

  if (filter === 'top50') {
    query = query.eq('is_top_50', true);
  }
  if (category) {
    query = query.eq('category', category);
  }
  if (q) {
    query = query.ilike('name', `%${q}%`);
  }

  const { data: tools } = await query.order('rating', { ascending: false });

  const { data: news } = await supabase
    .from('news_articles')
    .select('*')
    .order('published_at', { ascending: false })
    .limit(5);

  const displayTools = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans">
      {/* 1. Live Breaking News Ticker */}
      <div className="bg-[#0b0e17] border-b border-slate-800/80 px-4 py-2.5 flex items-center gap-3 text-xs">
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 font-bold tracking-wider uppercase border border-rose-500/20 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
          Live Updates
        </span>
        <div className="overflow-hidden whitespace-nowrap w-full text-slate-300">
          <span className="inline-block animate-marquee">
            {news && news.length > 0
              ? news.map((n) => `🔥 ${n.title} (${n.source_name})  —  `).join('')
              : '🔥 Tracking 1,000+ AI models, real-time benchmarks, and automated daily directory updates.'}
          </span>
        </div>
      </div>

      {/* 2. Header & Branding */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6 text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
          Top <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">AI Tools</span>
        </h1>
        <p className="mt-3 text-lg text-slate-400 max-w-2xl mx-auto">
          The definitive directory tracking verified artificial intelligence software, benchmarks, and community reviews.
        </p>

        {/* Required SEO Expert Quote Block */}
        <div className="mt-4 p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/20 max-w-3xl mx-auto text-xs sm:text-sm text-indigo-300">
          <strong>(Seo Experts Says : </strong> Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
        </div>

        {/* Search Bar */}
        <form method="GET" action="/" className="mt-6 max-w-lg mx-auto flex gap-2">
          <input
            type="text"
            name="q"
            defaultValue={q || ''}
            placeholder="Search AI tools (e.g. Cursor, ChatGPT)..."
            className="w-full bg-[#0e131f] border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
          />
          <button
            type="submit"
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition"
          >
            Search
          </button>
        </form>

        {/* 3. Navigation Pill Tabs (Active Filtering Links) */}
        <nav className="flex flex-wrap justify-center gap-2 mt-6">
          <Link
            href="/"
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
              !category && !filter && !q
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-[#0e131f] hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            All Tools
          </Link>

          <Link
            href="/?filter=top50"
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
              filter === 'top50'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-[#0e131f] hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            Top 50
          </Link>

          <Link
            href="/?category=Coding+Agents"
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
              category === 'Coding Agents'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-[#0e131f] hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            Coding Agents
          </Link>

          <Link
            href="/?category=LLMs+%26+Reasoning"
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
              category === 'LLMs & Reasoning'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-[#0e131f] hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            LLMs & Reasoning
          </Link>

          <Link
            href="/?category=Image+Generation"
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
              category === 'Image Generation'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-[#0e131f] hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            Image Generation
          </Link>

          <Link
            href="/?category=Audio+%26+Voice"
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
              category === 'Audio & Voice'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-[#0e131f] hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            Audio & Voice
          </Link>
        </nav>
      </header>

      {/* 4. Directory Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-slate-400">
            Showing <strong className="text-white">1–{Math.min(50, displayTools.length)}</strong> of{' '}
            <strong className="text-white">{displayTools.length}</strong> AI Tools
            {category && <span className="ml-2 text-indigo-400">({category})</span>}
            {filter === 'top50' && <span className="ml-2 text-amber-400">(Top 50 Showcase)</span>}
            {q && <span className="ml-2 text-slate-300">(matching &quot;{q}&quot;)</span>}
          </div>
          <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full">
            ● Live Index Active
          </span>
        </div>

        {displayTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-[#0b0e17] border border-slate-800/80 hover:border-indigo-500/40 rounded-2xl p-6 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60">
                      {tool.category}
                    </span>
                    <span className="text-xs font-bold text-amber-400">
                      ★ {tool.rating}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mt-3">{tool.name}</h3>
                  <p className="text-slate-400 text-sm mt-1 line-clamp-2">{tool.tagline}</p>
                  <div className="mt-4 pt-3 border-t border-slate-800/60 text-xs text-slate-500">
                    <span className="text-slate-400 font-medium">Best for:</span> {tool.best_for}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-medium text-emerald-400">
                    {tool.pricing_type}
                  </span>
                  <div className="flex gap-2">
                    <Link
                      href={`/alternatives/${tool.slug}`}
                      className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/60 text-xs font-semibold rounded-xl transition"
                    >
                      Compare
                    </Link>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="px-4 py-2 bg-indigo-600/90 hover:bg-indigo-600 text-white text-xs font-semibold rounded-xl transition"
                    >
                      Benchmarks →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-slate-800 rounded-2xl bg-[#0b0e17]">
            <p className="text-slate-400 text-base">No tools found matching your current filter.</p>
            <Link
              href="/"
              className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl"
            >
              Reset Filters
            </Link>
          </div>
        )}

        {/* 5. Pagination Bar */}
        <div className="mt-12 flex justify-center items-center gap-2 text-xs">
          <button className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed">
            Prev
          </button>
          <button className="px-3 py-2 rounded-lg bg-indigo-600 text-white font-bold">
            1
          </button>
          <button className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800">
            2
          </button>
          <button className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800">
            3
          </button>
          <span className="text-slate-600 px-1">...</span>
          <button className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800">
            21
          </button>
          <button className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800">
            Next
          </button>
        </div>
      </main>

      {/* 6. Footer & Legal Navigation */}
      <footer className="mt-20 border-t border-slate-800/80 bg-[#05070a] py-10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>© 2026 Top AI Tools Directory. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms of Service</Link>
            <Link href="/about" className="hover:text-slate-300">Editorial Methodology</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}