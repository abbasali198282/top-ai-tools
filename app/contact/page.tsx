import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact the Editorial Desk',
  description: 'Report a pricing change, request a listing correction, or reach the editorial team behind the Top AI Tools directory.',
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
            Have a pricing change to report, a listing correction, or an editorial inquiry? We respond to all correspondence within 24 to 48 hours.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white">Listing Corrections & Verification</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              For pricing updates, listing corrections, or clarifying details on a published review:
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

        <section className="p-6 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white">Reporting a Pricing or Listing Error</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Listings are recorded from vendor pages, and vendors change prices without notice. If a figure on this site is out of date, include the tool name, the page URL on this site, the vendor page that shows the current price, and the date you checked it. That is enough for the editorial desk to verify and update the listing.
          </p>
          <ul className="text-xs text-slate-400 space-y-1.5 list-disc pl-5">
            <li>Corrections are checked against the vendor&apos;s own pricing or documentation page.</li>
            <li>New tools are added through the <Link href="/submit" className="text-cyan-400 hover:underline">submission page</Link>, not by email.</li>
            <li>Reader reviews are published automatically and removed only for spam, personal data or abuse.</li>
          </ul>
        </section>

        <div className="p-6 rounded-2xl bg-[#0b0f19]/60 border border-slate-800/80 text-xs text-slate-400 leading-relaxed">
          Top AI Tools is an independent directory of recorded pricing, features and vendor links. To submit a new AI tool for listing, visit our{' '}
          <Link href="/submit" className="text-cyan-400 hover:underline">
            tool submission page
          </Link>.
        </div>
      </div>
    </main>
  );
}
