import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'The Rise of Local AI: Running Quantized Models on Consumer Workstations',
  description: 'An architectural review of 4-bit quantization, VRAM memory mapping, and offline productivity.',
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
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">Hardware</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            The Rise of Local AI: Running Quantized Models on Consumer Workstations
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            An architectural review of 4-bit quantization, VRAM memory mapping, and offline productivity applications.
          </p>
        </div>

        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80" 
            alt="Local AI" 
            className="w-full h-full object-cover block"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">SEO Context:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">local AI</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">quantized models</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">VRAM optimization</span>
        </div>

        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">1. Core Architectural Analysis &amp; Overview</h2>
            <p>Sovereign local AI has transitioned from experimental curiosity to robust production reality. With advanced 4-bit and 5-bit GGUF quantization, developers can run frontier-class reasoning models directly on desktop workstations.</p>
            <p>This teardown evaluates hardware temperature limits, token generation speeds across unified memory architectures, and complete offline privacy configurations.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">2. Empirical Benchmarks &amp; Performance Metrics</h2>
            <p>Running models locally eliminates external API subscription costs and guarantees absolute data privacy for confidential corporate codebases. However, hardware constraints require careful management of context windows and batch sizes.</p>
            <p>Unified memory architectures on modern desktop chipsets facilitate efficient weight streaming between system RAM and GPU compute units. This bridging technique unlocks high token throughput previously restricted to dedicated server hardware.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">3. Workflow Automation &amp; Integration Protocols</h2>
            <p>As quantization algorithms evolve, the accuracy gap between unquantized float16 checkpoints and highly compressed 4-bit models continues to narrow, empowering developers with powerful on-device intelligence.</p>
            <p>Proper thermal dissipation and adequate power supply units remain essential considerations for sustaining prolonged inference workloads on consumer hardware.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">4. Production Scaling &amp; Future Outlook</h2>
            <p>On-device hardware acceleration continues to advance, bringing enterprise-grade inference capabilities to local developer setups without compromising security.</p>
          </div>

          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Visual Walkthrough &amp; Demonstration
            </h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe src="https://www.youtube-nocookie.com/embed/BE7oGLUsNkA" title="Local AI Demo" className="w-full h-full border-0" allowFullScreen />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}