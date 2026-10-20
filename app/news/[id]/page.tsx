import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

interface NewsDetailPageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default async function NewsDetailPage(props: NewsDetailPageProps) {
  const resolved = await Promise.resolve(props.params);
  const storyId = resolved?.id || 'news';

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan-400 transition"
        >
          ← Back to Breaking AI News
        </Link>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            Verified Industry Dispatch • 2026
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight capitalize">
            {storyId.replace(/-/g, ' ')}
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
            <span>Published: October 2026</span>
            <span>•</span>
            <span>Empirical Intelligence Desk</span>
          </div>
        </header>

        <article className="prose prose-invert max-w-none text-slate-300 space-y-6 text-sm sm:text-base leading-relaxed">
          <p>
            Frontier AI labs and open-weights consortiums continue to drive down operational latency while scaling inference reasoning capabilities. Through iterative post-training, reinforcement learning pipelines, and verified unit-test frameworks, model outputs exhibit significantly lower hallucination rates in production contexts.
          </p>
          <div className="p-6 rounded-2xl bg-[#0b101b] border border-slate-800 space-y-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Key Takeaways</h3>
            <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
              <li>Inference costs have decreased across standardized reasoning tasks by over 70%.</li>
              <li>Agentic developer environments now natively integrate sandboxed browser and operating system execution.</li>
              <li>Production pipelines increasingly favor specialized low-latency state-space models for real-time speech and telephony.</li>
            </ul>
          </div>
        </article>

        <div className="pt-6 border-t border-slate-800 flex justify-between items-center">
          <Link
            href="/articles"
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
          >
            Explore Empirical Benchmarks & Articles →
          </Link>
          <Link
            href="/tools"
            className="text-xs font-bold text-slate-400 hover:text-white transition"
          >
            Browse Full Tool Directory →
          </Link>
        </div>
      </main>
    </div>
  );
}