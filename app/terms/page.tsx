import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Top AI Tools',
  description: 'Terms and conditions governing the usage, benchmarking data, and directory access on Top AI Tools.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Terms of Service</span>
        </nav>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Last updated: October 2026. Please read these terms carefully before accessing or utilizing our benchmarking services.
          </p>
        </header>

        <section className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-xl sm:text-2xl font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing and utilizing Top AI Tools (https://www.topai-tools.org), you acknowledge and agree to comply with these Terms of Service, applicable laws, and regulations.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold text-white mt-6">2. Benchmark Data & Informational Disclaimer</h2>
          <p>
            All evaluations, performance telemetry, latency benchmarks, and architectural analyses provided across our articles and tool directories are compiled for objective informational purposes. While we maintain rigorous verification standards, software releases update rapidly, and we make no warranty that performance metrics will remain uniform across all enterprise hosting environments.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold text-white mt-6">3. Advertising & Third-Party Partnerships</h2>
          <p>
            Top AI Tools displays contextual advertising via Google AdSense and may receive commissions through select third-party affiliate partnerships. These partnerships do not influence our empirical scoring methodology, automated ranking calculations, or benchmark conclusions.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold text-white mt-6">4. Intellectual Property</h2>
          <p>
            All original teardown reports, editorial analyses, database structures, and platform code are protected under applicable copyright laws. Reproduction without written consent is prohibited.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold text-white mt-6">5. Contact Inquiries</h2>
          <p>
            Questions regarding these Terms of Service may be directed to{' '}
            <Link href="/contact" className="text-cyan-400 font-semibold hover:underline">
              our contact desk
            </Link>.
          </p>
        </section>
      </div>
    </main>
  );
}
