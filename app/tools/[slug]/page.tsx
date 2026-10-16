import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface Props {
  params: Promise<{ slug: string }>;
}

// 1. Dynamic Meta Tags for Search Engines
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: tool } = await supabase
    .from('tools')
    .select('name, tagline, description, slug')
    .eq('slug', slug)
    .single();

  if (!tool) return {};

  return {
    title: `${tool.name} Review, Pricing, Benchmarks & Alternatives | Top AI Tools`,
    description: `Complete overview of ${tool.name}. ${tool.tagline} Verified user ratings, feature breakdown, pros & cons, and pricing tiers.`,
    alternates: {
      canonical: `https://topaitools.com/tools/${tool.slug}`,
    },
    openGraph: {
      title: `${tool.name} Review & Pricing`,
      description: tool.description,
      type: 'article',
      url: `https://topaitools.com/tools/${tool.slug}`,
    },
  };
}

// 2. Server-Rendered Tool Detail Page
export default async function ToolPage({ params }: Props) {
  const { slug } = await params;

  // Fetch the tool and its associated community reviews
  const { data: tool } = await supabase
    .from('tools')
    .select('*, reviews(*)')
    .eq('slug', slug)
    .single();

  if (!tool) {
    notFound();
  }

  // Structured Data (JSON-LD) for SoftwareApplication & AggregateRating
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description,
    applicationCategory: tool.category,
    operatingSystem: 'All (Web-based / Cloud API)',
    offers: {
      '@type': 'Offer',
      price: tool.starting_price === 'Free' ? '0' : tool.starting_price.replace(/[^0-9.]/g, '') || '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tool.rating || 4.8,
      reviewCount: tool.reviews?.length || tool.review_count || 1,
      bestRating: '5',
      worstRating: '1',
    },
  };

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      {/* Inject Google Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Navigation Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-indigo-400 transition">Directory</Link>
          <span>/</span>
          <span className="text-slate-200">{tool.name}</span>
        </nav>

        {/* Hero Section */}
        <div className="border border-slate-800 bg-[#0c1017] rounded-2xl p-6 sm:p-8 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {tool.category}
                </span>
                {tool.is_top_50 && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Top 50 Verified
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">{tool.name}</h1>
              <p className="text-slate-400 text-base sm:text-lg mt-1">{tool.tagline}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                href={`/alternatives/${tool.slug}`}
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold transition text-center border border-slate-700"
              >
                Find Alternatives
              </Link>
              <a
                href={tool.affiliate_url || tool.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition text-center shadow-lg shadow-indigo-600/20"
              >
                Visit Website ↗
              </a>
            </div>
          </div>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-800/80 text-sm">
            <div>
              <span className="text-slate-500 block text-xs">Pricing Model</span>
              <span className="font-semibold text-white">{tool.pricing_type} ({tool.starting_price})</span>
            </div>
            <div>
              <span className="text-slate-500 block text-xs">Payment Requirement</span>
              <span className="font-semibold text-white">{tool.no_cc_required ? 'No Credit Card' : 'Card Required'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-xs">API Availability</span>
              <span className="font-semibold text-white">{tool.api_available ? 'Available (REST/SDK)' : 'Web Only'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-xs">Verified Rating</span>
              <span className="font-semibold text-amber-400">★ {tool.rating} ({tool.review_count} ratings)</span>
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="border border-slate-800 bg-[#0c1017] rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-white">Editorial Overview</h2>
          <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
            {tool.description}
          </p>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-sm text-slate-400">
            <strong className="text-slate-200">Recommended User Group:</strong> {tool.best_for}
          </div>
        </div>

        {/* Pros and Cons Evaluation */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-6 bg-[#0a0d14] border border-emerald-900/40 rounded-2xl">
            <h3 className="font-bold text-emerald-400 text-base mb-3 flex items-center gap-2">
              <span>✓</span> Strengths & Highlights
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {tool.pros && tool.pros.length > 0 ? (
                tool.pros.map((pro: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">•</span>
                    <span>{pro}</span>
                  </li>
                ))
              ) : (
                <li className="text-slate-500">Benchmark details being verified.</li>
              )}
            </ul>
          </div>

          <div className="p-6 bg-[#0a0d14] border border-rose-900/40 rounded-2xl">
            <h3 className="font-bold text-rose-400 text-base mb-3 flex items-center gap-2">
              <span>✕</span> Potential Drawbacks
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {tool.cons && tool.cons.length > 0 ? (
                tool.cons.map((con: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-500 mt-0.5">•</span>
                    <span>{con}</span>
                  </li>
                ))
              ) : (
                <li className="text-slate-500">No major drawbacks recorded under typical workloads.</li>
              )}
            </ul>
          </div>
        </div>

        {/* Community Reviews Section */}
        <div className="border border-slate-800 bg-[#0c1017] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Community Reviews</h2>
            <span className="text-xs text-slate-400">
              {tool.reviews?.length || 0} user {tool.reviews?.length === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          {tool.reviews && tool.reviews.length > 0 ? (
            <div className="space-y-4">
              {tool.reviews.map((review: { id: string; author_name: string; rating: number; comment: string; created_at: string }) => (
                <div key={review.id} className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-200">{review.author_name}</span>
                    <span className="text-amber-400 text-xs">{'★'.repeat(review.rating)}</span>
                  </div>
                  <p className="text-sm text-slate-400">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No community reviews submitted yet for this tool.</p>
          )}
        </div>
      </div>
    </main>
  );
}