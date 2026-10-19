import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import ReviewForm from '@/components/ReviewForm';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: tool } = await supabase
    .from('tools')
    .select('name, tagline, description')
    .eq('slug', slug)
    .single();

  if (!tool) return {};

  return {
    title: `${tool.name} Review, Ratings & Alternatives (2026) | Top AI Tools`,
    description: tool.tagline || tool.description,
  };
}


// Brand catalog resolver for external tool links
const BRAND_URLS = {
  'playht': 'https://playht.app',
  'play-ht': 'https://playht.app',
  'magnific': 'https://magnific.ai',
  'langgraph': 'https://www.langchain.com/langgraph',
  'recraft': 'https://www.recraft.ai',
  'ideogram': 'https://ideogram.ai',
  'qdrant': 'https://qdrant.tech',
  'fireworks': 'https://fireworks.ai',
  'cohere': 'https://cohere.com',
  'crewai': 'https://www.crewai.com',
  'synthesia': 'https://www.synthesia.io',
  'together': 'https://together.ai',
  'weaviate': 'https://weaviate.io',
  'deepgram': 'https://deepgram.com',
  'descript': 'https://www.descript.com',
  'exa': 'https://exa.ai',
  'metaphor': 'https://exa.ai',
  'cartesia': 'https://cartesia.ai',
  'respeecher': 'https://www.respeecher.com',
  'semantic-kernel': 'https://learn.microsoft.com/semantic-kernel',
  'llamaindex': 'https://www.llamaindex.ai',
  'aider': 'https://aider.chat',
  'suno': 'https://suno.com',
  'canva': 'https://www.canva.com',
  'runway': 'https://runwayml.com',
  'pika': 'https://pika.art',
  'krea': 'https://krea.ai',
  'leonardo': 'https://leonardo.ai',
  'gamma': 'https://gamma.app',
  'otter': 'https://otter.ai',
  'heygen': 'https://www.heygen.com',
  'pinecone': 'https://pinecone.io',
  'tavily': 'https://tavily.com',
  'v0': 'https://v0.dev',
  'cursor': 'https://www.cursor.com',
  'bolt': 'https://bolt.new',
  'lovable': 'https://lovable.dev',
  'napkin': 'https://napkin.ai',
  'krisp': 'https://krisp.ai',
  'chatgpt': 'https://chatgpt.com',
  'claude': 'https://claude.ai',
  'midjourney': 'https://www.midjourney.com',
  'deepl': 'https://www.deepl.com',
  'perplexity': 'https://www.perplexity.ai',
  'deepseek': 'https://www.deepseek.com',
  'huggingface': 'https://huggingface.co',
  'groq': 'https://groq.com',
};

function resolveExternalUrl(tool: any): string {
  if (tool.website_url && !tool.website_url.includes('topai-tools.org') && !tool.website_url.startsWith('/')) {
    return tool.website_url.startsWith('http') ? tool.website_url : 'https://' + tool.website_url;
  }
  const key = ((tool.name || '') + ' ' + (tool.slug || '')).toLowerCase();
  for (const [brand, url] of Object.entries(BRAND_URLS)) {
    if (key.includes(brand)) return url;
  }
  return 'https://www.google.com/search?q=' + encodeURIComponent((tool.name || '') + ' AI official site');
}

export default async function ToolDetailPage({ params }: Props) {
  const { slug } = await params;

  // 1. Fetch tool details
  const { data: tool } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!tool) notFound();

  // 2. Fetch tool reviews
  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('tool_id', tool.id)
    .order('created_at', { ascending: false });

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 py-12 px-4 sm:px-6 max-w-4xl mx-auto space-y-8 font-sans">
      <nav className="flex items-center space-x-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-indigo-400">Home</Link>
        <span>/</span>
        <Link href="/" className="hover:text-indigo-400">Directory</Link>
        <span>/</span>
        <span className="text-slate-200">{tool.name}</span>
      </nav>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold">
            {tool.category}
          </span>
          {tool.is_top_50 && (
            <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-xs font-semibold">
              Top 50 Verified
            </span>
          )}
        </div>
        <h1 className="text-4xl font-extrabold text-white">{tool.name}</h1>
        <p className="text-lg text-slate-400">{tool.tagline}</p>
        <div className="flex gap-3 pt-2">
          <Link
            href={`/alternatives/${tool.slug}`}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition"
          >
            Find Alternatives
          </Link>
          <a
            href={resolveExternalUrl(tool)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition"
          >
            Visit Website ↗
          </a>
        </div>
      </header>

      {/* Mandatory SEO Benchmark Block */}
      <div className="p-4 rounded-2xl bg-[#0c1017] border border-slate-800 text-xs text-slate-300 leading-relaxed shadow-lg">
        <strong className="text-emerald-400 font-semibold">(Seo Experts Says : </strong>
        Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
      </div>

      {/* Specifications Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-[#0c1017] border border-slate-800 rounded-2xl text-xs">
        <div>
          <span className="text-slate-500 block">Pricing Model</span>
          <span className="text-white font-semibold mt-1 block">{tool.pricing_type} ({tool.starting_price})</span>
        </div>
        <div>
          <span className="text-slate-500 block">Payment Requirement</span>
          <span className="text-white font-semibold mt-1 block">{tool.no_cc_required ? 'No Credit Card' : 'Credit Card Required'}</span>
        </div>
        <div>
          <span className="text-slate-500 block">API Availability</span>
          <span className="text-white font-semibold mt-1 block">{tool.api_available ? 'Available' : 'Web Only'}</span>
        </div>
        <div>
          <span className="text-slate-500 block">Verified Rating</span>
          <span className="text-amber-400 font-semibold mt-1 block">★ {tool.rating} ({tool.review_count} ratings)</span>
        </div>
      </section>

      {/* Overview & Highlights */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">Editorial Overview</h2>
        <p className="text-sm text-slate-300 leading-relaxed">{tool.description}</p>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-400">
          <strong className="text-slate-200">Recommended User Group:</strong> {tool.best_for}
        </div>
      </section>

      {/* Pros & Cons */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 bg-[#0c1017] border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold text-emerald-400 mb-3">✓ Strengths & Highlights</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {tool.pros?.map((p: string, i: number) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="p-5 bg-[#0c1017] border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold text-rose-400 mb-3">✕ Potential Drawbacks</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {tool.cons?.map((c: string, i: number) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Community Reviews & Mounted Form */}
      <section className="mt-12 border-t border-slate-800/80 pt-8 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Community Reviews</h2>
          <p className="text-xs text-slate-400 mt-1">
            {reviews?.length || 0} user reviews
          </p>
        </div>

        <div className="space-y-4">
          {reviews && reviews.length > 0 ? (
            reviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span className="font-semibold text-white">{rev.author_name}</span>
                  <span className="text-amber-400">★ {rev.rating}</span>
                </div>
                <p className="text-sm text-slate-300 mt-2">{rev.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">No community reviews submitted yet for this tool.</p>
          )}
        </div>

        {/* Mounted Review Form with initialReviews prop */}
        <ReviewForm toolId={tool.id} initialReviews={reviews || []} />
      </section>
    </main>
  );
}