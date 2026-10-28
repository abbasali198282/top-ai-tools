import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editorial Methodology & Benchmark Testing Standards | Top AI Tools',
  description: 'Our objective evaluation framework, E-E-A-T benchmark testing criteria, and verification methodology for indexing artificial intelligence software.',
};

export default function EditorialMethodologyPage() {
  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Editorial Methodology</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 font-semibold">
            🛡 Verified Trust & Evaluation Framework
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Editorial Review Policy & Benchmark Standards
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            How Top AI Tools rigorously tests, categorizes, scores, and updates every artificial intelligence software solution in its index.
          </p>
        </header>

        {/* Section 1: Objective Mission */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">1. Mission & Editorial Independence</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Top AI Tools is an independent directory designed to eliminate hype and deliver raw, reproducible data for developers, founders, and enterprises. No tool provider can pay for a higher rating, altered pros and cons, or artificial placement at the top of organic benchmark filters.
          </p>
          <div className="p-4 rounded-2xl bg-[#0b0f19] border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-emerald-400 font-semibold">(Seo Experts Says : </strong>
            Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
          </div>
        </section>

        {/* Section 2: Core Testing Criteria */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">2. Evaluation & Scoring Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-indigo-400 font-bold text-sm">⚡ Latency & Throughput</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                We measure token generation speeds, cold-start response latency, and endpoint availability during peak traffic windows.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold text-sm">🧠 Reasoning & Accuracy</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Models undergo structured test suites evaluating multi-step logic, code compilation rates, and hallucination frequency.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-emerald-400 font-bold text-sm">💳 Pricing Transparency</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                We audit credit card obligations, free tier limitations, token overage pricing, and hidden enterprise tiers.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-amber-400 font-bold text-sm">🔒 Privacy & Data Retention</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Reviewing whether customer inputs are used to train foundational weights, alongside SOC2 and HIPAA compliance statuses.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Community Ratings */}
        <section className="space-y-4 border-t border-slate-800/80 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white">3. Community Review Verification</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            All user reviews submitted through our interactive evaluation widgets pass through automated spam heuristics and moderation checks. Reviews containing duplicate text, bot signatures, or conflict-of-interest patterns are pruned to preserve ranking integrity.
          </p>
        </section>

        {/* Section 4: Corrections & Inquiries */}
        <section className="space-y-4 border-t border-slate-800/80 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white">4. Updates, Corrections & Contact</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            AI software releases updates weekly. When a provider publishes a new model version or adjusts pricing, revisions are verified and deployed to our live index within 24 to 48 hours.
          </p>
          <p className="text-xs text-slate-400">
            Have a benchmark update or editorial inquiry? Contact our review desk at{' '}
            <a href="mailto:contact@topai-tools.org" className="text-cyan-400 hover:underline">
              contact@topai-tools.org
            </a>.
          </p>
        </section>

        {/* Footer Back Link */}
        <div className="pt-8 border-t border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-800 transition"
          >
            ← Back to All AI Tools
          </Link>
        </div>
      </div>
    </main>
  );
}