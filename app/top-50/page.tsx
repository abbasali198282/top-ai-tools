import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import Top50Card from '@/components/Top50Card';
import { TOP_50 } from '@/lib/top50';
import { socialMeta } from '@/lib/seo';

const BASE_URL = 'https://www.topai-tools.org';

const TOP50_TITLE = 'Top 50 AI Tools 2026: Capability Leaderboard';
const TOP50_DESCRIPTION =
  'The 50 most capable AI tools of 2026, picked by the research desk for breadth of use cases, platform and API depth, and adoption. Linked to verified reviews and pricing.';

export const metadata: Metadata = {
  title: TOP50_TITLE,
  description: TOP50_DESCRIPTION,
  alternates: {
    canonical: `${BASE_URL}/top-50`,
  },
  ...socialMeta({ title: TOP50_TITLE, description: TOP50_DESCRIPTION, path: '/top-50' }),
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function Top50Page() {
  const { data } = await supabase
    .from('tools')
    .select('slug,name,tagline,description,pricing_type,category,website_url')
    .in('slug', TOP_50.map((t) => t.slug));

  const bySlug = new Map<string, any>();
  for (const row of data || []) {
    if (row.slug) bySlug.set(String(row.slug).toLowerCase(), row);
  }

  const ranked = TOP_50.map((entry, index) => ({ entry, tool: bySlug.get(entry.slug), rank: index + 1 })).filter(
    (r) => r.tool
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Top 50 AI Tools 2026',
    description: 'Capability leaderboard of AI tools selected by the Top AI Tools research desk.',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: ranked.length,
    itemListElement: ranked.map((r) => ({
      '@type': 'ListItem',
      position: r.rank,
      name: r.entry.name,
      url: `${BASE_URL}/tools/${r.entry.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800/80 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
            ★ Editorial 2026 Leaderboard ({ranked.length} Tools)
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Top 50 2026 Leaderboard
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            The fifty most capable tools in the directory, ranked by the Top AI Tools research desk. Rank reflects how
            much work a tool can absorb end to end &mdash; breadth of use cases, platform and API depth, and real-world
            adoption &mdash; not a measured benchmark. Every entry links to its verified review and published pricing.
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            ['Breadth of use cases', 'How many distinct jobs the product covers on its own: writing, coding, analysis, media, automation.'],
            ['Platform and API depth', 'Whether there is an API, integrations and an ecosystem to build on, not just a single web app.'],
            ['Adoption', 'Whether teams and developers actually ship with it, based on public usage and ecosystem activity.'],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5">
              <h2 className="text-sm font-bold text-amber-400">{title}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{body}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {ranked.map(({ entry, tool, rank }) => (
            <Top50Card
              key={entry.slug}
              rank={rank}
              name={tool.name || entry.name}
              slug={entry.slug}
              tagline={tool.tagline}
              description={entry.note}
              pricingType={tool.pricing_type || 'Freemium'}
              category={entry.category}
              tags={[entry.category]}
              websiteUrl={tool.website_url}
            />
          ))}
        </div>

        <p className="text-xs text-slate-500 max-w-3xl leading-relaxed">
          Ranking is revised by the research desk as products change; pricing labels are taken from each vendor&rsquo;s
          own pages and linked reviews. &ldquo;Most capable&rdquo; here means broadest practical coverage, not a
          performance benchmark. Disagree with the order? Every tool page accepts reader reviews.
        </p>
      </main>
    </div>
  );
}