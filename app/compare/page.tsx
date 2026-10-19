import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import ToolBrandSquircle from '@/components/ToolBrandSquircle';

export const metadata: Metadata = {
  title: 'Compare Leading AI Models & Tools (2026) | Top AI Tools',
  description: 'Side-by-side empirical benchmark comparison of ChatGPT, Claude 3.5 Sonnet, and DeepSeek V3.',
};

const COMPARE_MODELS = [
  {
    name: 'ChatGPT (GPT-4o)',
    domain: 'openai.com',
    tagline: 'The global standard in AI reasoning...',
    pricing: 'Freemium ($20/mo)',
    latency: '340ms first-token',
    throughput: '85 tokens/sec',
    contextWindow: '128,000 tokens',
    apiAccess: 'Available (REST / WebSocket)',
    strengths: ['Fast multimodal vision', 'Massive ecosystem & GPTs', 'Code interpreter with sandboxing'],
    drawbacks: ['Usage caps on peak hours', 'Proprietary closed weights'],
    bestFor: 'General problem solving, creative drafting, and daily task automation.',
    tryUrl: 'https://chatgpt.com',
  },
  {
    name: 'Claude 3.5 Sonnet',
    domain: 'anthropic.com',
    tagline: 'Frontier reasoning & Artifacts...',
    pricing: 'Freemium ($20/mo)',
    latency: '290ms first-token',
    throughput: '92 tokens/sec',
    contextWindow: '200,000 tokens',
    apiAccess: 'Available (Anthropic SDK / AWS / GCP)',
    strengths: ['Nuanced, human-like prose', 'Interactive Artifacts workspace', 'Deep mathematical & logic reasoning'],
    drawbacks: ['Rate throttles on high context', 'No built-in image generator'],
    bestFor: 'Codebase engineering, document analysis, and complex synthesis.',
    tryUrl: 'https://claude.ai',
  },
  {
    name: 'DeepSeek V3 & R1',
    domain: 'deepseek.com',
    tagline: 'Open-weights frontier reasoning...',
    pricing: 'Free / Pay-per-token',
    latency: '410ms first-token',
    throughput: '65 tokens/sec',
    contextWindow: '128,000 tokens',
    apiAccess: 'Available (OpenAI-compatible)',
    strengths: ['Open model weights architecture', 'Remarkably cost-effective API', 'Competitive frontier math benchmarks'],
    drawbacks: ['Variable server load during peaks', 'Fewer native consumer integrations'],
    bestFor: 'Open-source research, developer self-hosting, and affordable API pipelines.',
    tryUrl: 'https://chat.deepseek.com',
  },
];

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        
        {/* Header */}
        <div className="space-y-3">
          <nav className="flex items-center space-x-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Compare Tools</span>
          </nav>
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
                ⇄ Empirical Comparison Matrix
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                ChatGPT vs Claude 3.5 Sonnet vs DeepSeek V3
              </h1>
            </div>
            
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition"
            >
              ← Back to Overview
            </Link>
          </div>
        </div>

        {/* 3-Column Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPARE_MODELS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-xl space-y-6"
            >
              <div className="space-y-5">
                {/* Unified Squircle Badge */}
                <ToolBrandSquircle
                  name={item.name}
                  domain={item.domain}
                  tagline={item.tagline}
                  rank={idx + 1}
                  size="card"
                />

                {/* Specs List */}
                <div className="space-y-3 text-xs border-t border-slate-800/80 pt-4">
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">Pricing Tier:</span>
                    <span className="font-semibold text-slate-200">{item.pricing}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">Latency:</span>
                    <span className="font-semibold text-emerald-400">{item.latency}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">Throughput:</span>
                    <span className="font-semibold text-cyan-400">{item.throughput}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">Context Window:</span>
                    <span className="font-semibold text-slate-200">{item.contextWindow}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-400">API Access:</span>
                    <span className="font-semibold text-slate-200">{item.apiAccess}</span>
                  </div>
                </div>

                {/* Strengths */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-emerald-400">Key Strengths</h4>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {item.strengths.map((str, sIdx) => (
                      <li key={sIdx}>{str}</li>
                    ))}
                  </ul>
                </div>

                {/* Drawbacks */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-rose-400">Considerations</h4>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {item.drawbacks.map((drw, dIdx) => (
                      <li key={dIdx}>{drw}</li>
                    ))}
                  </ul>
                </div>

                {/* Best For */}
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <strong className="text-white block mb-0.5">Recommended Application:</strong>
                  {item.bestFor}
                </div>
              </div>

              {/* Action Button */}
              <a
                href={item.tryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 text-center text-sm font-bold text-white bg-gradient-to-r from-[#d60087] to-[#e60094] hover:from-[#be0077] hover:to-[#ce0084] rounded-xl transition shadow-md uppercase tracking-wider block"
              >
                Visit {item.name.split(' ')[0]} ↗
              </a>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}
