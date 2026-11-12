import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import AlternativesEditorial from '@/components/AlternativesEditorial';
import { getAlternativesEntry, getAlternativesSlugs } from '@/lib/alternatives-content';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Editorial pages change only when a review is edited, so they ship static.
export async function generateStaticParams() {
  const curated = getAlternativesSlugs();
  const known = new Set(curated);
  const { data } = await supabase.from('tools').select('slug');
  const toolSlugs = (data ?? [])
    .map((tool: { slug?: string | null }) => tool.slug ?? null)
    .filter((slug): slug is string => {
      if (!slug) return false;
      return !/-\d+$/.test(slug) && !known.has(slug);
    });
  return [...curated, ...toolSlugs].map((slug) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const curated = getAlternativesEntry(slug);
  if (curated) {
    const published = `${curated.publishedIso ?? '2026-10-29'}T00:00:00.000Z`;
    return {
      title: { absolute: curated.metaTitle },
      description: curated.metaDescription,
      alternates: { canonical: `https://www.topai-tools.org/alternatives/${curated.slug}` },
      openGraph: {
        title: curated.metaTitle,
        description: curated.metaDescription,
        url: `https://www.topai-tools.org/alternatives/${curated.slug}`,
        type: 'article',
        publishedTime: published,
        modifiedTime: published,
        images: [
          {
            url: curated.hero.src,
            width: curated.hero.width,
            height: curated.hero.height,
            alt: curated.hero.alt,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: curated.metaTitle,
        description: curated.metaDescription,
        images: [curated.hero.src],
      },
    };
  }

  const { data: tool } = await supabase
    .from('tools')
    .select('name, category')
    .eq('slug', slug)
    .single();

  if (!tool) return {};

  return {
    title: { absolute: `Best ${tool.name} Alternatives & Competitors (2026) | Top AI Tools` },
    description: `Looking for tools like ${tool.name}? Explore the top-rated ${tool.category} competitors, feature benchmarks, and pricing breakdowns.`,
    // Auto-generated comparison pages stay crawlable for users but out of the
    // index: hundreds of near-identical category listings triggered Google's
    // "Crawled - currently not indexed" and "Duplicate without user-selected
    // canonical" reports. Only the curated editorial pages are indexed.
    robots: { index: false, follow: true },
  };
}

export default async function AlternativesPage({ params }: Props) {
  const { slug } = await params;

  const curated = getAlternativesEntry(slug);
  if (curated) {
    return <AlternativesEditorial entry={curated} />;
  }

  // 1. Fetch current target tool
  const { data: currentTool } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!currentTool) notFound();

  // 2. Fetch alternative tools in the same category
  const { data: alternatives } = await supabase
    .from('tools')
    .select('*')
    .eq('category', currentTool.category)
    .neq('slug', slug)
    .order('rating', { ascending: false });

  const list = alternatives || [];

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-8 font-sans">
      <nav className="flex items-center space-x-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-indigo-400">Home</Link>
        <span>/</span>
        <Link href={`/tools/${currentTool.slug}`} className="hover:text-indigo-400">{currentTool.name}</Link>
        <span>/</span>
        <span className="text-slate-200">Alternatives</span>
      </nav>

      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Best <span className="text-indigo-400">{currentTool.name}</span> Alternatives & Competitors
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          Compare software in the <strong className="text-slate-200">{currentTool.category}</strong> ecosystem by category, published pricing and rating.
        </p>
      </div>

      <div className="space-y-4">
        {list.length > 0 ? (
          list.map((alt) => (
            <div key={alt.id} className="p-6 bg-[#0c1017] border border-slate-800 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-white">{alt.name}</h2>
                  <span className="text-xs text-amber-400">★ {alt.rating}</span>
                </div>
                <p className="text-sm text-slate-400 mt-1">{alt.tagline}</p>
                <div className="text-xs text-slate-500 mt-2">
                  Pricing: <span className="text-emerald-400 font-semibold">{alt.pricing_type} ({alt.starting_price})</span>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <Link
                  href={`/tools/${alt.slug}`}
                  className="px-4 py-2 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition text-center"
                >
                  View Benchmarks →
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 border border-slate-800 rounded-xl text-center text-slate-500 text-sm">
            More direct competitors in {currentTool.category} are being indexed today.
          </div>
        )}
      </div>
    </main>
  );
}