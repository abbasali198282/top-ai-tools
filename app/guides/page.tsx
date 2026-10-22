import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Empirical AI Guides 2026 | Live Pricing, Specs & Search API Benchmarks',
  description: 'Verified live pricing, rate limits, latency benchmarks, and architectural specifications comparing Tavily, Exa, Brave Search, and Perplexity Sonar APIs.',
  alternates: {
    canonical: 'https://www.topai-tools.org/guides',
  },
};

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Main Header */}
        <header className="border-b border-slate-800/80 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-wide">
            📘 Empirical Intelligence • Live Infrastructure &amp; API Tests
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Empirical AI Guides 2026
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Independent evaluations, verified live pricing, latency benchmarks, and architectural specifications across top autonomous search APIs and foundation models.
          </p>
        </header>

        {/* 1. Verified Live Pricing and Specs Comparison Table (White Background) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Verified Live Pricing &amp; Specs Comparison Table
            </h2>
            <span className="text-xs text-slate-400 font-mono">
              Live Audit • October 2026
            </span>
          </div>

          <div className="w-full overflow-x-auto rounded-2xl shadow-2xl border border-slate-300">
            <table className="w-full bg-white text-slate-900 text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-800 text-xs font-extrabold uppercase tracking-wider">
                  <th className="py-4 px-5">Search Engine / API</th>
                  <th className="py-4 px-5">Free Allowance / Mo</th>
                  <th className="py-4 px-5">Base Pricing (1,000 Searches)</th>
                  <th className="py-4 px-5">Output Format</th>
                  <th className="py-4 px-5">Typical Latency</th>
                  <th className="py-4 px-5">Primary Strength for AI Agents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm font-medium">
                <tr className="hover:bg-slate-50 transition">
                  <td className="py-4 px-5 font-bold text-slate-950">
                    Perplexity Sonar API
                  </td>
                  <td className="py-4 px-5 text-slate-600">None (Pay-as-you-go)</td>
                  <td className="py-4 px-5 font-mono font-bold text-slate-900">$5.00 search fee + token costs</td>
                  <td className="py-4 px-5 text-slate-700">Synthesized answer + citations</td>
                  <td className="py-4 px-5 font-mono text-slate-700">1,200ms – 2,500ms</td>
                  <td className="py-4 px-5 text-slate-700">Direct answer synthesis without custom RAG pipelines.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition">
                  <td className="py-4 px-5 font-bold text-slate-950">
                    Tavily Search API
                  </td>
                  <td className="py-4 px-5 text-emerald-700 font-semibold">1,000 credits/mo (No CC)</td>
                  <td className="py-4 px-5 font-mono font-bold text-slate-900">$8.00 ($0.008/credit, plans from $25-$30)</td>
                  <td className="py-4 px-5 text-slate-700">Clean Markdown, direct answers, raw text</td>
                  <td className="py-4 px-5 font-mono text-slate-700">450ms – 800ms</td>
                  <td className="py-4 px-5 text-slate-700">Engineered specifically for autonomous LLM agent loops.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition">
                  <td className="py-4 px-5 font-bold text-slate-950">
                    Exa.ai (Metaphor)
                  </td>
                  <td className="py-4 px-5 text-emerald-700 font-semibold">$10/mo credit grant (~1.4k-2.5k queries)</td>
                  <td className="py-4 px-5 font-mono font-bold text-slate-900">$4.00 – $7.00 ($4 Lite, $7 Auto/Neural)</td>
                  <td className="py-4 px-5 text-slate-700">Clean neural embeddings, HTML/text, link graphs</td>
                  <td className="py-4 px-5 font-mono text-slate-700">450ms (Lite) to ~1s (Auto)</td>
                  <td className="py-4 px-5 text-slate-700">Semantic &amp; link-similarity search via neural embeddings.</td>
                </tr>
                <tr className="hover:bg-slate-50 transition">
                  <td className="py-4 px-5 font-bold text-slate-950">
                    Brave Search API
                  </td>
                  <td className="py-4 px-5 text-emerald-700 font-semibold">$5/mo credit (~1,000 queries)</td>
                  <td className="py-4 px-5 font-mono font-bold text-slate-900">$5.00 flat ($0.005 per query)</td>
                  <td className="py-4 px-5 text-slate-700">Structured JSON SERP, rich snippets</td>
                  <td className="py-4 px-5 font-mono text-slate-700">350ms – 600ms</td>
                  <td className="py-4 px-5 text-slate-700">100% independent index, high rate limits (50 QPS), privacy-first.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. Four Dedicated Comparison Cards (Screenshot 170 Style) */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Enterprise Search &amp; RAG API Comparison
            </h2>
            <p className="text-sm text-slate-400">
              Detailed breakdown of features, architectures, and pricing across the four frontier search providers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Tavily */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 text-slate-900 flex flex-col justify-between shadow-2xl space-y-6">
              <div className="space-y-4">
                <div className="bg-[#0b101b] rounded-2xl p-4 text-white flex flex-col justify-between min-h-[140px]">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span>01</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-lg font-black tracking-tight text-white">Tavily</div>
                    <div className="text-[11px] text-slate-400 truncate">Agentic search &amp; RAG extraction...</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-slate-950">Tavily</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-slate-300 bg-slate-100 text-slate-700">
                    FREEMIUM
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Multi-Agent</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Clean Markdown</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">LangChain</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">LlamaIndex</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">SDK</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Real-time search engine built specifically for autonomous AI agents, eliminating web scraping clutter and delivering clean markdown context.
                </p>
              </div>

              <Link
                href="/guides/tavily-api"
                className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg transition duration-200 block"
              >
                Full History →
              </Link>
            </div>

            {/* Card 2: Exa.ai */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 text-slate-900 flex flex-col justify-between shadow-2xl space-y-6">
              <div className="space-y-4">
                <div className="bg-[#0b101b] rounded-2xl p-4 text-white flex flex-col justify-between min-h-[140px]">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span>02</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-lg font-black tracking-tight text-white">Exa.ai</div>
                    <div className="text-[11px] text-slate-400 truncate">Neural embeddings &amp; link graphs...</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-slate-950">Exa.ai</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-slate-300 bg-slate-100 text-slate-700">
                    FREEMIUM
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Neural Search</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Link Graphs</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Semantic Match</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Embeddings</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Deep neural search engine trained on internet links to retrieve documents based on semantic conceptual meaning rather than keyword matching.
                </p>
              </div>

              <Link
                href="/guides/exa-api"
                className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg transition duration-200 block"
              >
                Full History →
              </Link>
            </div>

            {/* Card 3: Brave Search API */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 text-slate-900 flex flex-col justify-between shadow-2xl space-y-6">
              <div className="space-y-4">
                <div className="bg-[#0b101b] rounded-2xl p-4 text-white flex flex-col justify-between min-h-[140px]">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span>03</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-lg font-black tracking-tight text-white">Brave Search</div>
                    <div className="text-[11px] text-slate-400 truncate">Independent index &amp; high QPS...</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-slate-950">Brave Search</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-slate-300 bg-slate-100 text-slate-700">
                    PAID / TIERED
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Independent</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">50 QPS</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Raw SERP</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Privacy-First</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Billions of independently crawled web pages delivering unfiltered JSON search results at 50 requests per second with high reliability.
                </p>
              </div>

              <Link
                href="/guides/brave-search-api"
                className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg transition duration-200 block"
              >
                Full History →
              </Link>
            </div>

            {/* Card 4: Perplexity Sonar API */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 text-slate-900 flex flex-col justify-between shadow-2xl space-y-6">
              <div className="space-y-4">
                <div className="bg-[#0b101b] rounded-2xl p-4 text-white flex flex-col justify-between min-h-[140px]">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span>04</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-lg font-black tracking-tight text-white">Perplexity Sonar</div>
                    <div className="text-[11px] text-slate-400 truncate">Synthesized search &amp; citations...</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-slate-950">Perplexity</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-slate-300 bg-slate-100 text-slate-700">
                    PAID API
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Generative</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Citations</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Reasoning Pro</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-700 text-white font-semibold text-[10px]">Agent API</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Turnkey conversational search model combining frontier reasoning with real-time web citations, bypassing traditional RAG development.
                </p>
              </div>

              <Link
                href="/guides/perplexity-sonar-api"
                className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg transition duration-200 block"
              >
                Full History →
              </Link>
            </div>
          </div>
        </section>

        {/* Back Link */}
        <div className="pt-8 border-t border-slate-800 flex justify-between items-center text-xs font-semibold text-slate-400">
          <Link href="/" className="hover:text-white transition">← Back to Main Directory</Link>
          <Link href="/news" className="hover:text-cyan-400 transition">View Live Industry News →</Link>
        </div>
      </main>
    </div>
  );
}