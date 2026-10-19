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

export const STATIC_ARTICLES = [
  {
    id: 'replit-anthropic-openai',
    title: 'Replit is no longer working with Anthropic, CEO says',
    summary: 'Over the weekend, Masad clarified that OpenAI would replace Anthropic as its default model provider. Claude will still be available to customers on the platform.',
    source: 'TechCrunch AI',
    date: '10/17/2026',
    source_url: 'https://techcrunch.com/2024/10/14/replit-is-no-longer-working-with-anthropic-ceo-says/',
    readTime: '4 min read',
  },
  {
    id: 'india-rogue-ai-agent-activity',
    title: 'India becomes the latest country to report rogue AI agent activity',
    summary: 'The agents got in through credentials and connection settings left exposed in app configurations, public code repositories, and overly permissive cloud roles.',
    source: 'TechCrunch AI',
    date: '10/16/2026',
    source_url: 'https://techcrunch.com/2024/10/16/india-becomes-the-latest-country-to-report-rogue-ai-agent-activity/',
    readTime: '5 min read',
  },
  {
    id: 'physical-ai-nvidia-robotics-veteran',
    title: 'Physical AI is more than robots, says the Nvidia veteran now investing in it',
    summary: 'Amulya Vishwanath, who spent seven years leading product marketing for NVIDIA robotics platforms, says robotics is currently in its Lego era, with the basic building blocks like actuators, robotic hands, software, and simulation environments converging.',
    source: 'TechCrunch AI',
    date: '10/16/2026',
    source_url: 'https://techcrunch.com/2024/10/16/physical-ai-is-more-than-robots-says-the-nvidia-veteran-now-investing-in-it/',
    readTime: '6 min read',
  },
  {
    id: 'nvidia-insider-vc-robotics-chatgpt-moment',
    title: 'An Nvidia insider-turned-VC on why robotics hasn\'t hit its ChatGPT moment, yet',
    summary: 'While language models operate on standardized text tokens, robotics demands spatial embodiment, continuous physical motor control, and multi-sensor latency tolerances that require fundamentally new training paradigms.',
    source: 'TechCrunch AI',
    date: '10/16/2026',
    source_url: 'https://techcrunch.com/2024/10/16/an-nvidia-insider-turned-vc-on-why-robotics-hasnt-hit-its-chatgpt-moment-yet/',
    readTime: '5 min read',
  },
];

export default async function NewsPage() {
  let articles = STATIC_ARTICLES;

  try {
    const { data } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30);

    if (data && data.length > 0) {
      articles = data.map((d: any) => ({
        id: d.slug || String(d.id),
        title: d.title,
        summary: d.summary || d.description || '',
        source: d.source || 'TechCrunch AI',
        date: d.date || (d.published_at ? new Date(d.published_at).toLocaleDateString() : '10/17/2026'),
        source_url: d.url || d.source_url || d.link || 'https://techcrunch.com',
        readTime: '4 min read',
      }));
    }
  } catch {}

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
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

        <div className="space-y-4">
          {articles.map((article: any, idx: number) => (
            <div
              key={article.id || idx}
              className="p-5 sm:p-6 rounded-2xl bg-[#0b101b] border border-slate-800/80 hover:border-slate-700/80 transition-all duration-200 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 group"
            >
              <div className="space-y-2 flex-1 pr-0 sm:pr-4">
                <div className="flex items-center gap-3 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 font-bold text-[11px]">
                    {article.source}
                  </span>
                  <span className="text-slate-500 text-[11px] font-mono">
                    {article.date}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-500 text-[11px]">
                    {article.readTime || '4 min read'}
                  </span>
                </div>

                <Link href={'/news/' + article.id}>
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug hover:text-cyan-400 transition cursor-pointer">
                    {article.title}
                  </h2>
                </Link>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                  {article.summary}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                <Link
                  href={'/news/' + article.id}
                  className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 rounded-xl transition shadow-md inline-flex items-center gap-1.5"
                >
                  Full Story →
                </Link>
                <a
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-xl transition inline-flex items-center gap-1"
                  title="Open external authenticated publication"
                >
                  Source ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}