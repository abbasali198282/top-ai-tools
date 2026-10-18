import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Editorial & Benchmark Desk | Top AI Tools',
  description: 'Submit technical inquiries, report software benchmark updates, or contact the editorial team at Top AI Tools.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Contact Us</span>
        </nav>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400 font-semibold">
            Support & Editorial Desk
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Get in Touch
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Have questions about benchmark methodologies, tool corrections, or editorial inquiries? We respond to all correspondence within 24 to 48 hours.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white">Editorial & Verification Inquiries</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              For benchmark updates, re-testing requests, or technical clarifications regarding our teardown reports:
            </p>
            <div className="text-sm font-mono text-cyan-400">
              editorial@topai-tools.org
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white">General & Business Support</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              For partnership inquiries, directory indexing feedback, or privacy-related requests:
            </p>
            <div className="text-sm font-mono text-cyan-400">
              contact@topai-tools.org
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#0b0f19]/60 border border-slate-800/80 text-xs text-slate-400 leading-relaxed">
          Top AI Tools publishes independent software audits and empirical benchmarks. To submit a new AI tool for verification and cataloging, visit our{' '}
          <Link href="/api/tools/submit" className="text-cyan-400 hover:underline">
            tool submission portal
          </Link>.
        </div>
      </div>
    </main>
  );
}
