import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import DirectoryToolCard from '@/components/DirectoryToolCard';
import { FALLBACK_TOOL_COUNT } from '@/lib/site-stats';
import { socialMeta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const DIRECTORY_TITLE = 'AI Tools Directory 2026 | Browse Every Listed Tool';
const DIRECTORY_DESCRIPTION =
  'Browse the full catalogue of AI tools listed in 2026, filtered by category and pricing, with links to vendor sites and independent review pages.';

export const metadata: Metadata = {
  title: DIRECTORY_TITLE,
  description: DIRECTORY_DESCRIPTION,
  alternates: {
    canonical: 'https://www.topai-tools.org/tools',
  },
  ...socialMeta({ title: DIRECTORY_TITLE, description: DIRECTORY_DESCRIPTION, path: '/tools' }),
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface DirectoryPageProps {
  searchParams?: Promise<{ page?: string; pricing?: string }>;
}

export default async function DirectoryPage(props: DirectoryPageProps) {
  const resolvedParams = await Promise.resolve(props.searchParams);
  const currentPage = Math.max(1, parseInt(resolvedParams?.page || '1', 10));
  const PAGE_SIZE = 24;
  const offset = (currentPage - 1) * PAGE_SIZE;
  // PostgREST caps a response at 1,000 rows by default; the catalogue is far
  // smaller, so one ordered fetch is deduplicated and then sliced into pages.
  const FETCH_LIMIT = 1000;

  let query = supabase
    .from('tools')
    .select('*', { count: 'exact' });

  if (resolvedParams?.pricing) {
    query = query.ilike('pricing_type', `%${resolvedParams.pricing}%`);
  }

  // The id tiebreaker keeps the order identical between requests. Without it,
  // tools with equal ratings could swap places from one page to the next, so a
  // tool could appear on two pages or on none.
  const { data: rawTools } = await query
    .order('rating', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true })
    .limit(FETCH_LIMIT);

  // 🛡️ ABSOLUTE MASTER DEDUPLICATION SHIELD (ID, Slug, & Name Cleanse)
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
      continue; // Skip duplicate record completely
    }

    if (id) seenIds.add(id);
    seenSlugs.add(cleanSlug);
    seenNames.add(cleanName);
    uniqueMasterList.push(tool);
  }

  // Pages are cut from the deduplicated list, so a dropped duplicate can no
  // longer shift rows from one page onto the next.
  const totalPages = Math.max(1, Math.ceil(uniqueMasterList.length / PAGE_SIZE));
  const uniqueToolList = uniqueMasterList.slice(offset, offset + PAGE_SIZE);
  // Count what is actually listed. The raw table count includes rows with
  // duplicate or malformed slugs that the dedupe above removes.
  const uniqueTotal = uniqueMasterList.length || FALLBACK_TOOL_COUNT;

  const visiblePages: number[] = [];
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + 4);
  for (let i = startPage; i <= endPage; i++) {
    visiblePages.push(i);
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800/80 pb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
              ◆ Top AI Tools 2026 Catalog • {uniqueTotal.toLocaleString()} Verified Tools
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              AI Tools Directory
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              Showing {uniqueToolList.length} tools on page {currentPage} of {totalPages} (24 per page)
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Page:</span>
            <span className="font-mono text-cyan-400 font-bold">[{currentPage} / {totalPages}]</span>
          </div>
        </header>

        {/* Clean 4-column responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {uniqueToolList.map((tool: any, index: number) => (
            <DirectoryToolCard
              key={tool.id || tool.slug || index}
              index={offset + index}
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

        {/* Pagination Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-8 border-t border-slate-800/80">
          {currentPage > 1 ? (
            <Link
              href={`/tools?page=${currentPage - 1}`}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
            >
              ← Prev
            </Link>
          ) : (
            <span className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-900/40 border border-slate-800/40 cursor-not-allowed">
              ← Prev
            </span>
          )}

          {visiblePages.map((pageNum: number) => {
            const activeClass = pageNum === currentPage
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
              : 'text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800';

            return (
              <Link
                key={pageNum}
                href={`/tools?page=${pageNum}`}
                className={'w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition ' + activeClass}
              >
                {pageNum}
              </Link>
            );
          })}

          {currentPage < totalPages ? (
            <Link
              href={`/tools?page=${currentPage + 1}`}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
            >
              Next →
            </Link>
          ) : (
            <span className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-900/40 border border-slate-800/40 cursor-not-allowed">
              Next →
            </span>
          )}
        </div>
      </main>
    </div>
  );
}