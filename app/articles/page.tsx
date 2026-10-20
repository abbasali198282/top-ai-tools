import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'AI Articles & Empirical Benchmarks (2026) | Top AI Tools 2026',
  description: 'In-depth empirical research, technical evaluations, reasoning latency benchmarks, and architectural breakdowns across technology sectors.',
};

export interface ArticleItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
}

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'deepseek-r1-vs-o1-reasoning-benchmark',
    title: 'DeepSeek-R1 vs. OpenAI o1: The 2026 Reasoning Cost & Throughput Showdown',
    excerpt: 'An empirical evaluation comparing open-weights reinforcement learning models against closed frontier reasoning engines.',
    category: 'Reasoning Benchmark',
    date: 'Oct 2026',
    readTime: '6 min read'
  },
  {
    slug: 'claude-3-5-sonnet-computer-use-analysis',
    title: 'Evaluating Autonomous Agent Reliability via Claude 3.5 Computer Use API',
    excerpt: 'Stress-testing autonomous operating system navigation, web scraping pipelines, and failure recovery across 500 tasks.',
    category: 'Agent Evaluation',
    date: 'Oct 2026',
    readTime: '8 min read'
  },
  {
    slug: 'cursor-vs-aider-local-dev-velocity',
    title: 'Cursor AI vs. Aider CLI: Real-World Developer Velocity in Production Repos',
    excerpt: 'Measuring context accuracy, code churn, Git conflict rates, and multi-file refactoring speeds.',
    category: 'Developer Tools',
    date: 'Oct 2026',
    readTime: '5 min read'
  },
  {
    slug: 'streaming-tts-latency-cartesia-elevenlabs',
    title: 'Sub-100ms Voice Synthesis: Streaming Speech Latency in 2026',
    excerpt: 'Empirical time-to-first-audio audio packet measurements for real-time conversational agents.',
    category: 'Speech & Audio',
    date: 'Oct 2026',
    readTime: '7 min read'
  }
];

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="border-b border-slate-800/80 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            NEW • Empirical Research &amp; Evaluation Papers
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Articles &amp; Empirical Benchmarks
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Data-driven research reports, reasoning throughput evaluations, context-window tests, and architectural analyses.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARTICLES.map((art) => (
            <article
              key={art.slug}
              className="bg-[#0b101b] border border-slate-800 hover:border-slate-700/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-cyan-950/20 space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold">
                    {art.category}
                  </span>
                  <span className="text-slate-500 font-mono">{art.date} • {art.readTime}</span>
                </div>
                <Link href={`/articles/${art.slug}`} className="block group">
                  <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition leading-snug">
                    {art.title}
                  </h2>
                </Link>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              {/* Styled Interactive Button */}
              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between gap-4">
                <Link
                  href={`/articles/${art.slug}`}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/50 shadow-md transition-all inline-flex items-center gap-2 group"
                >
                  <span>Read Full Article</span>
                  <svg
                    className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>

                <span className="text-[11px] text-slate-500 font-mono">
                  Verified Analysis
                </span>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}