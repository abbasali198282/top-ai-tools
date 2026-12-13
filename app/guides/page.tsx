import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'AI Search API Guides 2026 | Recorded Pricing & Specs',
  description: 'Recorded pricing, published rate limits, and vendor-reported specifications for Tavily, Exa, Brave Search, and Perplexity Sonar APIs.',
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
            📘 Recorded Pricing • Vendor-Published Specs
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            AI Search API Guides 2026
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Recorded pricing, published rate limits, and vendor-reported specifications across the leading autonomous search APIs. Latency ranges are the figures each vendor publishes; we do not run our own speed tests.
          </p>
        </header>

        {/* 1. Verified Live Pricing and Specs Comparison Table (White Background) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Recorded Pricing &amp; Specs Comparison Table
            </h2>
            <span className="text-xs text-slate-400 font-mono">
              Pricing recorded • October 2026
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
                  <th className="py-4 px-5">Reported Latency (vendor)</th>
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

        {/* 2. Four Dedicated Comparison Cards (Vertically Elongated + Vertical Feature Lists) */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Enterprise Search &amp; RAG API Comparison
            </h2>
            <p className="text-sm text-slate-400">
              Detailed breakdown of features, architectures, and pricing across the four frontier search providers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Card 1: Tavily */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 text-slate-900 flex flex-col justify-between shadow-2xl min-h-[660px] border border-slate-200 hover:shadow-cyan-900/10 transition-shadow">
              <div className="space-y-5">
                {/* Header Preview Box */}
                <div className="bg-[#0b101b] rounded-2xl p-5 text-white flex flex-col justify-between min-h-[145px] shadow-inner">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span className="font-bold">01</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-xl font-black tracking-tight text-white">Tavily</div>
                    <div className="text-xs text-slate-400 truncate">Agentic search &amp; RAG extraction...</div>
                  </div>
                </div>

                {/* Title & Pricing Tier */}
                <div className="flex items-center justify-between pt-1">
                  <h3 className="font-extrabold text-lg text-slate-950">Tavily</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-slate-300 bg-slate-100 text-slate-700">
                    FREEMIUM
                  </span>
                </div>

                {/* Features Arranged Vertically */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Capabilities</div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Multi-Agent Orchestration
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Clean Markdown Extraction
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      LangChain &amp; LlamaIndex Native
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Sub-600ms Real-Time RAG
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed pt-2">
                  Real-time search engine built specifically for autonomous AI agents, eliminating web scraping clutter and delivering clean markdown context.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <Link
                  href="/guides/tavily-api"
                  className="w-full py-3 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg shadow-pink-600/20 transition duration-200 block"
                >
                  Full History →
                </Link>
              </div>
            </div>

            {/* Card 2: Exa.ai */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 text-slate-900 flex flex-col justify-between shadow-2xl min-h-[660px] border border-slate-200 hover:shadow-cyan-900/10 transition-shadow">
              <div className="space-y-5">
                {/* Header Preview Box */}
                <div className="bg-[#0b101b] rounded-2xl p-5 text-white flex flex-col justify-between min-h-[145px] shadow-inner">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span className="font-bold">02</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-xl font-black tracking-tight text-white">Exa.ai</div>
                    <div className="text-xs text-slate-400 truncate">Neural embeddings &amp; link graphs...</div>
                  </div>
                </div>

                {/* Title & Pricing Tier */}
                <div className="flex items-center justify-between pt-1">
                  <h3 className="font-extrabold text-lg text-slate-950">Exa.ai</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-slate-300 bg-slate-100 text-slate-700">
                    FREEMIUM
                  </span>
                </div>

                {/* Features Arranged Vertically */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Capabilities</div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Neural Web Embeddings
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Global Link Similarity Graph
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Semantic Meaning Matching
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Direct Page Highlights &amp; Text
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed pt-2">
                  Deep neural search engine trained on internet links to retrieve documents based on semantic conceptual meaning rather than keyword matching.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <Link
                  href="/guides/exa-api"
                  className="w-full py-3 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg shadow-pink-600/20 transition duration-200 block"
                >
                  Full History →
                </Link>
              </div>
            </div>

            {/* Card 3: Brave Search API */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 text-slate-900 flex flex-col justify-between shadow-2xl min-h-[660px] border border-slate-200 hover:shadow-cyan-900/10 transition-shadow">
              <div className="space-y-5">
                {/* Header Preview Box */}
                <div className="bg-[#0b101b] rounded-2xl p-5 text-white flex flex-col justify-between min-h-[145px] shadow-inner">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span className="font-bold">03</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-xl font-black tracking-tight text-white">Brave Search</div>
                    <div className="text-xs text-slate-400 truncate">Independent index &amp; high QPS...</div>
                  </div>
                </div>

                {/* Title & Pricing Tier */}
                <div className="flex items-center justify-between pt-1">
                  <h3 className="font-extrabold text-lg text-slate-950">Brave Search</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-slate-300 bg-slate-100 text-slate-700">
                    PAID / TIERED
                  </span>
                </div>

                {/* Features Arranged Vertically */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Capabilities</div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      100% Independent Index
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      50 QPS Concurrency Support
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Clean Structured JSON SERP
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Zero Tracking Privacy First
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed pt-2">
                  Billions of independently crawled web pages delivering unfiltered JSON search results at 50 requests per second with high reliability.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <Link
                  href="/guides/brave-search-api"
                  className="w-full py-3 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg shadow-pink-600/20 transition duration-200 block"
                >
                  Full History →
                </Link>
              </div>
            </div>

            {/* Card 4: Perplexity Sonar API */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 text-slate-900 flex flex-col justify-between shadow-2xl min-h-[660px] border border-slate-200 hover:shadow-cyan-900/10 transition-shadow">
              <div className="space-y-5">
                {/* Header Preview Box */}
                <div className="bg-[#0b101b] rounded-2xl p-5 text-white flex flex-col justify-between min-h-[145px] shadow-inner">
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                    <span className="font-bold">04</span>
                    <span>2026</span>
                  </div>
                  <div className="space-y-1 text-center py-2">
                    <div className="text-xl font-black tracking-tight text-white">Perplexity Sonar</div>
                    <div className="text-xs text-slate-400 truncate">Synthesized search &amp; citations...</div>
                  </div>
                </div>

                {/* Title & Pricing Tier */}
                <div className="flex items-center justify-between pt-1">
                  <h3 className="font-extrabold text-lg text-slate-950">Perplexity</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border border-slate-300 bg-slate-100 text-slate-700">
                    PAID API
                  </span>
                </div>

                {/* Features Arranged Vertically */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Capabilities</div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Turnkey Generative Answers
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Verified Live URL Citations
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      Sonar Reasoning Pro Chain
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-700/10 border border-cyan-700/20 text-cyan-900 font-semibold text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
                      OpenAI-Compatible Endpoint
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed pt-2">
                  Turnkey conversational search model combining frontier reasoning with real-time web citations, bypassing traditional RAG development.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <Link
                  href="/guides/perplexity-sonar-api"
                  className="w-full py-3 rounded-xl font-bold text-xs bg-[#e11d74] hover:bg-[#c71764] text-white text-center shadow-lg shadow-pink-600/20 transition duration-200 block"
                >
                  Full History →
                </Link>
              </div>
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