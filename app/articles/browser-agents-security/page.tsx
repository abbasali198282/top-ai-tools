import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Autonomous Browser Agents: Security Implications & DOM Manipulation',
  description: 'Evaluating client-side execution sandboxes and prompt injection defense vectors.',
};

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Link href="/articles" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">← Back to Articles</Link>
        <div className="space-y-4">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white uppercase">Security</span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">Autonomous Browser Agents: Security Implications &amp; DOM Manipulation</h1>
          <p className="text-sm text-slate-300">Evaluating client-side execution sandboxes, authentication cookie isolation, and prompt injection defense vectors.</p>
        </div>
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900">
          <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80" alt="Browser Security" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs">auto labels</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs">instant reply</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs">split inbox</span>
        </div>
        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 text-slate-300 text-sm leading-relaxed">
          <h2 className="text-xl font-black text-white">1. Core Architectural Analysis</h2>
          <p>Autonomous browser agents capable of clicking elements, filling forms, and navigating complex web applications introduce powerful automation workflows alongside unique security considerations.</p>
          <h2 className="text-xl font-black text-white">2. Empirical Benchmarks &amp; Performance</h2>
          <p>This analysis inspects how client-side execution contexts isolate session cookies, handle Cross-Site Scripting (XSS) threats, and defend against malicious prompt injection payloads embedded within target web pages.</p>
          <h2 className="text-xl font-black text-white">3. Workflow Automation Integration</h2>
          <p>Secure sandboxing guarantees that even if an agent encounters compromised web content, the host operating system and underlying network credentials remain fully protected against unauthorized exfiltration.</p>
          <div className="pt-6 border-t border-slate-800 space-y-3">
            <h3 className="text-sm font-extrabold text-white">▶ Visual Walkthrough &amp; Demonstration</h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
              <iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="Security Demo" className="w-full h-full border-0" allowFullScreen />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}