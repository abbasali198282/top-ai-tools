import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

interface ArticlePageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

export default async function ArticleDetailPage(props: ArticlePageProps) {
  const resolved = await Promise.resolve(props.params);
  const slug = resolved?.slug || 'article';
  const cleanTitle = slug.replace(/-/g, ' ');

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Articles &amp; Benchmarks
        </Link>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            Empirical Benchmark Paper • 2026
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight capitalize leading-tight">
            {cleanTitle}
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
            <span>Published: October 2026</span>
            <span>•</span>
            <span>Empirical Intelligence Laboratory</span>
          </div>
        </header>

        <article className="prose prose-invert max-w-none text-slate-300 space-y-6 text-sm sm:text-base leading-relaxed">
          <p className="text-lg text-slate-200 leading-relaxed font-medium">
            This study evaluates empirical latency, reasoning depth, resource utilization, and production failover across next-generation foundation systems.
          </p>

          <div className="p-6 rounded-2xl bg-[#0b101b] border border-slate-800 space-y-3 my-6">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Empirical Highlights</h3>
            <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-slate-300">
              <li>Inference reasoning benchmarks reveal parity between optimized open-weights models and proprietary frontier systems.</li>
              <li>Quantized edge-models demonstrate sustainable real-time responsiveness without dedicated data center clustering.</li>
              <li>Autonomous validation pipelines consistently suppress hallucination in multi-step enterprise workflows.</li>
            </ul>
          </div>

          <h2 className="text-2xl font-black text-white pt-4">Benchmarking Methodology</h2>
          <p>
            Standardized benchmarks were conducted under strict concurrency loads using automated seed prompts across code synthesis, symbolic logic, medical pathology verification, and robotic spatial navigation. Each output was scored using dual cross-evaluators to isolate variance.
          </p>
        </article>

        <div className="pt-8 border-t border-slate-800 flex items-center justify-between">
          <Link
            href="/articles"
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
          >
            ← View All Articles &amp; Benchmarks
          </Link>
          <Link
            href="/tools"
            className="text-xs font-bold text-slate-400 hover:text-white transition"
          >
            Explore 1,032+ Verified Tools →
          </Link>
        </div>
      </main>
    </div>
  );
}