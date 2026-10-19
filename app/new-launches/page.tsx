import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import NewLaunchCard from '@/components/NewLaunchCard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Newly Launched AI Tools (2026) | Top AI Tools',
  description: 'Discover the latest artificial intelligence software, models, and creator workflows launched this week.',
  alternates: {
    canonical: 'https://www.topai-tools.org/new-launches',
  },
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function NewLaunchesPage() {
  const { data: tools } = await supabase
    .from('tools')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(24);

  const launches = tools || [];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10">
        <header className="border-b border-slate-800 pb-8 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
            ● Live Feed • Fresh Releases
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Newly Launched AI Tools
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Recently indexed applications, generative models, and dev workflows ready for immediate testing.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {launches.map((tool: any, index: number) => (
            <NewLaunchCard
              key={tool.id || index}
              name={tool.name}
              slug={tool.slug}
              tagline={tool.tagline}
              description={tool.description}
              pricingType={tool.pricing_type || tool.pricing_model || 'Freemium'}
              category={tool.category}
              tags={Array.isArray(tool.tags) ? tool.tags : [tool.category].filter(Boolean)}
              imageUrl={tool.image_url || tool.screenshot_url}
              websiteUrl={tool.website_url}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
