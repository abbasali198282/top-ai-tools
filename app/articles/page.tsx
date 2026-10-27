import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Empirical AI Articles, Benchmarks & Architectural Teardowns 2026',
  description: 'In-depth engineering analyses, latency benchmarks, and semantic software reviews.',
  alternates: {
    canonical: 'https://www.topai-tools.org/articles',
  },
};

const ARTICLES_LIST = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  title: `Empirical Evaluation & Architecture Teardown: Autonomous AI Agent System v20.60.${i}`,
  slug: `empirical-evaluation-ai-agent-system-v20-60-${i}`,
  category: i % 2 === 0 ? 'Benchmarks' : 'Architecture',
  date: `Oct ${Math.max(1, 28 - i)}, 2026`,
  readTime: '8 min read',
  summary: 'Comprehensive analysis focusing on auto labels, instant reply workflows, split inbox routing, and high-throughput inference speed.',
  image: i % 2 === 0 
    ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
    : 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
}));

export default function StandaloneArticlesPage() {
  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <header className="border-b border-slate-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            ✦ Empirical Research &amp; Benchmarks • {ARTICLES_LIST.length} Published Guides
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Articles &amp; Architecture Teardowns
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Rigorous technical reviews optimized for high readability, semantic keyword integration, and deep workflow analysis.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES_LIST.map((article) => (
            <Link 
              key={article.id} 
              href={`/articles/${article.slug}`}
              className="bg-[#0b101b] border border-slate-800 hover:border-indigo-500/40 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition group cursor-pointer"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-slate-800">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg">
                    {article.category}
                  </span>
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