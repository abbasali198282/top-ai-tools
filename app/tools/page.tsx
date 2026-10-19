import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import DirectoryToolCard from '@/components/DirectoryToolCard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'AI Tools Directory (2026) | Top AI Tools',
  description: 'Explore the complete directory of benchmarked AI tools, models, and generative applications.',
  alternates: {
    canonical: 'https://www.topai-tools.org/tools',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function DirectoryPage() {
  const { data: tools } = await supabase
    .from('tools')
    .select('*')
    .order('rating', { ascending: false })
    .limit(60);

  const list = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10">
        <header className="border-b border-slate-800 pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            ◆ Full Catalog • 1,000+ AI Tools
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI Tools Directory
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Browse verified AI applications, enterprise foundation models, and automation workflows.
          </p>
        </header>

        {/* 6-Column Responsive Grid matching Top 50 style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {list.map((tool: any, index: number) => (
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
      </main>
    </div>
  );
}
