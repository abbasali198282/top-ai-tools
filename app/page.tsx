import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import DirectoryToolCard from '@/components/DirectoryToolCard';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Top AI Tools (2026) | Verified Benchmarks & Rankings',
  description: 'The authoritative directory and empirical benchmark for 1,000+ artificial intelligence tools, models, and workflows.',
  alternates: {
    canonical: 'https://www.topai-tools.org',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function HomePage() {
  const { data: tools } = await supabase
    .from('tools')
    .select('*')
    .order('rating', { ascending: false })
    .limit(24);

  const featured = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Main Hero Header */}
        <section className="text-center max-w-3xl mx-auto space-y-4 pt-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            ⚡ Empirical AI Index • Updated Live
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Discover the Best AI Software &amp; Foundation Models
          </h1>
          <p className="text-base text-slate-400">
            Compare latency, pricing tiers, verifiable API endpoints, and community reviews across modern AI solutions.
          </p>
        </section>

        {/* Featured AI Tools (Top 50 Squircle Format) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-amber-400">★</span> Featured AI Tools
            </h2>
            <Link
              href="/top-50"
              className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
            >
              View Full Top 50 Leaderboard →
            </Link>
          </div>

          {/* 6-Column Responsive Grid matching Top 50 Squircle Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featured.map((tool: any, index: number) => (
              <DirectoryToolCard
                key={tool.id || index}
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
        </section>
      </main>
    </div>
  );
}
