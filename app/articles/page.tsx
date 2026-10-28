import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import { getPublishedArticles } from '@/lib/articles';

// Automatically re-check and publish newly unlocked 4-hour articles without needing a rebuild
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Empirical AI Articles, Benchmarks & Architectural Teardowns 2026',
  description: 'In-depth 1,200+ word engineering analyses, LLM latency benchmarks, RAG optimizations, and AI software architecture teardowns.',
  alternates: {
    canonical: 'https://www.topai-tools.org/articles',
  },
};

export default function ArticlesIndexPage() {
  const articles = getPublishedArticles();

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <header className="border-b border-slate-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            ✦ Empirical Research &amp; Benchmarks • {articles.length} Deep-Dive Engineering Guides • Auto-Updated Every 4 Hours
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Articles &amp; Architecture Teardowns
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Rigorous 1,200+ word technical reviews optimized with empirical benchmark telemetry, semantic schema markup, and deep workflow analysis.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link 
              key={article.slug} 
              href={`/articles/${article.slug}`}
              className="bg-[#0b101b] border border-slate-800 hover:border-indigo-500/40 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition group cursor-pointer"
            >
              <div>
                <div className="relative w-full h-52 bg-slate-900 overflow-hidden border-b border-slate-800">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    loading="eager"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 block" 
                  />
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>{article.date}</span>
                    <span className="text-cyan-400">{article.readTime}</span>
                  </div>
                  <h2 className="text-base font-bold text-white group-hover:text-indigo-400 transition leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 group-hover:text-indigo-300 transition">
                  Read Full Teardown →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}