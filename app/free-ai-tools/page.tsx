import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import DirectoryToolCard from '@/components/DirectoryToolCard';

const BASE_URL = 'https://www.topai-tools.org';

export const metadata: Metadata = {
  title: {
    absolute: 'Free AI Tools 2026: Every AI Tool With a Free Tier | Top AI Tools',
  },
  description:
    'Browse every AI tool in the directory that is completely free, open source or offers a real free tier. Pricing labels are verified against vendor pages.',
  alternates: { canonical: `${BASE_URL}/free-ai-tools` },
  openGraph: {
    title: 'Free AI Tools 2026: Every AI Tool With a Free Tier',
    description:
      'Every free, open-source and freemium AI tool in the verified directory, sorted by rating with no invented scores.',
    url: `${BASE_URL}/free-ai-tools`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free AI Tools 2026: Every AI Tool With a Free Tier',
    description:
      'Every free, open-source and freemium AI tool in the verified directory, sorted by rating.',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const FREE_TYPES = ['Free', 'Open Source'];
const FREE_TIER_TYPES = ['Freemium'];
const PAGE_SIZE = 48;

interface FreeAiToolsPageProps {
  searchParams?: Promise<{ page?: string; pricing?: string }>;
}

interface FreeTool {
  id?: string;
  slug: string;
  name: string;
  tagline?: string | null;
  description?: string | null;
  category?: string | null;
  pricing_type?: string | null;
  website_url?: string | null;
  rating?: number | null;
}

async function getFreeTools(): Promise<FreeTool[]> {
  const { data } = await supabase
    .from('tools')
    .select('id,slug,name,tagline,description,category,pricing_type,website_url,rating')
    .in('pricing_type', [...FREE_TYPES, ...FREE_TIER_TYPES])
    .order('rating', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true })
    .limit(1000);

  const seen = new Set<string>();
  const clean: FreeTool[] = [];
  for (const row of (data || []) as FreeTool[]) {
    const slug = (row.slug || '').toLowerCase().trim();
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    clean.push(row);
  }
  return clean;
}

export default async function FreeAiToolsPage(props: FreeAiToolsPageProps) {
  const resolvedParams = await Promise.resolve(props.searchParams);
  const tools = await getFreeTools();
  const completelyFree = tools.filter((t) => FREE_TYPES.includes((t.pricing_type || '').trim()));
  const freemium = tools.filter((t) => FREE_TIER_TYPES.includes((t.pricing_type || '').trim()));

  // One list, paged so the document stays a reasonable size. The pricing chip
  // narrows it before the page is cut, and every pager link keeps the filter.
  const pricingFilter = resolvedParams?.pricing === 'free' || resolvedParams?.pricing === 'freemium'
    ? resolvedParams.pricing
    : 'all';
  const filtered = pricingFilter === 'free' ? completelyFree : pricingFilter === 'freemium' ? freemium : tools;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, parseInt(resolvedParams?.page || '1', 10) || 1), totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageTools = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const pageHref = (page: number) =>
    `/free-ai-tools?${pricingFilter !== 'all' ? `pricing=${pricingFilter}&` : ''}page=${page}`;

  const visiblePages: number[] = [];
  const firstPage = Math.max(1, currentPage - 2);
  const lastPage = Math.min(totalPages, firstPage + 4);
  for (let i = firstPage; i <= lastPage; i += 1) visiblePages.push(i);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Free AI Tools 2026',
    url: `${BASE_URL}/free-ai-tools`,
    isPartOf: { '@type': 'WebSite', name: 'Top AI Tools', url: BASE_URL },
    description:
      'Every AI tool in the verified directory that is completely free, open source or offers a free tier.',
  };

  const renderGrid = (list: FreeTool[], offset: number) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {list.map((tool, index) => (
        <DirectoryToolCard
          key={tool.id || tool.slug || index}
          index={offset + index}
          name={tool.name}
          slug={tool.slug}
          tagline={tool.tagline || undefined}
          description={tool.description || undefined}
          pricingType={tool.pricing_type || 'Freemium'}
          category={tool.category || 'AI Tool'}
          tags={[tool.category].filter(Boolean) as string[]}
          websiteUrl={tool.website_url || undefined}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <header className="space-y-4 border-b border-slate-800/80 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-300">
            🆓 Free AI Tools 2026 · {tools.length} verified tools
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Free AI Tools 2026: <span className="text-emerald-400">every tool with a free tier</span>
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-400">
            {completelyFree.length > 0
              ? `${completelyFree.length} tools are completely free or open source, and ${freemium.length} more offer a real free tier. `
              : ''}
            Pricing labels were recorded from each vendor&rsquo;s own pages between October and November 2026, so verify the
            current terms on the vendor site before committing to a plan.
          </p>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-400">
            <span className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1">
              {completelyFree.length} free &amp; open source
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1">
              {freemium.length} freemium
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1">
              Sorted by rating · no invented scores
            </span>
          </div>
        </header>

        {tools.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-6 text-sm text-slate-400">
            No free tools could be loaded just now. Please try again in a moment.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all', label: `All free tools (${tools.length})`, href: '/free-ai-tools' },
                { key: 'free', label: `Free & open source (${completelyFree.length})`, href: '/free-ai-tools?pricing=free' },
                { key: 'freemium', label: `Freemium (${freemium.length})`, href: '/free-ai-tools?pricing=freemium' },
              ].map((chip) => (
                <Link
                  key={chip.key}
                  href={chip.href}
                  className={
                    pricingFilter === chip.key
                      ? 'rounded-full border border-emerald-500/50 bg-emerald-500/15 px-3.5 py-1.5 text-[11px] font-black text-emerald-300'
                      : 'rounded-full border border-slate-700 bg-slate-800/40 px-3.5 py-1.5 text-[11px] font-bold text-slate-400 hover:text-slate-200'
                  }
                >
                  {chip.label}
                </Link>
              ))}
            </div>

            <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl shadow-black/40 sm:p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black tracking-tight text-slate-900">
                  {pricingFilter === 'free'
                    ? 'Completely free & open source'
                    : pricingFilter === 'freemium'
                      ? 'Free tier (freemium)'
                      : 'All free and freemium tools'}
                </h2>
                <span className="text-xs font-bold text-slate-500">
                  Page {currentPage} of {totalPages}
                </span>
              </div>
              {renderGrid(pageTools, startIndex)}
            </section>

            {totalPages > 1 ? (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {currentPage > 1 ? (
                  <Link href={pageHref(currentPage - 1)} className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition">
                    ← Prev
                  </Link>
                ) : null}
                {visiblePages.map((pageNumber) => (
                  <Link
                    key={pageNumber}
                    href={pageHref(pageNumber)}
                    className={
                      pageNumber === currentPage
                        ? 'w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950'
                        : 'w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800'
                    }
                  >
                    {pageNumber}
                  </Link>
                ))}
                {currentPage < totalPages ? (
                  <Link href={pageHref(currentPage + 1)} className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition">
                    Next →
                  </Link>
                ) : null}
              </div>
            ) : null}
          </>
        )}

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">What counts as free</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              A tool appears here only when its recorded pricing model is Free, Open Source or
              Freemium. Paid tools with a trial are not included.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">Check the current terms</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              Pricing was recorded in October 2026 from vendor pages. Free tiers change, so confirm
              limits on the vendor&rsquo;s site before choosing a tool.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">Want the full picture?</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              Compare pricing models side by side on the{' '}
              <Link href="/compare" className="font-semibold text-cyan-400 hover:underline">
                comparison page
              </Link>{' '}
              or browse the{' '}
              <Link href="/tools" className="font-semibold text-cyan-400 hover:underline">
                full directory
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
