import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import ComparisonBuilder, { type CompareTool } from '@/components/ComparisonBuilder';
import { COMPARISON_PAIRS } from '@/lib/comparisons';
import { CATEGORIES } from '@/lib/categories';

const BASE_URL = 'https://www.topai-tools.org';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Tool Comparison 2026: Compare 2–4 Tools',
  },
  description:
    'Choose a category, select two, three or four AI tools and compare published pricing, API access, best-fit use cases, ratings and features side by side.',
  alternates: { canonical: `${BASE_URL}/compare` },
  openGraph: {
    title: 'AI Tool Comparison 2026: Compare 2–4 Tools Side by Side',
    description:
      'Build a side-by-side comparison of two, three or four AI tools from the verified directory. Pricing, API access, fit and features in one table.',
    url: `${BASE_URL}/compare`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tool Comparison 2026: Compare 2–4 Tools Side by Side',
    description:
      'Pick a category, choose 2–4 tools and compare pricing, API access, fit and features side by side.',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function getTools(): Promise<CompareTool[]> {
  const { data } = await supabase
    .from('tools')
    .select(
      'slug,name,tagline,category,pricing_type,starting_price,api_available,no_cc_required,best_for,features,rating,review_count,website_url'
    )
    .order('name', { ascending: true })
    .limit(300);

  const seen = new Set<string>();
  const clean: CompareTool[] = [];
  for (const row of (data || []) as CompareTool[]) {
    const slug = (row.slug || '').toLowerCase().trim();
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    clean.push({
      slug,
      name: row.name || slug,
      tagline: row.tagline || null,
      category: row.category || null,
      pricing_type: row.pricing_type || null,
      starting_price: row.starting_price || null,
      api_available: row.api_available ?? null,
      no_cc_required: row.no_cc_required ?? null,
      best_for: row.best_for || null,
      features: Array.isArray(row.features) ? row.features.slice(0, 6) : null,
      rating: row.rating ?? null,
      review_count: row.review_count ?? null,
      website_url: row.website_url || null,
    });
  }
  return clean;
}

export default async function ComparePage() {
  const tools = await getTools();

  const nameBySlug = new Map(tools.map((tool) => [tool.slug, tool.name]));
  const pairGroups = CATEGORIES.map((category) => ({
    category,
    pairs: COMPARISON_PAIRS.filter((pair) => pair.categorySlug === category.slug).map((pair) => ({
      ...pair,
      href: `/compare/${pair.a}-vs-${pair.b}`,
      labelA: nameBySlug.get(pair.a) || pair.a.replace(/-/g, ' '),
      labelB: nameBySlug.get(pair.b) || pair.b.replace(/-/g, ' '),
    })),
  })).filter((group) => group.pairs.length > 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'AI Tool Comparison Builder',
    url: `${BASE_URL}/compare`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Build a side-by-side comparison of two, three or four AI tools using published pricing, API access, fit and feature data.',
    isPartOf: { '@type': 'WebSite', name: 'Top AI Tools', url: BASE_URL },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <header className="space-y-4 border-b border-slate-800/80 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-bold tracking-wide text-fuchsia-300">
            ⚖ Side-by-side comparison · {tools.length} verified tools
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Compare AI tools, <span className="text-cyan-400">2 to 4 at a time</span>
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-400">
            Choose a category, decide how many tools you need, then pick them from the grid. The
            comparison table shows published pricing, API access, card requirements, fit and features
            in one place. Nothing is ranked, and no score is invented.
          </p>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-400">
            <span className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1">
              Step 1 · category
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1">
              Step 2 · 2, 3 or 4 tools
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1">
              Step 3 · pick and compare
            </span>
          </div>
        </header>

        {tools.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-6 text-sm text-slate-400">
            The directory could not be loaded just now. Please try again in a moment.
          </p>
        ) : (
          <ComparisonBuilder tools={tools} />
        )}

        {pairGroups.length > 0 && (
          <section className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">Popular head-to-head comparisons</h2>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-400">
                {COMPARISON_PAIRS.length} written comparisons, each showing recorded pricing, API
                access, card requirements and listed features side by side. Every page states plainly
                when a vendor does not publish a value.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {pairGroups.map((group) => (
                <div key={group.category.slug} className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5 space-y-3">
                  <h3 className="text-xs font-black uppercase tracking-wider text-cyan-400">
                    {group.category.label}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {group.pairs.map((pair) => (
                      <Link
                        key={pair.href}
                        href={pair.href}
                        className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-slate-200 hover:border-cyan-500/40 hover:text-white transition"
                      >
                        {pair.labelA} vs {pair.labelB}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">Where the numbers come from</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              Pricing, API access and card requirements are the fields recorded on each tool review
              from the vendor&rsquo;s own pages in October 2026. A blank field shows &ldquo;Not
              stated&rdquo; instead of a guess.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">What the table does not claim</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              Order is alphabetical, not a ranking. We do not publish invented benchmarks, speed
              scores or accuracy percentages, so none appear in a comparison.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">Sharing a comparison</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              The URL updates as you pick tools. Copy it and the same comparison opens for a
              colleague with the same selection already loaded.
            </p>
          </div>
        </section>

        <section className="text-sm text-slate-400">
          <p>
            Want more context first? Read the{' '}
            <Link href="/tools" className="font-semibold text-cyan-400 hover:underline">
              full AI directory
            </Link>
            , the{' '}
            <Link href="/alternatives" className="font-semibold text-cyan-400 hover:underline">
              sourced alternatives pages
            </Link>{' '}
            or the{' '}
            <Link href="/guides" className="font-semibold text-cyan-400 hover:underline">
              pricing guides
            </Link>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
