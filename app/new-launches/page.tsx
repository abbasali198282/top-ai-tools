import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import DirectoryToolCard from '@/components/DirectoryToolCard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Newly Launched AI Tools (2026) | Top AI Tools',
  description: 'The latest artificial intelligence releases, models, and generative apps deployed to the index.',
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function NewLaunchesPage() {
  const { data: newTools } = await supabase
    .from('tools')
    .select('*')
    .order('created_at', { ascending: false, nullsFirst: false })
    .limit(24);

  const tools = newTools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800/80 pb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            ● Live Index • Newly Added Platforms ({tools.length} Tools)
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Newly Launched AI Tools
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            The freshest software releases, autonomous frameworks, and frontier model endpoints indexed in 2026.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tools.map((tool: any, index: number) => (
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
