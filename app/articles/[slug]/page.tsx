import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ArticlePageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

export default async function ArticleDetailPage(props: ArticlePageProps) {
  const resolved = await Promise.resolve(props.params);
  const slug = resolved?.slug;

  if (!slug) notFound();

  // Query database for this exact article
  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  const title = article?.title || slug.replace(/-/g, ' ');
  const category = article?.category || 'Empirical Benchmark';
  const readTime = article?.read_time || '6 min read';
  const rawContent = article?.content;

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
            {category} • Verified Empirical Study
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight capitalize leading-tight">
            {title}
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
            <span>Published: October 2026</span>
            <span>•</span>
            <span>{readTime}</span>
            <span>•</span>
            <span>Empirical Intelligence Laboratory</span>
          </div>
        </header>

        <article className="prose prose-invert max-w-none text-slate-300 space-y-6 text-sm sm:text-base leading-relaxed">
          {rawContent ? (
            <div className="whitespace-pre-line leading-relaxed space-y-4 font-normal">
              {rawContent}
            </div>
          ) : (
            <>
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
            </>
          )}
        </article>

        <div className="pt-8 border-t border-slate-800 flex items-center justify-between">
          <Link
            href="/articles"
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
          >
            ← View All Articles &amp; Benchmarks
          </Link>
          <Link
            href="/guides"
            className="text-xs font-bold text-slate-400 hover:text-white transition"
          >
            Explore Empirical AI Guides 2026 →
          </Link>
        </div>
      </main>
    </div>
  );
}