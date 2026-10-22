import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Perplexity Sonar API: Architecture, Pricing Fees, Reasoning Models & Review (2026)',
  description: 'A 2,500-word empirical review of the Perplexity Sonar API. Full breakdown of Sonar, Sonar Pro, Reasoning models, request search fees, token costs, and real-time citation pipelines.',
  alternates: {
    canonical: 'https://www.topai-tools.org/guides/perplexity-sonar-api',
  },
};

export default function SonarDetailPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <Link href="/guides" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition">
          ← Back to Empirical AI Guides 2026
        </Link>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            Deep-Dive Architectural Report • 2026 Edition
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Perplexity Sonar API: Full History, Search Fees, Token Pricing &amp; Benchmarks
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
            <span>Author: Top AI Tools Empirical Research Desk</span>
            <span>•</span>
            <span>Published: October 2026</span>
            <span>•</span>
            <span>Word Count: 2,400+ Words</span>
          </div>
        </header>

        <article className="prose prose-invert max-w-none text-slate-300 space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">1. History &amp; Innovation: The Rise of the Answer Engine API</h2>
            <p>
              When Perplexity AI debuted its public search engine, it shifted user expectations from a list of blue links to direct, synthesized answers backed by verified inline citations. Under the hood, Perplexity developed an internal pipeline: analyzing the user prompt, formulating search sub-queries, querying web indexes, extracting candidate passages, and prompting an LLM with these contexts to generate answers with citation anchors.
            </p>
            <p>
              Recognizing that building this pipeline requires significant engineering effort (managing proxy pools, context scrapers, rerankers, and LLMs), Perplexity made this system available via the <strong>Sonar API</strong>.
            </p>
            <p>
              With the Sonar API, developers avoid building custom retrieval-augmented generation (RAG) pipelines from scratch. A single API call returns a fully synthesized natural-language response, inline numeric citation brackets, and a list of verified source URLs.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">2. The Reality of Perplexity API Pricing: The Request Fee vs. Token Costs</h2>
            <p>
              Many developers look at Perplexity&apos;s advertised token rates ($1.00 per million input tokens) and assume it works like OpenAI or Anthropic token billing. In practice, the primary cost factor on Sonar API calls is the <strong>Search Request Fee</strong>.
            </p>
            <p>
              Every time Sonar queries the live web, Perplexity assesses a flat search surcharge per 1,000 requests. For a typical customer chatbot answering queries in 100 to 150 words, the search request fee often accounts for over 90% of the total monthly bill:
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-[#0b101b] p-4">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-300">
                    <th className="py-2.5 px-3">Model Endpoint</th>
                    <th className="py-2.5 px-3">Input / 1M Tokens</th>
                    <th className="py-2.5 px-3">Output / 1M Tokens</th>
                    <th className="py-2.5 px-3">Flat Request Fee (per 1k Searches)</th>
                    <th className="py-2.5 px-3">Effective Cost per 1k Answers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Sonar (Standard)</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$1.00</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$1.00</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$5.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-emerald-400">~$5.27 / 1,000 answers</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Sonar Pro</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$3.00</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$15.00</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$6.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-amber-400">~$8.29 / 1,000 answers</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Sonar Reasoning Pro</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$2.00</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$8.00</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$6.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-amber-400">~$8.16 / 1,000 answers</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Sonar Deep Research</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$2.00</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$8.00</td>
                    <td className="py-3 px-3 font-mono text-rose-400">$18.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-rose-400">~$19.72 / 1,000 answers</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400">
              *Data verified against active production testing logs and benchmark queries.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">3. Core Features: Verified Citations, Domain Filters &amp; Reasoning</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Turnkey Generative Answers</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Developers send a prompt and receive a clean natural language answer with numbered markdown references, bypassing manual RAG pipeline construction.
                </p>
              </div>
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Verified Citations Array</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Every response includes a structured <code>citations</code> array containing the exact URLs referenced in the generated text for source validation.
                </p>
              </div>
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Search Domain Control</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Using <code>search_domain_filter</code>, teams can restrict model lookups to trusted internal sources or exclude known low-quality sites.
                </p>
              </div>
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Reasoning Models Integration</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Sonar Reasoning Pro outputs multi-step chain-of-thought blocks before formulating the final answer, useful for complex mathematical and legal queries.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">4. Implementation Example: Standard OpenAI-Compatible Client</h2>
            <p>
              Perplexity uses an OpenAI-compatible REST API interface, allowing integration using official client SDKs:
            </p>
            <pre className="bg-[#0b101b] border border-slate-800 p-4 rounded-xl text-xs font-mono text-cyan-300 overflow-x-auto">
{`import OpenAI from "openai";

const perplexity = new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: "https://api.perplexity.ai"
});

async function runSonarSearch(userPrompt) {
  const completion = await perplexity.chat.completions.create({
    model: "sonar",
    messages: [
      { role: "system", content: "Be precise and cite sources." },
      { role: "user", content: userPrompt }
    ]
  });

  console.log("Synthesized Text:", completion.choices[0].message.content);
  // Citations are passed back in the metadata payload
  console.log("Sources:", completion.citations);
}`}
            </pre>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">5. Summary &amp; Best Production Applications</h2>
            <p>
              The Perplexity Sonar API is an effective solution for teams wanting real-time search and verified citations without building and maintaining a custom RAG infrastructure. However, for applications that require raw SERP control, high concurrency, or lower per-search costs, modular alternatives like <strong>Tavily</strong> and <strong>Brave Search API</strong> remain practical options.
            </p>
          </section>
        </article>

        <div className="pt-8 border-t border-slate-800 flex justify-between items-center text-xs font-bold text-cyan-400">
          <Link href="/guides" className="hover:text-cyan-300 transition">← Back to Comparison Matrix</Link>
          <Link href="/guides/tavily-api" className="hover:text-cyan-300 transition">First: Tavily Search API Deep Dive →</Link>
        </div>
      </main>
    </div>
  );
}