import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function NewsArchivesPage() {
  const { data: news } = await supabase
    .from('news_articles')
    .select('*')
    .order('published_at', { ascending: false });

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-8 font-sans">
      <nav className="flex items-center space-x-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-indigo-400">Home</Link>
        <span>/</span>
        <span className="text-slate-200">News & Archives</span>
      </nav>

      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">AI Breaking News & Industry Archives</h1>
        <p className="text-slate-400 text-sm mt-2">
          Daily real-time developments, model updates, and regulatory movements in artificial intelligence.
        </p>
      </div>

      <div className="space-y-4">
        {news && news.length > 0 ? (
          news.map((article) => (
            <article key={article.id} className="p-6 bg-[#0c1017] border border-slate-800 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold">
                    {article.source_name}
                  </span>
                  <span className="text-xs text-slate-500">
                    {new Date(article.published_at).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white mt-2">{article.title}</h2>
                <p className="text-sm text-slate-400 mt-1 line-clamp-2">{article.summary}</p>
              </div>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition text-center whitespace-nowrap"
              >
                Read Source ↗
              </a>
            </article>
          ))
        ) : (
          <div className="p-8 border border-slate-800 rounded-xl text-center text-slate-500 text-sm">
            Fetching today's latest AI articles...
          </div>
        )}
      </div>
    </main>
  );
}