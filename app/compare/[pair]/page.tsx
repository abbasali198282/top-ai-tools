import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import { getPairBySlug, getPairsForTool } from '@/lib/comparisons';import { getCategory } from '@/lib/categories';
import { getAlternativesEntry } from '@/lib/alternatives-content';
import { clampSeoTitle, socialMeta } from '@/lib/seo';

// Rendered on first request and cached, not prerendered at build: the pair
// list is curated in code, but the tool rows come from the live directory and
// a build-time miss must not freeze the page as a 404.
export const revalidate = 3600;

const BASE_URL = 'https://www.topai-tools.org';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
);

interface ToolRow {
  slug: string;
  name: string | null;
  tagline: string | null;
  category: string | null;
  pricing_type: string | null;
  pricing_model: string | null;
  starting_price: string | null;
  api_available: boolean | null;
  no_cc_required: boolean | null;
  best_for: string | null;
  features: string[] | null;
  website_url: string | null;
}

interface PageProps {
  params: Promise<{ pair: string }>;
}

async function getPairTools(a: string, b: string) {
  const { data } = await supabase
    .from('tools')
    .select(
      'slug,name,tagline,category,pricing_type,pricing_model,starting_price,api_available,no_cc_required,best_for,features,website_url'
    )
    .in('slug', [a, b]);

  const rows = (data || []) as ToolRow[];
  const first = rows.find((row) => row.slug === a) || null;
  const second = rows.find((row) => row.slug === b) || null;
  return { first, second };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pair } = await params;
  const entry = getPairBySlug(pair);
  if (!entry) return {};

  const { first, second } = await getPairTools(entry.a, entry.b);
  if (!first || !second) return {};

  const nameA = first.name || first.slug;
  const nameB = second.name || second.slug;
  const title = clampSeoTitle(`${nameA} vs ${nameB} (2026): Pricing & Features`);
  const description = `Compare ${nameA} and ${nameB} side by side: recorded pricing, API access, card requirements and listed features from their directory listings.`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${BASE_URL}/compare/${pair}` },
    ...socialMeta({ title, description, path: `/compare/${pair}` }),
  };
}

function apiLabel(value: boolean | null): string {
  if (value === true) return 'Available';
  if (value === false) return 'Web only';
  return 'Not stated';
}

function cardLabel(value: boolean | null): string {
  if (value === true) return 'No card required';
  if (value === false) return 'Card required';
  return 'Not stated';
}

function hostOf(url: string | null): string {
  if (!url) return '';
  try {
    return new URL(url.startsWith('http') ? url : `https://${url}`).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export default async function ComparisonPage({ params }: PageProps) {
  const { pair } = await params;
  const entry = getPairBySlug(pair);
  if (!entry) notFound();

  const { first, second } = await getPairTools(entry.a, entry.b);
  if (!first || !second) notFound();

  const nameA = first.name || first.slug;
  const nameB = second.name || second.slug;
  const category = getCategory(entry.categorySlug);

  const rows: { label: string; a: string; b: string }[] = [
    {
      label: 'Pricing model',
      a: first.pricing_type || first.pricing_model || 'Not stated',
      b: second.pricing_type || second.pricing_model || 'Not stated',
    },
    {
      label: 'Starting price (recorded)',
      a: first.starting_price || 'Not published',
      b: second.starting_price || 'Not published',
    },
    { label: 'API access', a: apiLabel(first.api_available), b: apiLabel(second.api_available) },
    { label: 'Card required', a: cardLabel(first.no_cc_required), b: cardLabel(second.no_cc_required) },
    { label: 'Best for', a: first.best_for || 'Not stated', b: second.best_for || 'Not stated' },
    {
      label: 'Listed features',
      a: first.features && first.features.length > 0 ? first.features.slice(0, 6).join(' · ') : 'Not stated',
      b: second.features && second.features.length > 0 ? second.features.slice(0, 6).join(' · ') : 'Not stated',
    },
  ];

  const relatedPairs = [...getPairsForTool(first.slug), ...getPairsForTool(second.slug)]
    .filter((item) => `${item.a}-vs-${item.b}` !== pair)
    .filter((item, index, list) => list.findIndex((x) => x.a === item.a && x.b === item.b) === index)
    .slice(0, 4);

  const alternates = [getAlternativesEntry(first.slug), getAlternativesEntry(second.slug)].filter(
    (item): item is NonNullable<ReturnType<typeof getAlternativesEntry>> => Boolean(item)
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Compare', item: `${BASE_URL}/compare` },
      { '@type': 'ListItem', position: 3, name: `${nameA} vs ${nameB}`, item: `${BASE_URL}/compare/${pair}` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <Link href="/compare" className="hover:text-cyan-400 transition">Compare</Link>
          <span>/</span>
          <span className="text-slate-200">{nameA} vs {nameB}</span>
        </nav>

        <header className="space-y-3 border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300 font-semibold">
            Head-to-head comparison
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {nameA} vs {nameB}
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">
            A side-by-side view of two listings in this directory. Every value below is recorded from
            each tool&apos;s listing; prices change, so confirm the current figure on the vendor&apos;s own
            pricing page before you buy.
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[first, second].map((tool) => {
            const name = tool.name || tool.slug;
            const host = hostOf(tool.website_url);
            return (
              <div key={tool.slug} className="p-5 rounded-2xl bg-[#0b101b] border border-slate-800 space-y-3">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white">{name}</h2>
                  <p className="text-xs text-slate-400 leading-relaxed">{tool.tagline || 'No tagline recorded.'}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                  <span className="px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    {tool.pricing_type || tool.pricing_model || 'Pricing not stated'}
                  </span>
                  {tool.starting_price && (
                    <span className="px-2 py-1 rounded-md bg-slate-900 border border-slate-700 text-slate-200">
                      From {tool.starting_price}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 text-xs pt-1">
                  <Link href={`/tools/${tool.slug}`} className="text-cyan-400 hover:text-cyan-300 font-semibold">
                    Full {name} listing →
                  </Link>
                  {tool.website_url && (
                    <a
                      href={tool.website_url.startsWith('http') ? tool.website_url : `https://${tool.website_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white"
                    >
                      {host || 'Vendor site'} ↗
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        <section className="rounded-2xl border border-slate-800 overflow-hidden shadow-lg">
          <table className="w-full text-left text-xs sm:text-sm bg-[#0b101b]">
            <thead>
              <tr className="bg-slate-900/80 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 font-bold">Field</th>
                <th className="py-3 px-4 font-bold">{nameA}</th>
                <th className="py-3 px-4 font-bold">{nameB}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="py-3 px-4 text-slate-500 font-semibold whitespace-nowrap align-top">{row.label}</td>
                  <td className="py-3 px-4 align-top">{row.a}</td>
                  <td className="py-3 px-4 align-top">{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="p-5 rounded-2xl bg-[#0b101b] border border-slate-800 space-y-3 text-xs text-slate-400 leading-relaxed">
          <h2 className="text-base font-bold text-white">How to read this comparison</h2>
          <p>
            The table shows what each listing records, not a scored verdict. &ldquo;Not published&rdquo; means the
            vendor does not list a public starting price; &ldquo;Not stated&rdquo; means this directory has no
            recorded value for that field. Use the full listings for features, limits and sources.
          </p>
        </section>

        <section className="flex flex-wrap gap-2 text-xs">
          <Link href={`/tools/${first.slug}`} className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200">
            {nameA} listing
          </Link>
          <Link href={`/tools/${second.slug}`} className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200">
            {nameB} listing
          </Link>
          {category && (
            <Link href={`/category/${category.slug}`} className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200">
              All {category.label} tools
            </Link>
          )}
          <Link href="/compare" className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200">
            Build your own comparison
          </Link>
          {alternates.map((item) => (
            <Link
              key={item.slug}
              href={`/alternatives/${item.slug}`}
              className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200"
            >
              Alternatives to {item.name}
            </Link>
          ))}
        </section>

        {relatedPairs.length > 0 && (
          <section className="space-y-3 border-t border-slate-800 pt-6">
            <h2 className="text-base font-bold text-white">More comparisons</h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {relatedPairs.map((item) => {
                const slug = `${item.a}-vs-${item.b}`;
                return (
                  <Link
                    key={slug}
                    href={`/compare/${slug}`}
                    className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300"
                  >
                    {item.a.replace(/-/g, ' ')} vs {item.b.replace(/-/g, ' ')}
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
