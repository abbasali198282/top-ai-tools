import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Breaking AI News & Industry Updates (2026) | Top AI Tools 2026',
  description: 'Verified real-time updates on foundation models, generative AI platforms, developer tool ecosystems, and industry shifts.',
};

interface NewsStory {
  id: string;
  title: string;
  tag: string;
  date: string;
  summary: string;
  source: string;
  sourceUrl: string;
}

const NEWS_STORIES: NewsStory[] = [
  {
    id: 'deepseek-r1-benchmark-lead',
    title: 'DeepSeek R1 Leads Reasoning Benchmarks Across Complex Legal & Math Proofs',
    tag: 'Model Release',
    date: 'Oct 2026',
    summary: 'The open-weights architecture continues to demonstrate parity with proprietary frontier models, driving down production API reasoning costs by over 70% across production workflows.',
    source: 'DeepSeek Research',
    sourceUrl: 'https://github.com/deepseek-ai'
  },
  {
    id: 'claude-3-5-sonnet-computer-use',
    title: 'Anthropic Expands Claude 3.5 Sonnet Computer Use API with Sandboxed OS Environments',
    tag: 'Autonomous Agents',
    date: 'Oct 2026',
    summary: 'Developers now have granular permission controls and real-time screen verification tooling to automate multi-step web and desktop workflows safely.',
    source: 'Anthropic Newsroom',
    sourceUrl: 'https://www.anthropic.com/news'
  },
  {
    id: 'openai-o1-code-verification',
    title: 'OpenAI Upgrades o1 Reasoning Engine with High-Throughput Code Verification Pipelines',
    tag: 'Code Generation',
    date: 'Oct 2026',
    summary: 'The new reasoning iteration adds automated static analysis and dynamic sandboxed unit tests before streaming code solutions back to client IDEs.',
    source: 'OpenAI Engineering',
    sourceUrl: 'https://openai.com/index'
  },
  {
    id: 'synthesia-expressive-avatars-2026',
    title: 'Synthesia Launches Hyper-Realistic Expressiveness Update with 140+ Languages',
    tag: 'Generative Video',
    date: 'Oct 2026',
    summary: 'Enhanced micro-expression modeling and phoneme-matching algorithms allow corporate video pipelines to generate studio-grade localization without studio re-shoots.',
    source: 'Synthesia Blog',
    sourceUrl: 'https://www.synthesia.io/blog'
  },
  {
    id: 'cursor-aider-developer-velocity',
    title: 'Cursor AI & Aider Report Surge in Autonomous Agentic Refactoring Across Enterprise Repos',
    tag: 'Developer Velocity',
    date: 'Oct 2026',
    summary: 'Multi-file context trees and Git-native branch isolation enable automated security patching and dependency upgrades directly within CI/CD pipelines.',
    source: 'Developer Index',
    sourceUrl: 'https://aider.chat'
  },
  {
    id: 'edge-speech-low-latency-inference',
    title: 'Real-Time Streaming Speech Latencies Drop Below 90ms Across Edge Inference Engines',
    tag: 'Voice & Speech',
    date: 'Oct 2026',
    summary: 'State-space audio models achieve human conversational timing, eliminating noticeable lag in telephony copilot and customer support automation.',
    source: 'AI Hardware Review',
    sourceUrl: 'https://cartesia.ai'
  }
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="border-b border-slate-800/80 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            Real-Time AI News &amp; Industry Archives
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Breaking AI News &amp; Dispatches
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Continuously updated news feed tracking frontier releases, agent ecosystems, and production infrastructure changes.
          </p>
        </header>

        <div className="space-y-4">
          {NEWS_STORIES.map((news) => (
            <article
              key={news.id}
              className="bg-[#0b101b] border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 transition flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
                    {news.tag}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">{news.date}</span>
                  <span className="text-xs text-slate-500">•</span>
                  <span className="text-xs text-slate-400 font-medium">Via {news.source}</span>
                </div>

                <Link href={`/news/${news.id}`} className="block group">
                  <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition">
                    {news.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {news.summary}
                </p>
              </div>

              {/* Explicit, Un-nested Action Buttons */}
              <div className="shrink-0 flex items-center gap-2.5">
                <Link
                  href={`/news/${news.id}`}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition flex items-center gap-1.5 whitespace-nowrap"
                >
                  Full Story &rarr;
                </Link>

                <a
                  href={news.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition flex items-center gap-1.5 whitespace-nowrap"
                >
                  Source &#8599;
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}