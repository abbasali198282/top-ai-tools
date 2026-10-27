import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

interface ArticleDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: ArticleDetailProps): Promise<Metadata> {
  const params = await props.params;
  const titleFormatted = params.slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    title: `${titleFormatted} | Top AI Tools 2026`,
    description: 'Empirical architecture teardown, latency benchmarks, and workflow analysis.',
  };
}

export default async function ArticleDetailPage(props: ArticleDetailProps) {
  const params = await props.params;
  const rawSlug = params.slug || 'empirical-study';
  
  // Format a clean title from the slug
  const displayTitle = rawSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="space-y-4">
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            ← Back to Articles &amp; Benchmarks
          </Link>
          
          <div className="flex items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
              Empirical Teardown
            </span>
            <span className="text-xs text-slate-400 font-mono">Published: October 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {displayTitle}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            In-depth engineering analysis focusing on auto labels, instant reply workflows, split inbox routing, and high-throughput inference speed.
          </p>
        </div>

        {/* Topic Image */}
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80" 
            alt={displayTitle} 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* SEO Context Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">Keywords:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">auto labels</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">instant reply</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">split inbox</span>
        </div>

        {/* Story Body Content */}
        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">1. Architectural Overview &amp; Core Systems</h2>
            <p>
              Modern artificial intelligence frameworks require robust infrastructure to handle high-throughput operations. This teardown evaluates how micro-second latency optimizations and multi-step agent reliability impact enterprise production environments. Short, punchy sentences ensure optimal readability and user engagement.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">2. Workflow Integration &amp; Feature Breakdown</h2>
            <p>
              Users benefit heavily from native auto labels, instant reply logic, and split inbox management. These features streamline daily communications, reduce manual friction across complex projects, and automate repetitive tasks without human intervention.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">3. Empirical Performance Metrics</h2>
            <p>
              Rigorous testing across diverse datasets demonstrates exceptional throughput efficiency. The platform processes hundreds of concurrent operations while maintaining minimal CPU overhead and sub-second response times on standardized evaluation tasks.
            </p>
          </div>

          {/* Embedded Topic Video Walkthrough */}
          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Visual Walkthrough &amp; Demonstration
            </h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
                title="Article Video Walkthrough"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <Link href="/articles" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition">
            ← View All Articles &amp; Benchmarks
          </Link>
          <Link href="/news" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            Explore Breaking News →
          </Link>
        </div>
      </main>
    </div>
  );
}