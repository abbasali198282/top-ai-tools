import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NavbarHeader from '@/components/NavbarHeader';
import DirectoryToolCard from '@/components/DirectoryToolCard';
import { CATEGORIES, getCategory } from '@/lib/categories';
import { COMPARISON_PAIRS } from '@/lib/comparisons';
import { socialMeta, clampSeoTitle } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const BASE_URL = 'https://www.topai-tools.org';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

interface ToolRow {
  id?: string | null;
  slug?: string | null;
  name?: string | null;
  tagline?: string | null;
  description?: string | null;
  pricing_type?: string | null;
  pricing_model?: string | null;
  category?: string | null;
  tags?: string[] | null;
  website_url?: string | null;
}

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategory(slug);

  if (!category) {
    return { title: 'AI Tool Category Not Found' };
  }

  return {
    title: { absolute: clampSeoTitle(category.title) },
    description: category.description,
    alternates: {
      canonical: `${BASE_URL}/category/${category.slug}`,
    },
    ...socialMeta({
      title: category.title,
      description: category.description,
      path: `/category/${category.slug}`,
    }),
  };
}

export default async function CategoryPage(props: CategoryPageProps) {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) notFound();

  const { data: rawTools } = await supabase
    .from('tools')
    .select('*')
    .in('category', category.members)
    .order('rating', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true })
    .limit(1000);

  // Same dedupe as the homepage and /tools so a duplicate-slug row can never
  // appear twice on the category page.
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenNames = new Set<string>();
  const tools: ToolRow[] = [];

  for (const tool of (rawTools || [])) {
    const id = tool.id;
    const cleanSlug = (tool.slug || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
    const cleanName = (tool.name || '').toLowerCase().trim();

    if (!cleanSlug || !cleanName) continue;
    if ((id && seenIds.has(id)) || seenSlugs.has(cleanSlug) || seenNames.has(cleanName)) continue;

    if (id) seenIds.add(id);
    seenSlugs.add(cleanSlug);
    seenNames.add(cleanName);
    tools.push(tool);
  }

  const pageUrl = `${BASE_URL}/category/${category.slug}`;

  const nameBySlug = new Map(tools.map((tool) => [tool.slug, tool.name]));
  const categoryPairs = COMPARISON_PAIRS.filter(
    (pair) => pair.categorySlug === category.slug && nameBySlug.has(pair.a) && nameBySlug.has(pair.b)
  ).map((pair) => ({
    href: `/compare/${pair.a}-vs-${pair.b}`,
    labelA: nameBySlug.get(pair.a) || pair.a.replace(/-/g, ' '),
    labelB: nameBySlug.get(pair.b) || pair.b.replace(/-/g, ' '),
  }));

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'AI Tools Directory', item: `${BASE_URL}/tools` },
      { '@type': 'ListItem', position: 3, name: category.heading, item: pageUrl },
    ],
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: category.title,
    url: pageUrl,
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.name,
      url: `${BASE_URL}/tools/${tool.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-cyan-400 transition">AI Tools Directory</Link>
          <span>/</span>
          <span className="text-slate-200 font-semibold">{category.heading}</span>
        </nav>

        <header className="border-b border-slate-800/80 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold">
            {tools.length.toLocaleString()} tools in this category
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {category.heading}
          </h1>
          <div className="max-w-3xl space-y-3">
            {category.intro.map((paragraph, index) => (
              <p key={index} className="text-sm sm:text-base leading-relaxed text-slate-400">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-400">
            <Link href="/tools" className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1 hover:border-cyan-500/40 hover:text-cyan-300 transition">
              Browse the full directory
            </Link>
            <Link href="/free-ai-tools" className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1 hover:border-emerald-500/40 hover:text-emerald-300 transition">
              Free and freemium tools
            </Link>
            <Link href="/top-50" className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1 hover:border-amber-500/40 hover:text-amber-300 transition">
              Top 50 leaderboard
            </Link>
          </div>
        </header>

        {tools.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-6 text-sm text-slate-400">
            No tools are listed in this category right now. Browse the{' '}
            <Link href="/tools" className="text-cyan-400 hover:underline">full directory</Link> instead.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {tools.map((tool: ToolRow, index: number) => (
              <DirectoryToolCard
                key={tool.id || tool.slug || index}
                index={index}
                name={tool.name || ''}
                slug={tool.slug || ''}
                tagline={tool.tagline || undefined}
                description={tool.description || undefined}
                pricingType={tool.pricing_type || tool.pricing_model || 'Freemium'}
                category={tool.category || 'AI Tool'}
                tags={tool.tags && tool.tags.length > 0 ? tool.tags : [tool.category || ''].filter(Boolean)}
                websiteUrl={tool.website_url || undefined}
              />
            ))}
          </div>
        )}

        {categoryPairs.length > 0 && (
          <section className="border-t border-slate-800/80 pt-8 space-y-3">
            <h2 className="text-sm font-black text-white uppercase tracking-wider">Head-to-head comparisons</h2>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Recorded pricing, API access and listed features for two tools side by side. Missing
              vendor figures are labelled as not published, never estimated.
            </p>
            <div className="flex flex-wrap gap-2">
              {categoryPairs.map((pair) => (
                <Link
                  key={pair.href}
                  href={pair.href}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
                >
                  {pair.labelA} vs {pair.labelB}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="border-t border-slate-800/80 pt-8 space-y-3">
          <h2 className="text-sm font-black text-white uppercase tracking-wider">Other categories</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.filter((entry) => entry.slug !== category.slug).map((entry) => (
              <Link
                key={entry.slug}
                href={`/category/${entry.slug}`}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition"
              >
                {entry.heading}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
