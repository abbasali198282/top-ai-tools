import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import { permanentRedirect } from 'next/navigation';
import DirectoryToolCard from '@/components/DirectoryToolCard';
import LiveNewsTicker from '@/components/LiveNewsTicker';
import { CATEGORIES, getCategorySlugForLabel } from '@/lib/categories';
import { FALLBACK_TOOL_COUNT, getIndexedToolCount } from '@/lib/site-stats';
import { getSiteReviewStats } from '@/lib/site-reviews';
import { socialMeta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const indexedCount = await getIndexedToolCount();
  const title = `Top AI Tools 2026: ${indexedCount.toLocaleString()} Best AI Software, Reviews & Comparisons`;
  const description = `Compare ${indexedCount} AI tools with verified pricing, real features and cited sources. Independent reviews of coding agents, writing assistants, image and audio generators, and research tools.`;

  return {
    title,
    description,
    alternates: {
      canonical: 'https://www.topai-tools.org',
    },
    ...socialMeta({ title, description, path: '' }),
  };
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface HomePageProps {
  searchParams?: Promise<{ page?: string; q?: string; category?: string }>;
}

// Category chips map to the raw category values stored in Supabase. The
// definitions live in lib/categories.ts so the homepage chips and the
// /category landing pages can never disagree.
const CATEGORY_CHIPS = [
  'All Tools',
  'Top 50',
  ...CATEGORIES.map((category) => category.label),
];

export default async function HomePage(props: HomePageProps) {
  const resolvedParams = await Promise.resolve(props.searchParams);
  const searchQuery = resolvedParams?.q || '';
  const activeCategory = resolvedParams?.category || 'All Tools';
  const PAGE_SIZE = 24;

  // Pagination moved to the directory page. Old ?page= links are sent there so
  // they keep working instead of silently showing page one.
  if (resolvedParams?.page && !resolvedParams?.q && !resolvedParams?.category) {
    const pageNumber = Math.max(1, parseInt(resolvedParams.page, 10) || 1);
    if (pageNumber > 1) permanentRedirect(`/tools?page=${pageNumber}`);
  }

  // The old ?category= filter pages were near-duplicates of each other and of
  // the homepage. Category groups now have their own indexable landing pages.
  if (resolvedParams?.category === 'Top 50') {
    permanentRedirect('/top-50');
  }
  if (resolvedParams?.category) {
    const categorySlug = getCategorySlugForLabel(resolvedParams.category);
    if (categorySlug) permanentRedirect(`/category/${categorySlug}`);
  }

  let query = supabase
    .from('tools')
    .select('*', { count: 'exact' });

  if (searchQuery) {
    query = query.ilike('name', `%${searchQuery}%`);
  } else if (activeCategory && activeCategory !== 'All Tools' && activeCategory !== 'Top 50') {
    // A raw category value from an old ?category= link; group labels above
    // are redirected to their /category page before this point.
    query = query.ilike('category', `%${activeCategory}%`);
  }

  // The list is deduplicated and then sliced into pages below, so the fetch
  // has to cover the whole catalogue. With a 250-row cap, every page past
  // roughly the tenth rendered empty while the pager still advertised it.
  const FETCH_LIMIT = 1000;
  const { data: rawTools } = await query
    .order('rating', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true })
    .limit(FETCH_LIMIT);

  // 🛡️ GLOBAL DEDUPLICATION SHIELD
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenNames = new Set<string>();
  const uniqueMasterList: any[] = [];

  for (const tool of (rawTools || [])) {
    const id = tool.id;
    const rawSlug = (tool.slug || '').toLowerCase().trim();
    const cleanSlug = rawSlug.replace(/[^a-z0-9]/g, '');
    const cleanName = (tool.name || '').toLowerCase().trim();

    if (!cleanSlug || !cleanName) continue;

    if (
      (id && seenIds.has(id)) ||
      seenSlugs.has(cleanSlug) ||
      seenNames.has(cleanName)
    ) {
      continue;
    }

    if (id) seenIds.add(id);
    seenSlugs.add(cleanSlug);
    seenNames.add(cleanName);
    uniqueMasterList.push(tool);
  }

  // Count what the directory actually lists; the raw table count includes
  // duplicate-slug rows removed by the dedupe above.
  const totalIndexed = uniqueMasterList.length || FALLBACK_TOOL_COUNT;

  // The homepage is a discovery page, not a second copy of the catalogue: it
  // shows the top-rated tools and links out to /tools and the category pages
  // for the full list. A search or a legacy category filter still returns
  // results, capped at two rows of cards.
  const isFiltered = Boolean(searchQuery) || activeCategory !== 'All Tools';
  const uniqueRenderList = uniqueMasterList.slice(0, isFiltered ? PAGE_SIZE * 2 : PAGE_SIZE);

  const freeTierCount = uniqueMasterList.filter((t: any) =>
    ['Free', 'Freemium', 'Open Source'].includes(((t.pricing_type || t.pricing_model) || '').trim())
  ).length;

  const reviewStats = await getSiteReviewStats();

  const categories = CATEGORY_CHIPS;

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Top rated AI tools 2026',
    numberOfItems: uniqueRenderList.length,
    itemListElement: uniqueRenderList.map((tool: any, index: number) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.name,
      url: `https://www.topai-tools.org/tools/${tool.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <div className="border-b border-slate-800/80 bg-[#080b13] px-4 py-2 text-xs text-slate-400">
        <div className="max-w-[1700px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3">
            <Link href="/about" className="hover:text-slate-200 transition">🛡️ Editorial Policy &amp; Sources</Link>
            <span className="text-slate-600">•</span>
            <span className="text-cyan-400 font-medium">🕒 2026 Live Index</span>
          </div>
          <div className="text-slate-400 font-mono text-[11px]">
            Canonical Authority v4.2
          </div>
        </div>
      </div>

      <header className="border-b border-slate-800/80 bg-[#070a12]/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1700px] mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-lg shadow-purple-500/20">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <span className="text-xl">⚡</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base xl:text-xl font-black text-white tracking-tight whitespace-nowrap">Top AI Tools 2026</span>
                <span className="hidden xl:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 uppercase tracking-wider">
                  {totalIndexed.toLocaleString()} INDEXED
                </span>
              </div>
              <p className="text-[10px] xl:text-[11px] text-slate-400 tracking-wide whitespace-nowrap">
                Independent AI Tool Reviews &amp; Pricing
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-4 xl:gap-6">
          <nav className="hidden lg:flex items-center space-x-3 xl:space-x-5 2xl:space-x-7 text-[10px] xl:text-[11px] 2xl:text-sm font-semibold text-slate-300 whitespace-nowrap">
            <Link href="/tools" className="hover:text-white transition">AI Directory 2026</Link>
            <Link href="/top-50" className="hover:text-amber-400 transition flex items-center gap-1.5 text-slate-200">
              <span className="text-amber-400">★</span> Best AI Tools 2026
            </Link>
            <Link href="/new-launches" className="hover:text-emerald-400 transition flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              New Tools 2026
            </Link>
            <Link href="/articles" className="hidden 2xl:inline hover:text-cyan-400 transition">
              <span className="hidden 2xl:inline px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300">NEW</span>
              Research Article 2026
            </Link>
            <Link href="/news" className="hidden 2xl:inline hover:text-white transition">Latest News 2026</Link>
            <Link href="/guides" className="text-cyan-400 hover:text-cyan-300 font-semibold transition flex items-center gap-1">
              Guides &amp; Pricing 2026
            </Link>
            <Link href="/alternatives" className="text-cyan-400 hover:text-cyan-300 font-semibold transition flex items-center gap-1">
              Alternatives 2026
            </Link>
            <Link href="/compare" className="text-fuchsia-400 hover:text-fuchsia-300 font-semibold transition flex items-center gap-1">
              Compare Tools 2026
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/submit"
              className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-xl text-xs xl:text-sm font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/20 active:scale-95 whitespace-nowrap"
            >
              <span className="text-sm xl:text-base font-black leading-none">＋</span> Submit Tool
            </Link>
          </div>
          </div>
        </div>
      </header>

      <LiveNewsTicker />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div className="relative">
        <section className="text-center max-w-4xl mx-auto space-y-6 pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 shadow-inner">
            <span className="text-cyan-400 font-bold">{totalIndexed.toLocaleString()} Verified AI Tools Listed</span>
            <span className="text-slate-600">•</span>
            <span className="text-amber-400 font-bold">50 Best Curated Flags</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.15]">
            Top AI Tools 2026: {totalIndexed.toLocaleString()} Best AI Software,<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
              Reviews, Comparisons &amp; Pricing
            </span>
          </h1>

          {/* RESTORED SEARCH BAR & FILTER PILLS (Screenshot 27) */}
          <div className="max-w-2xl mx-auto space-y-4 pt-2">
            <form method="GET" action="/" className="flex items-center gap-2">
              <input
                type="text"
                name="q"
                defaultValue={searchQuery}
                placeholder="Search AI tools (e.g. Cursor, ChatGPT)..."
                className="flex-1 bg-[#0b0f19] border border-slate-700 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-xl"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-2xl shadow-lg shadow-indigo-600/30 transition cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                const href = cat === 'Top 50' ? '/top-50' : cat === 'All Tools' ? '/' : `/category/${getCategorySlugForLabel(cat)}`;
                return (
                  <Link
                    key={cat}
                    href={href}
                    className={`px-4 py-2 rounded-2xl text-xs font-bold transition shadow-md ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-indigo-600/30'
                        : 'bg-[#0b0f19] border border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {freeTierCount > 0 ? (
                <Link
                  href="/free-ai-tools"
                  className="xl:hidden inline-flex items-center gap-2 rounded-2xl border border-emerald-300 bg-white px-4 py-2.5 text-xs font-black text-slate-900 shadow-lg transition hover:border-emerald-400"
                >
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-600">Free tier</span>
                  Free AI Tools 2026 — {freeTierCount} tools
                  <span aria-hidden>→</span>
                </Link>
              ) : null}
              <Link
                href="/reviews"
                className="xl:hidden inline-flex items-center gap-2 rounded-2xl border border-indigo-300 bg-white px-4 py-2.5 text-xs font-black text-slate-900 shadow-lg transition hover:border-indigo-400"
              >
                <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-600">User reviews</span>
                {reviewStats.count > 0 ? `${reviewStats.count} visitor reviews` : 'Tell us what you think'}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <div className="absolute right-0 top-2 hidden w-80 flex-col gap-4 xl:flex">
          {freeTierCount > 0 ? (
            <Link
              href="/free-ai-tools"
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-2xl shadow-black/40 transition hover:border-emerald-300"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-emerald-200 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-600">
                  Free tier
                </span>
                <span className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-500" aria-hidden>
                  →
                </span>
              </div>
              <h2 className="mt-3 text-xl font-black leading-tight tracking-tight text-slate-900">
                Free AI Tools 2026
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {freeTierCount} verified tools that are free, open source or offer a real free tier —
                sorted by rating, with no invented scores.
              </p>
              <span className="mt-3 text-xs font-black text-emerald-600">
                Browse all {freeTierCount} tools →
              </span>
            </Link>
          ) : null}

          <Link
            href="/reviews"
            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-2xl shadow-black/40 transition hover:border-indigo-300"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-indigo-200 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-indigo-600">
                User reviews
              </span>
              <span className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-500" aria-hidden>
                →
              </span>
            </div>
            <h2 className="mt-3 text-xl font-black leading-tight tracking-tight text-slate-900">
              User Reviews
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              {reviewStats.count > 0
                ? `${reviewStats.count} visitor ${reviewStats.count === 1 ? 'review' : 'reviews'} — average recommendation ${reviewStats.averageRecommend}/10. Published exactly as submitted.`
                : 'No reviews yet. Tell us what you think when you leave the site — it publishes instantly.'}
            </p>
            <span className="mt-3 text-xs font-black text-indigo-600">
              {reviewStats.count > 0 ? 'Read all reviews →' : 'Write the first review →'}
            </span>
          </Link>
        </div>
        </div>

        <section className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-lg">★</span>
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                Top Rated AI Systems
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-medium">
              {isFiltered
                ? `${uniqueRenderList.length} of ${uniqueMasterList.length} matching tools`
                : `Top ${uniqueRenderList.length} of ${totalIndexed.toLocaleString()} rated tools`}
            </span>
          </div>

          {/* EXACT 6-COLUMN GRID LAYOUT (Screenshot 14) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {uniqueRenderList.map((tool: any, index: number) => (
              <DirectoryToolCard
                key={tool.id || tool.slug || index}
                index={index}
                name={tool.name}
                slug={tool.slug}
                tagline={tool.tagline}
                description={tool.description}
                pricingType={tool.pricing_type || tool.pricing_model || 'Freemium'}
                category={tool.category}
                tags={Array.isArray(tool.tags) ? tool.tags : [tool.category].filter(Boolean)}
                websiteUrl={tool.website_url}
              />
            ))}
          </div>

          {isFiltered ? (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
              <Link
                href="/"
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
              >
                ← Clear search
              </Link>
              <Link
                href="/tools"
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition"
              >
                Browse the full directory
              </Link>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-8 border-t border-slate-800/80">
              <Link
                href="/tools"
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-900 bg-cyan-400 hover:bg-cyan-300 transition"
              >
                Browse all {totalIndexed.toLocaleString()} tools →
              </Link>
              {CATEGORIES.slice(0, 4).map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
                >
                  {category.heading}
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}