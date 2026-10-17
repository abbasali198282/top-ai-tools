import Link from 'next/link';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';

export const metadata: Metadata = {
  title: 'AI Engineering Articles & Research Benchmarks | Top AI Tools',
  description: 'In-depth benchmarks, architectural comparisons, and latency analyses across leading AI models and autonomous systems.',
  alternates: {
    canonical: 'https://www.topai-tools.org/articles',
  },
};

export const revalidate = 60;

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function ArticlesIndexPage() {
  const { data: articles } = await supabase
    .from('articles')
    .select('id, slug, title, excerpt, category, author_name, read_time, published_at, is_ai_generated')
    .order('published_at', { ascending: false });

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-800 pb-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">Editorial & Benchmarks</div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">AI Research & Articles</h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl">
              Independent evaluations, algorithmic audits, and deep-dive comparisons conducted across commercial and open-source models.
            </p>
          </div>
          <Link
            href="/articles/new"
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/20 transition cursor-pointer"
          >
            + Publish Article
          </Link>
        </header>

        {/* Mandatory SEO Quote Banner */}
        <div className="p-4 rounded-2xl bg-[#0b0f19] border border-slate-800 text-xs text-slate-300 leading-relaxed shadow-lg">
          <strong className="text-emerald-400 font-semibold">(Seo Experts Says : </strong>
          Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
        </div>

        {articles && articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((art) => (
              <article
                key={art.id}
                className="bg-[#0b0f19] border border-slate-800/80 hover:border-slate-700 rounded-2xl p-6 flex flex-col justify-between transition group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold">
                      {art.category}
                    </span>
                    <span className="text-slate-500">{art.read_time}</span>
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-cyan-400 transition leading-snug">
                    <Link href={`/articles/${art.slug}`}>{art.title}</Link>
                  </h2>
                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">{art.author_name}</span>
                  <Link
                    href={`/articles/${art.slug}`}
                    className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 group-hover:translate-x-1 transition"
                  >
                    Read →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl bg-[#0b0f19] border border-slate-800">
            <p className="text-slate-400 text-sm mb-4">No published articles in the archive yet.</p>
            <div className="flex justify-center gap-3">
              <Link
                href="/articles/new"
                className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl"
              >
                Publish the First Article
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}