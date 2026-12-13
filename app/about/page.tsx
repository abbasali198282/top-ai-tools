import Link from 'next/link';
import type { Metadata } from 'next';
import { socialMeta } from '@/lib/seo';

const ABOUT_TITLE = 'How Listings Are Written and Checked';
const ABOUT_DESCRIPTION =
  'How the Top AI Tools directory is built: where pricing and feature details come from, how ratings work, what the Top 50 leaderboard measures, and how to request a correction.';

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: 'https://www.topai-tools.org/about',
  },
  ...socialMeta({ title: ABOUT_TITLE, description: ABOUT_DESCRIPTION, path: '/about' }),
};

export default function EditorialMethodologyPage() {
  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-200">How the directory is built</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 font-semibold">
            🛡 Listing policy &amp; sources
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            How Top AI Tools Is Built
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            What the directory contains, where the details on each page come from, and what the scores do
            and do not mean.
          </p>
        </header>

        {/* Section 1: What the site is */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">1. What this site is</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Top AI Tools is an independent directory of AI products, models and APIs. Each listing has its
            own page that records what the tool does, its pricing model, its category and a link to the
            vendor&rsquo;s official site. No vendor can pay for a listing, a placement or a change to a
            page.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            The site is run by a small editorial desk. It does not run an in-house benchmark lab, and it
            does not publish performance scores of its own. Where a page mentions a speed, a price or a
            limit, that detail comes from the vendor&rsquo;s published material and is dated.
          </p>
        </section>

        {/* Section 2: How pages are written */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">2. How a tool page is written</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-indigo-400 font-bold text-sm">🔗 Official sources first</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pricing, plans, model names and platform support are read from the vendor&rsquo;s own
                website or documentation. Each tool page links to that site so you can check it yourself.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold text-sm">🧾 Dated, not permanent</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Details are a snapshot. Pricing and free-tier limits change often, and pages say when they
                were last checked. When the vendor changes a plan, the vendor page wins.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-emerald-400 font-bold text-sm">💳 Pricing labels mean one thing</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                &ldquo;Free&rdquo; means no paid plan is required. &ldquo;Freemium&rdquo; means a free tier
                exists with paid plans above it. A free trial or a pack of starter credits is labelled as
                such, not as free access.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0b0f19] border border-slate-800 space-y-2">
              <div className="text-amber-400 font-bold text-sm">🚫 Nothing invented</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                The directory does not publish made-up benchmark numbers, fabricated quotes or invented
                user counts. If a claim cannot be traced to the vendor, it is left out.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Ratings and the leaderboard */}
        <section className="space-y-4 border-t border-slate-800/80 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white">3. Ratings and the Top 50 leaderboard</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            A tool&rsquo;s rating comes only from reviews readers submit on its page; a new listing starts
            with no rating. The{' '}
            <Link href="/top-50" className="text-cyan-400 hover:underline">Top 50 leaderboard</Link>{' '}
            is an editorial selection, not a measured ranking. It orders tools by breadth of use cases,
            platform and API depth, and adoption, and the page states that criteria.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            Visitor comments on the{' '}
            <Link href="/reviews" className="text-cyan-400 hover:underline">reviews page</Link>{' '}
            are about the website, not about the AI tools, and are published as submitted.
          </p>
        </section>

        {/* Section 4: Updates and corrections */}
        <section className="space-y-4 border-t border-slate-800/80 pt-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white">4. Updates and corrections</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Tool pages are revised when a vendor changes its plans or models, and when a reader reports
            something out of date. Reported corrections are checked against the vendor page before a page
            is changed. There is no fee for a correction and no way to pay for a better placement.
          </p>
          <p className="text-xs text-slate-400">
            To report an error, a dead link or a pricing change, email{' '}
            <a href="mailto:contact@topai-tools.org" className="text-cyan-400 hover:underline">
              contact@topai-tools.org
            </a>
            .
          </p>
        </section>

        {/* Footer Back Link */}
        <div className="pt-8 border-t border-slate-800 flex flex-wrap gap-3">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-800 transition"
          >
            Browse the directory
          </Link>
          <Link
            href="/submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-black transition"
          >
            Submit a tool
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-800 transition"
          >
            ← Back to all AI tools
          </Link>
        </div>
      </div>
    </main>
  );
}