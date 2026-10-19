import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'AI Breaking News & Industry Archives | Top AI Tools (2026)',
  description: 'Daily real-time developments, model updates, and regulatory movements in artificial intelligence.',
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface NewsArticle {
  id?: string | number;
  title: string;
  summary?: string;
  content?: string;
  description?: string;
  source?: string;
  source_name?: string;
  url?: string;
  link?: string;
  source_url?: string;
  published_at?: string;
  created_at?: string;
  date?: string;
}

const FALLBACK_NEWS: NewsArticle[] = [
  {
    id: 1,
    title: 'Replit is no longer working with Anthropic, CEO says',
    summary: 'Over the weekend, Masad clarified that OpenAI would replace Anthropic as its default model provider. Claude will still be available to customers on the platform.',
    source: 'TechCrunch AI',
    date: '10/17/2026',
    url: 'https://techcrunch.com/category/artificial-intelligence/',
  },
  {
    id: 2,
    title: 'India becomes the latest country to report rogue AI agent activity',
    summary: 'The agents got in through credentials and connection settings left exposed in app configurations, public code repositories, and overly permissive cloud roles.',
    source: 'TechCrunch AI',
    date: '10/16/2026',
    url: 'https://techcrunch.com/category/artificial-intelligence/',
  },
  {
    id: 3,
    title: 'Physical AI is more than robots, says the Nvidia veteran now investing in it',
    summary: 'Amulya Vishwanath, who spent seven years leading product marketing for NVIDIA\'s robotics platforms, says robotics is currently in its "Lego era," with the basic building blocks like actuators, robotic hands, software, an',
    source: 'TechCrunch AI',
    date: '10/16/2026',
    url: 'https://techcrunch.com/category/artificial-intelligence/',
  },
  {
    id: 4,
    title: 'An Nvidia insider-turned-VC on why robotics hasn\'t hit its ChatGPT moment, yet',
    summary: 'Amulya Vishwanath, who spent seven years leading product marketing for NVIDIA\'s robotics platforms, says robotics is currently in its "Lego era," with the basic building blocks like actuators, robotic hands, software, an',
    source: 'TechCrunch AI',
    date: '10/16/2026',
    url: 'https://techcrunch.com/category/artificial-intelligence/',
  },
];

export default async function NewsPage() {
  let articles: NewsArticle[] = [];

  try {
    const { data } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30);

    if (data && data.length > 0) {
      articles = data;
    } else {
      articles = FALLBACK_NEWS;
    }
  } catch {
    articles = FALLBACK_NEWS;
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Breadcrumb Header */}
        <div className="space-y-3">
          <nav className="flex items-center space-x-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">News &amp; Archives</span>
          </nav>

          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              AI Breaking News &amp; Industry Archives
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Daily real-time developments, model updates, and regulatory movements in artificial intelligence.
            </p>
          </div>
        </div>

        {/* News Feed List */}
        <div className="space-y-4">
          {articles.map((article: NewsArticle, idx: number) => {
            const sourceLabel = article.source || article.source_name || 'TechCrunch AI';
            const dateStr = article.date || (article.published_at ? new Date(article.published_at).toLocaleDateString() : (article.created_at ? new Date(article.created_at).toLocaleDateString() : '10/17/2026'));
            const articleTitle = article.title || 'AI Industry Update';
            const articleSnippet = article.summary || article.description || article.content || '';
            const destinationUrl = article.url || article.link || article.source_url || ('https://www.google.com/search?q=' + encodeURIComponent(articleTitle + ' TechCrunch'));

            return (
              <div
                key={article.id || idx}
                className="p-5 sm:p-6 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-slate-700/80 transition-all duration-200 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
              >
                <div className="space-y-2 flex-1 pr-0 sm:pr-4">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 font-bold text-[11px]">
                      {sourceLabel}
                    </span>
                    <span className="text-slate-500 text-[11px] font-mono">
                      {dateStr}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                    {articleTitle}
                  </h2>

                  {articleSnippet && (
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                      {articleSnippet}
                    </p>
                  )}
                </div>

                <a
                  href={destinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 rounded-xl transition shadow-md inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center"
                >
                  Read Source ↗
                </a>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}