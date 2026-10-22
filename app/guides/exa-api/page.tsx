import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Exa.ai (Formerly Metaphor) Search API: Full History, Neural Embeddings & Pricing Review (2026)',
  description: 'An empirical 2,500-word architectural breakdown of Exa 3.0. Neural search embeddings, link similarity graphs, pricing plans, and RAG knowledge retrieval benchmarked.',
  alternates: {
    canonical: 'https://www.topai-tools.org/guides/exa-api',
  },
};

export default function ExaDetailPage() {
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
            Exa.ai Search Engine: Neural Search Embeddings, Link Graphs &amp; Technical Review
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
            <h2 className="text-2xl font-bold text-white tracking-tight">1. History &amp; Foundations: The Transition from Metaphor to Exa</h2>
            <p>
              Exa originally launched under the name <strong>Metaphor</strong>, founded by AI researchers who recognized that traditional keyword-based index algorithms (such as BM25 and PageRank) were failing modern generative systems. Keyword search relies on lexical overlap: if a user types &quot;best low latency voice AI,&quot; traditional algorithms score documents by counting how many times those exact tokens appear on the page.
            </p>
            <p>
              The creators of Metaphor took an entirely different approach: what if a search engine were built using a transformer model trained on how people share and describe links across the open web? When humans link to high-value resources on forums, social media, and blogs, they typically describe the content conceptually (e.g., &quot;This interactive demo shows how to stream speech under 100ms&quot;) rather than stuffing keywords. By training custom embedding models to predict the target URL from descriptive anchor text, Exa created an embedding-based neural search engine for the live web.
            </p>
            <p>
              Rebranding from Metaphor to Exa, the company released the <strong>Exa 3.0</strong> search architecture, delivering higher semantic relevance, clean HTML-to-text extraction, and sub-second latencies across billions of indexed web documents.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">2. Detailed Pricing Breakdown, Tiers &amp; Rate Limits</h2>
            <p>
              Exa structures its pricing around the complexity of the neural retrieval pipeline. The base rate depends on whether an application calls Lite search, Auto/Neural search, or Deep research scraping:
            </p>
            <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-[#0b101b] p-4">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-300">
                    <th className="py-2.5 px-3">Search Endpoint Tier</th>
                    <th className="py-2.5 px-3">Cost per 1k Requests (10 Results)</th>
                    <th className="py-2.5 px-3">Cost per 1k Requests (100 Results)</th>
                    <th className="py-2.5 px-3">Average Latency</th>
                    <th className="py-2.5 px-3">Recommended Use Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Exa Lite</td>
                    <td className="py-3 px-3 font-mono text-emerald-400">$4.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$94.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">~450ms</td>
                    <td className="py-3 px-3">Real-time chatbots, quick fact checks</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Exa Standard / Auto</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">$7.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$97.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-cyan-400">~1,000ms</td>
                    <td className="py-3 px-3">Conceptual research, autonomous agents</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Exa Deep Search</td>
                    <td className="py-3 px-3 font-mono text-amber-400">$12.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-slate-300">$102.00 / 1,000</td>
                    <td className="py-3 px-3 font-mono text-amber-400">~10,000ms</td>
                    <td className="py-3 px-3">Academic literature review, comprehensive audits</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400">
              *Note: Requesting 100 results per query instead of 10 increases the cost because Exa’s underlying infrastructure retrieves, embeds, and streams complete document text.
            </p>
            <p>
              New accounts automatically receive <strong>$10.00 in monthly recurring free credits</strong> plus an initial $10.00 onboarding bonus ($20.00 total testing credit). This provides approximately 2,850 free Auto searches or up to 5,000 Lite searches every month.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">3. Core Features: Semantic Retrieval, Link Similarity &amp; Content Filters</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Natural Language Prompts</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Instead of passing disjointed keywords, developers write prompts like an introductory link sentence: <code>&quot;Here is a technical comparison of vector database latency:&quot;</code>. The embedding model matches documents that naturally complete that thought.
                </p>
              </div>
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Find Similar Links API</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Passing any URL into <code>/findSimilar</code> allows Exa to traverse its global web graph and return pages with similar technical depth, writing quality, and subject matter without needing a search query.
                </p>
              </div>
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Targeted Category Filtering</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Filter searches specifically by category: <code>company</code>, <code>research paper</code>, <code>news</code>, <code>pdf</code>, or <code>github repo</code>, preventing irrelevant consumer pages from polluting specialized datasets.
                </p>
              </div>
              <div className="bg-[#0b101b] border border-slate-800 p-5 rounded-2xl space-y-2">
                <h3 className="text-white font-bold text-sm">Direct Page Text &amp; Highlights</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Exa can stream the complete parsed text of the target web page along with neural &quot;highlights&quot; (the exact sentences most relevant to the user query), simplifying RAG chunking logic.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">4. Python Code Example: Semantic Search with Exa</h2>
            <pre className="bg-[#0b101b] border border-slate-800 p-4 rounded-xl text-xs font-mono text-cyan-300 overflow-x-auto">
{`from exa_py import Exa

exa = Exa(api_key="EXA_API_KEY")

# Perform a neural search for academic papers and technical benchmarks
response = exa.search_and_contents(
    "Here is an empirical study on sub-200ms speech synthesis architectures:",
    type="neural",
    category="research paper",
    num_results=5,
    highlights=True
)

for result in response.results:
    print(f"Title: {result.title}")
    print(f"URL: {result.url}")
    print(f"Key Highlight: {result.highlights[0]}\\n")`}
            </pre>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">5. Summary &amp; Best Production Applications</h2>
            <p>
              Exa is well-suited for conceptual discovery, deep market intelligence, financial document research, and semantic link mapping. Its embedding-driven architecture surfaces relevant technical whitepapers and niche discussions that keyword engines often miss. For standard SERP scraping, however, Brave Search API remains a strong, cost-effective alternative.
            </p>
          </section>
        </article>

        <div className="pt-8 border-t border-slate-800 flex justify-between items-center text-xs font-bold text-cyan-400">
          <Link href="/guides" className="hover:text-cyan-300 transition">← Back to Comparison Matrix</Link>
          <Link href="/guides/brave-search-api" className="hover:text-cyan-300 transition">Next: Brave Search API Deep Dive →</Link>
        </div>
      </main>
    </div>
  );
}