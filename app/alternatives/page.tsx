import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import NavbarHeader from '@/components/NavbarHeader';
import { getAllAlternatives } from '@/lib/alternatives-content';

const BASE_URL = 'https://www.topai-tools.org';

export const metadata: Metadata = {
  title: { absolute: 'AI Tool Alternatives 2026: Real Prices From Vendor Pages | Top AI Tools' },
  description:
    'Sourced comparisons of AI search, answer and retrieval APIs. Every price is read from the vendor’s own pricing page on 29 October 2026 and shown with a dated screenshot.',
  alternates: { canonical: `${BASE_URL}/alternatives` },
  openGraph: {
    title: 'AI Tool Alternatives 2026: Real Prices From Vendor Pages',
    description:
      'Sourced comparisons of AI search, answer and retrieval APIs, with dated screenshots of each vendor’s pricing page.',
    url: `${BASE_URL}/alternatives`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tool Alternatives 2026: Real Prices From Vendor Pages',
    description:
      'Sourced comparisons of AI search, answer and retrieval APIs, with dated screenshots of each vendor’s pricing page.',
  },
};

export default function AlternativesHubPage() {
  const entries = getAllAlternatives();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'AI Tool Alternatives 2026',
        url: `${BASE_URL}/alternatives`,
        description:
          'Sourced alternatives comparisons built from dated screenshots of each vendor’s published pricing page.',
        isPartOf: { '@type': 'WebSite', name: 'Top AI Tools', url: BASE_URL },
      },
      {
        '@type': 'ItemList',
        itemListElement: entries.map((entry, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: entry.metaTitle,
          url: `${BASE_URL}/alternatives/${entry.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-14">
        <header className="border-b border-slate-800/80 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-wide">
            Sourced Comparisons • Vendor Pricing Pages, Read Directly
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            AI Tool Alternatives 2026: Real Prices, Read From Vendor Pages
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Each comparison below starts from the vendor&rsquo;s own pricing page, opened on
            29&nbsp;October&nbsp;2026 with no account signed in. Prices are copied in the vendor&rsquo;s
            units, converted per 1,000 units with the arithmetic shown, and captured in a dated
            screenshot you can check yourself.
          </p>
        </header>

        <section aria-labelledby="comparisons" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="comparisons" className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Published comparisons
            </h2>
            <span className="text-xs text-slate-500 font-mono">
              {entries.length} pages • checked 29 October 2026
            </span>
          </div>

          <ul
            className="grid gap-6"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}
          >
            {entries.map((entry) => (
              <li key={entry.slug}>
                <Link
                  href={`/alternatives/${entry.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0b0f16] transition hover:border-cyan-500/40"
                >
                  <div className="relative border-b border-slate-800 bg-white">
                    <Image
                      src={entry.hero.src}
                      alt={entry.hero.alt}
                      width={entry.hero.width}
                      height={entry.hero.height}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                      {entry.h1}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{entry.metaDescription}</p>
                    <span className="mt-auto pt-2 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
                      Read the comparison →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-black text-white tracking-tight">How these pages are built</h2>
          <ul className="space-y-3 text-sm text-slate-400 leading-relaxed">
            <li>
              <strong className="text-slate-200">Screenshots are real and dated.</strong> Every image is
              a capture of the vendor&rsquo;s live pricing page from 29&nbsp;October&nbsp;2026. The
              caption states what is visible in the frame and links to the page it came from.
            </li>
            <li>
              <strong className="text-slate-200">Arithmetic is shown, not assumed.</strong> Where a
              vendor bills in credits or hours, the per-1,000 conversion is written out. Nothing
              assumes one credit equals one search.
            </li>
            <li>
              <strong className="text-slate-200">No benchmarks are invented.</strong> No latency,
              accuracy or uptime figure on these pages comes from our own testing, and we say so. If a
              vendor does not publish a number, the page states that instead of filling the gap.
            </li>
            <li>
              <strong className="text-slate-200">Nothing is paid placement.</strong> No vendor reviewed
              an article before publication. Videos are embedded from YouTube and only load after you
              press play.
            </li>
          </ul>
        </section>

        <section className="text-sm text-slate-400">
          <p>
            Looking for the wider directory?{' '}
            <Link href="/tools" className="text-cyan-400 font-semibold hover:underline">
              Browse all AI tools
            </Link>{' '}
            or read the{' '}
            <Link href="/guides" className="text-cyan-400 font-semibold hover:underline">
              guides and pricing breakdowns
            </Link>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
