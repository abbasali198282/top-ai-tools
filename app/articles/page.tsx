import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllArticles } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'AI Research, Benchmarks & Editorial Analysis | Top AI Tools',
  description: 'In-depth comparative analysis, context benchmark tear-downs, and workflow guides written by AI engineers.',
};

export default function ArticlesIndexPage() {
  const articles = getAllArticles();

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Articles & Editorial Research</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400 font-bold">
            ⚡ Objective Engineering Analysis
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            AI Architectural Breakdowns & Benchmarks
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Technical teardowns comparing latency, model context limits, pricing overages, and autonomous agent capabilities.
          </p>
        </header>

        {/* Articles List */}
        <div className="space-y-4">
          {articles.length > 0 ? (
            articles.map((article) => (
              <article
                key={article.slug}
                className="p-6 rounded-2xl bg-[#0b0f19] border border-slate-800/80 hover:border-cyan-500/40 transition group flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-lg"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 font-semibold">
                      {article.category}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{article.date}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{article.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="text-xs text-slate-400 line-clamp-2 max-w-3xl leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={`/articles/${article.slug}`}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs rounded-xl transition whitespace-nowrap shrink-0 group-hover:border-cyan-500/40"
                >
                  Read Teardown →
                </Link>
              </article>
            ))
          ) : (
            <div className="p-12 text-center border border-slate-800 rounded-2xl text-slate-500 text-xs">
              No published articles found in content/articles.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}