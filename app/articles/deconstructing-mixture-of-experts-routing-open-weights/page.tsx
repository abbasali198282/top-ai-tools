import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Deconstructing Mixture-of-Experts (MoE) Routing in Open-Weight Models',
  description: 'Exploring how sparse active parameter selection reduces enterprise compute overhead.',
};

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
          ← Back to Articles &amp; Benchmarks
        </Link>
        <div className="space-y-4">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">Architecture</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Deconstructing Mixture-of-Experts (MoE) Routing in Open-Weight Models
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Exploring how sparse active parameter selection reduces enterprise compute overhead without sacrificing reasoning depth.
          </p>
        </div>

        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80" 
            alt="MoE Routing" 
            className="w-full h-full object-cover block"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">SEO Context:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">mixture of experts</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">MoE routing</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">VRAM optimization</span>
        </div>

        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">1. Core Architectural Analysis &amp; Overview</h2>
            <p>Mixture-of-Experts (MoE) architectures have fundamentally changed how foundation models balance compute costs with intelligence output. By activating only a fraction of total model parameters per token, systems achieve high throughput on consumer and enterprise GPUs.</p>
            <p>In this technical guide, we examine router gate mechanisms, expert load balancing penalties, and inference memory mapping strategies. Developers deploying open-weight models locally will find actionable insights on minimizing VRAM bottlenecks.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">2. Empirical Benchmarks &amp; Performance Metrics</h2>
            <p>Optimizing sparse router gates requires careful calibration of gating networks and token dispatch algorithms. When scaling across multi-node GPU clusters, communication overhead between expert nodes often becomes the primary performance bottleneck.</p>
            <p>Our laboratory benchmarks indicate that dynamic load balancing prevents expert starvation, ensuring uniform hardware utilization. This architectural refinement translates directly into lower inference costs for high-volume enterprise applications.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">3. Workflow Automation &amp; Integration Protocols</h2>
            <p>As the open-source community continues to innovate around sovereign local models, understanding MoE routing mechanics remains essential for engineers building specialized domain-specific copilots and autonomous agent pipelines.</p>
            <p>Advanced routing strategies also integrate predictive caching to preload expert weights before token dispatch, shaving off critical milliseconds during high-concurrency production deployments.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">4. Production Scaling &amp; Future Outlook</h2>
            <p>Deploying sparse models at scale requires specialized inference servers equipped with pipeline parallelism to ensure seamless execution across heterogeneous hardware clusters.</p>
          </div>

          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Visual Walkthrough &amp; Demonstration
            </h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe src="https://www.youtube-nocookie.com/embed/WO2Mj_DjEd0" title="MoE Demo" className="w-full h-full border-0" allowFullScreen />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}