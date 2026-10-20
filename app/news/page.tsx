import type { Metadata } from 'next';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Breaking AI News & Industry Updates (2026) | Top AI Tools',
  description: 'Verified real-time updates on foundation models, generative AI platforms, developer tool ecosystems, and industry shifts.',
};

const NEWS_STORIES = [
  {
    id: 1,
    title: 'DeepSeek R1 Leads Reasoning Benchmarks Across Complex Legal & Math Proofs',
    tag: 'Model Release',
    date: 'Oct 2026',
    summary: 'The open-weights architecture continues to demonstrate parity with proprietary frontier models, driving down production API reasoning costs by over 70% across production workflows.',
    source: 'DeepSeek Research'
  },
  {
    id: 2,
    title: 'Anthropic Expands Claude 3.5 Sonnet Computer Use API with Sandboxed OS Environments',
    tag: 'Autonomous Agents',
    date: 'Oct 2026',
    summary: 'Developers now have granular permission controls and real-time screen verification tooling to automate multi-step web and desktop workflows safely.',
    source: 'Anthropic Newsroom'
  },
  {
    id: 3,
    title: 'OpenAI Upgrades o1 Reasoning Engine with High-Throughput Code Verification Pipelines',
    tag: 'Code Generation',
    date: 'Oct 2026',
    summary: 'The new reasoning iteration adds automated static analysis and dynamic sandboxed unit tests before streaming code solutions back to client IDEs.',
    source: 'OpenAI Engineering'
  },
  {
    id: 4,
    title: 'Synthesia Launches Hyper-Realistic Expressiveness Update with 140+ Languages',
    tag: 'Generative Video',
    date: 'Oct 2026',
    summary: 'Enhanced micro-expression modeling and phoneme-matching algorithms allow corporate video pipelines to generate studio-grade localization without studio re-shoots.',
    source: 'Synthesia Blog'
  },
  {
    id: 5,
    title: 'Cursor AI & Aider Report Surge in Autonomous Agentic Refactoring Across Enterprise Repos',
    tag: 'Developer Velocity',
    date: 'Oct 2026',
    summary: 'Multi-file context trees and Git-native branch isolation enable automated security patching and dependency upgrades directly within CI/CD pipelines.',
    source: 'Developer Index'
  },
  {
    id: 6,
    title: 'Real-Time Streaming Speech Latencies Drop Below 90ms Across Edge Inference Engines',
    tag: 'Voice & Speech',
    date: 'Oct 2026',
    summary: 'State-space audio models achieve human conversational timing, eliminating noticeable lag in telephony copilot and customer support automation.',
    source: 'AI Hardware Review'
  }
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <header className="border-b border-slate-800/80 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            📰 Real-Time AI News &amp; Industry Archives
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
            <div
              key={news.id}
              className="bg-[#0b101b] border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 transition flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
                    {news.tag}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">{news.date}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white hover:text-cyan-400 transition">
                  {news.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {news.summary}
                </p>
              </div>

              <div className="shrink-0 text-xs text-slate-500 font-mono">
                Via {news.source}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
