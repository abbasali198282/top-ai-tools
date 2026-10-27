import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';

export const revalidate = 60; // Revalidate every minute

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function NewsTicker() {
  // Fetch latest breaking news live from Supabase
  const { data: newsItems } = await supabase
    .from('news')
    .select('title, slug, category')
    .order('published_at', { ascending: false })
    .limit(10);

  const tickerList = newsItems && newsItems.length > 0 ? newsItems : [
    { title: 'OpenAI Announces GPT-5 Architecture with Native Multimodal Reasoning', slug: 'openai-gpt-5-architecture-announcement-2026', category: 'LLMs' },
    { title: 'Anthropic Releases Claude 3.5 Sonnet with Full-Codebase Indexing', slug: 'anthropic-claude-3-5-sonnet-codebase-index', category: 'Coding' },
    { title: 'DeepSeek V3 Sets New Open-Source Benchmark Standards', slug: 'deepseek-v3-open-source-benchmark-2026', category: 'Open Source' }
  ];

  return (
    <div className="bg-[#0b0f19] border-b border-slate-800 text-xs py-2.5 px-4 overflow-hidden">
      <div className="max-w-[1700px] mx-auto flex items-center gap-4">
        <div className="flex items-center gap-2 bg-indigo-600 text-white px-2.5 py-1 rounded-lg font-black uppercase tracking-wider flex-shrink-0 text-[10px] shadow-md shadow-indigo-600/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Live Ticker
        </div>
        <div className="flex overflow-x-auto whitespace-nowrap gap-8 scrollbar-none text-slate-300">
          {tickerList.map((item, idx) => (
            <Link key={idx} href={`/news/${item.slug}`} className="hover:text-cyan-400 transition flex items-center gap-2">
              <span className="text-cyan-400 font-bold">[{item.category}]</span>
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}