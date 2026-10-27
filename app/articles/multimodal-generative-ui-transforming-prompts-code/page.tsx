import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Multimodal Generative UI: Transforming Text Prompts into Production Code',
  description: 'Teardown of browser WebContainers and automated compilers generating React components.',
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
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">Development</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Multimodal Generative UI: Transforming Text Prompts into Production Code
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Teardown of browser WebContainers and automated compilers generating accessible React components.
          </p>
        </div>

        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80" 
            alt="Generative UI" 
            className="w-full h-full object-cover block"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">SEO Context:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">generative UI</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">WebContainers</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">React components</span>
        </div>

        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">1. Core Architectural Analysis &amp; Overview</h2>
            <p>Generative user interface platforms translate natural language design briefs into fully functional React and Tailwind CSS components instantly. Behind the interface, browser-based WebAssembly runtimes compile and execute code live.</p>
            <p>We review the architectural mechanics of AST parsing, real-time error feedback loops, and automated deployment pipelines.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">2. Empirical Benchmarks &amp; Performance Metrics</h2>
            <p>By running complete Node.js environments inside browser sandboxes, developers can test frontend components and backend endpoints without manual server configuration.</p>
            <p>Accessibility standards and responsive mobile breakpoints are injected automatically during the synthesis phase, ensuring production-ready code output straight from natural language prompts.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">3. Workflow Automation &amp; Integration Protocols</h2>
            <p>This paradigm shift accelerates rapid prototyping and empowers design teams to iterate through functional UI variations in mere seconds.</p>
            <p>As multimodal models gain native understanding of UI hierarchy, design-to-code fidelity continues to approach production readiness.</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">4. Production Scaling &amp; Future Outlook</h2>
            <p>Integrating generative UI runtimes directly into existing IDE plugins bridges the gap between conceptual design and executable production code.</p>
          </div>

          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Visual Walkthrough &amp; Demonstration
            </h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe src="https://www.youtube-nocookie.com/embed/8mei6uVttho" title="Generative UI Demo" className="w-full h-full border-0" allowFullScreen />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}