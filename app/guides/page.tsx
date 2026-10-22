import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Empirical AI Guides 2026 | In-Depth Architecture & Benchmarks',
  description: 'Comprehensive, data-backed implementation guides, search API evaluations, and agent architecture blueprints for engineering teams in 2026.',
  alternates: {
    canonical: 'https://www.topai-tools.org/guides',
  },
};

const FEATURED_GUIDES = [
  {
    slug: 'perplexity-api-alternatives',
    title: 'Top 6 Perplexity API Alternatives for AI Agents (2026 Cost & Latency Benchmark)',
    tag: 'API Benchmark',
    readTime: '6 min read',
    date: 'Oct 2026',
    summary: 'Empirical cost, latency, and clean-markdown evaluations comparing Tavily, Exa.ai, Brave Search API, and SerpApi for autonomous RAG agent workflows.',
    href: '/articles/perplexity-api-alternatives'
  },
  {
    slug: 'low-latency-voice-ai-architecture',
    title: 'Building Sub-300ms Low-Latency Voice AI Agents: Complete System Architecture',
    tag: 'Voice Engineering',
    readTime: '8 min read',
    date: 'Oct 2026',
    summary: 'Step-by-step production pipeline guide integrating Deepgram Nova-3 streaming transcription, Cartesia TTS, and LiveKit WebRTC transport layers.',
    href: '/articles'
  },
  {
    slug: 'deepseek-r1-vs-o1-deployment-guide',
    title: 'Deploying Open-Weights Reasoning Models: DeepSeek-R1 vs. OpenAI o1',
    tag: 'Model Deployment',
    readTime: '7 min read',
    date: 'Oct 2026',
    summary: 'Practical guide to self-hosting and API routing for high-throughput reasoning workloads, reducing operational inference expenditure by 70%.',
    href: '/articles'
  },
  {
    slug: 'vector-databases-hybrid-search-guide',
    title: 'Enterprise RAG Setup: Weaviate Hybrid Search & Neural Retrieval Tuning',
    tag: 'RAG & Vectors',
    readTime: '9 min read',
    date: 'Oct 2026',
    summary: 'Optimizing dense vector embeddings alongside sparse BM25 indexing to minimize hallucinations across internal knowledge bases.',
    href: '/articles'
  }
];

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1500px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Prominent Header Banner */}
        <header className="border-b border-slate-800/80 pb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-wide">
            📘 Empirical Intelligence • Engineering &amp; Strategic Blueprints
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Empirical AI Guides 2026
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            In-depth, data-driven technical guides designed to help software engineers, founders, and technical architects evaluate, integrate, and scale production AI systems.
          </p>
        </header>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_GUIDES.map((guide, idx) => (
            <article
              key={idx}
              className="bg-[#0b101b] border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-cyan-950/20 space-y-6"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold">
                    {guide.tag}
                  </span>
                  <span className="text-slate-500 font-mono text-[11px]">{guide.date} • {guide.readTime}</span>
                </div>

                <Link href={guide.href} className="block group">
                  <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition leading-snug">
                    {guide.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                <Link
                  href={guide.href}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/50 transition inline-flex items-center gap-2 group"
                >
                  <span>Read Full Guide</span>
                  <svg className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>

                <span className="text-[11px] text-slate-500 font-mono">
                  Verified Blueprint
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Navigation Anchors */}
        <section className="pt-8 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="text-xs font-bold text-slate-400 hover:text-white transition flex items-center gap-1"
          >
            ← Back to Main Directory
          </Link>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link href="/news" className="text-slate-400 hover:text-cyan-400 transition">
              Breaking News
            </Link>
            <span className="text-slate-700">•</span>
            <Link href="/top-50" className="text-slate-400 hover:text-amber-400 transition">
              Top 50 2026
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}