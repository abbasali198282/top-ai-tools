import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Perplexity API 2026: Search, Agent & Embedding Pricing',
  description: 'Verified Perplexity API pricing: Search requests at $5 per 1,000, fast search at $1, Agent tool fees, embedding token rates and alternatives, with sources.',
  keywords: [
    'perplexity api alternative',
    'perplexity api alternatives',
    'perplexity sonar api review',
    'perplexity search api pricing 2026',
    'sonar reasoning pro latency'
  ],
  alternates: {
    canonical: 'https://www.topai-tools.org/guides/perplexity-sonar-api',
  },
  openGraph: {
    title: 'Perplexity API 2026: Search, Agent & Embedding Pricing',
    description: 'Perplexity API pricing for search requests, agent tools and embeddings, plus alternatives for teams that need different data.',
    url: 'https://www.topai-tools.org/guides/perplexity-sonar-api',
    type: 'article',
  },
};

export default function SonarDetailPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Perplexity API 2026: Search, Agent & Embedding Pricing',
    description: 'Perplexity API pricing for search requests, agent tools and embeddings, with sourced alternatives.',
    author: {
      '@type': 'Organization',
      name: 'Top AI Tools Empirical Research Desk',
      url: 'https://www.topai-tools.org',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Top AI Tools 2026',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.topai-tools.org/icon.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.topai-tools.org/guides/perplexity-sonar-api',
    },
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition"
        >
          ← Back to Empirical AI Guides 2026
        </Link>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            Deep-Dive Architectural Report • 2026 Edition
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Perplexity API: Full History, Search Fees, Token Pricing &amp; Alternatives
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
            <span>Author: Top AI Tools Empirical Research Desk</span>
            <span>•</span>
            <span>Published: October 2026</span>
            <span>•</span>
            <span>Pricing checked: 29 October 2026</span>
          </div>
        </header>

        <article className="prose prose-invert max-w-none text-slate-300 space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              1. History &amp; Innovation: The Rise of the Answer Engine API
            </h2>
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
            <h2 className="text-2xl font-bold text-white tracking-tight">
              2. What the Perplexity API Costs in 2026
            </h2>
            <p>
              Perplexity now sells several APIs under one account: Search, Agent, Embeddings and Decisions. Search is billed per successful request rather than per token, which makes it easy to model before you write any code.
            </p>
            <p>
              A standard search request costs $0.005, and that request can carry up to five queries. Fast search costs $0.001 per request. Extracted text length does not change the price, and failed or rate-limited calls are not billed.
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-[#0b101b] p-4">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-300">
                    <th className="py-2.5 px-3">Product</th>
                    <th className="py-2.5 px-3">Published Price</th>
                    <th className="py-2.5 px-3">Billing Unit</th>
                    <th className="py-2.5 px-3">What It Covers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Search API, standard</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$5.00 / 1,000</td>
                    <td className="py-3 px-3">Successful request</td>
                    <td className="py-3 px-3">Up to 20 results. Five queries in one request share a single billing unit.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Search API, fast</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$1.00 / 1,000</td>
                    <td className="py-3 px-3">Successful request</td>
                    <td className="py-3 px-3">Same response format with lower latency.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Agent web search tool</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$2.50 / 1,000</td>
                    <td className="py-3 px-3">Tool invocation</td>
                    <td className="py-3 px-3">Fast search inside an agent costs $1.00 per 1,000 instead.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Agent models</td>
                    <td className="py-3 px-3 font-mono text-slate-300">Provider rates</td>
                    <td className="py-3 px-3">Tokens</td>
                    <td className="py-3 px-3">Billed at each provider&apos;s published token rates, plus tool costs.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Embeddings, 0.6B</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$0.004 / 1M tokens</td>
                    <td className="py-3 px-3">Tokens</td>
                    <td className="py-3 px-3">1,024 dimensions. Contextualised version costs $0.008 per 1M.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Embeddings, 4B</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$0.03 / 1M tokens</td>
                    <td className="py-3 px-3">Tokens</td>
                    <td className="py-3 px-3">2,560 dimensions. Contextualised version costs $0.05 per 1M.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400">
              A successful response is billed even when it returns no results. The documentation now includes a “Migrate from Sonar” guide, so confirm which endpoint your code calls before pricing a new build.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              3. Core Features: Verified Citations, Domain Filters &amp; Reasoning
            </h2>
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
                  Reasoning models spend compute on intermediate thinking steps before the final answer, which suits multi-hop questions and structured analysis.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              4. Top Perplexity API Alternatives for 2026
            </h2>
            <p>
              While Perplexity&apos;s Agent API bundles answer generation with live tools, teams that need raw ranked results, a different model, or a lower per-request price often evaluate these alternatives. The full breakdown with published prices is in our{' '}
              <Link href="/alternatives/perplexity-api" className="text-cyan-400 font-semibold hover:underline">
                Perplexity API alternatives comparison
              </Link>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-cyan-400 font-bold text-base">Tavily AI Search</h3>
                <p className="text-xs text-slate-300">
                  Optimized specifically for agentic loops and LangChain RAG workflows. Delivers clean markdown content and structured JSON directly to your chosen LLM.
                </p>
                <Link href="/guides/tavily-api" className="text-xs text-cyan-400 font-semibold hover:underline block pt-2">
                  Read Tavily Deep Dive →
                </Link>
              </div>

              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-cyan-400 font-bold text-base">Brave Search API</h3>
                <p className="text-xs text-slate-300">
                  Provides access to an independent web index at $5 per 1,000 requests, with $5 of free credits every month and no fallback to Google or Bing.
                </p>
                <Link href="/guides/brave-search-api" className="text-xs text-cyan-400 font-semibold hover:underline block pt-2">
                  Read Brave Search Deep Dive →
                </Link>
              </div>

              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-cyan-400 font-bold text-base">Exa.ai (Metaphor)</h3>
                <p className="text-xs text-slate-300">
                  Neural search engine designed around semantic similarity embeddings. Ideal for finding hard-to-reach research papers and specialized content.
                </p>
                <Link href="/guides/exa-api" className="text-xs text-cyan-400 font-semibold hover:underline block pt-2">
                  Read Exa.ai Deep Dive →
                </Link>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              5. Implementation Example: Standard OpenAI-Compatible Client
            </h2>
            <p>
              Perplexity&apos;s earlier Sonar endpoints used an OpenAI-compatible chat interface. The example below is the legacy shape; check the current Search and Agent docs before reusing it:
            </p>
            <pre className="bg-[#0b101b] border border-slate-800 p-4 rounded-xl text-xs font-mono text-cyan-300 overflow-x-auto">
{`import OpenAI from "openai";

const perplexity = new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: "https://api.perplexity.ai"
});

async function runSonarSearch(userPrompt: string) {
  const completion = await perplexity.chat.completions.create({
    model: "sonar",
    messages: [
      { role: "system", content: "Be precise and cite sources." },
      { role: "user", content: userPrompt }
    ]
  });

  console.log("Synthesized Text:", completion.choices[0].message.content);
  // Citations are passed back in the metadata payload
  console.log("Sources:", (completion as any).citations);
}`}
            </pre>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              6. Summary &amp; Best Production Applications
            </h2>
            <p>
              The Perplexity API suits teams that want cited answers without building retrieval infrastructure. For raw SERP control, a different model, or cheaper retrieval, the sourced alternatives above are the practical route.
            </p>
          </section>
        </article>

        <div className="pt-8 border-t border-slate-800 flex justify-between items-center text-xs font-bold text-cyan-400">
          <Link href="/guides" className="hover:text-cyan-300 transition">
            ← Back to Comparison Matrix
          </Link>
          <Link href="/guides/tavily-api" className="hover:text-cyan-300 transition">
            First: Tavily Search API Deep Dive →
          </Link>
        </div>
      </main>
    </div>
  );
}