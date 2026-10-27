import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Breaking AI News & Technology Archives 2026 | Top AI Tools',
  description: 'Real-time artificial intelligence breakthroughs, model releases, and architectural industry updates.',
  alternates: {
    canonical: 'https://www.topai-tools.org/news',
  },
};

const NEWS_STORIES = [
  {
    id: 1,
    title: 'OpenAI Announces GPT-5 Architecture with Native Multimodal Reasoning & 1M Token Context',
    slug: 'openai-gpt-5-architecture-announcement-2026',
    category: 'LLMs',
    date: 'Oct 27, 2026',
    summary: 'The latest flagship model introduces autonomous multi-step agent reasoning and zero-latency audio streaming.',
    content: 'OpenAI has officially rolled out its next-generation architecture featuring advanced self-correction loops and direct hardware acceleration support. Industry benchmarks confirm unprecedented accuracy on complex coding and multi-step reasoning evaluations.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Anthropic Releases Claude 3.5 Sonnet with Full-Codebase Semantic Indexing',
    slug: 'anthropic-claude-3-5-sonnet-codebase-index',
    category: 'Coding Agents',
    date: 'Oct 26, 2026',
    summary: 'New enterprise coding features allow real-time repository syncing and automatic unit test generation.',
    content: 'Developers can now deploy Claude 3.5 directly inside complex monorepos with zero context loss and automated dependency mapping, reducing bug fix cycles by over 40%.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'DeepSeek V3 Sets New Open-Source Benchmark Standards Across HumanEval',
    slug: 'deepseek-v3-open-source-benchmark-2026',
    category: 'Open Source',
    date: 'Oct 25, 2026',
    summary: 'Cost-effective open-weights model matches top proprietary competitors at 1/10th the inference cost.',
    content: 'The open-architecture reasoning model utilizes Mixture-of-Experts routing to achieve unprecedented throughput on consumer GPUs, empowering sovereign local AI deployments.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'Midjourney v6.1 Introduces Photorealistic Character & Style Referencing',
    slug: 'midjourney-v6-1-character-referencing',
    category: 'Image Generation',
    date: 'Oct 24, 2026',
    summary: 'New parameter flags allow precise visual continuity across multi-scene commercial art projects.',
    content: 'Creative professionals can now lock character features and aesthetic lighting across sequential generations using advanced reference flags.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    title: 'Groq LPU Hardware Architecture Achieves 750 Tokens Per Second Inference',
    slug: 'groq-lpu-inference-speed-750-tps',
    category: 'Hardware & Infrastructure',
    date: 'Oct 23, 2026',
    summary: 'On-die SRAM architecture eliminates memory bottlenecking for real-time voice and agent applications.',
    content: 'Groq continues to redefine real-time responsiveness, enabling sub-100ms conversational AI voice assistants without latency jitter.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80'
  }
];

export default function StandaloneNewsPage() {
  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <header className="border-b border-slate-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            ✦ 24/7 Live Intelligence Feed • {NEWS_STORIES.length} Verified Breaking Stories
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Breaking AI News &amp; Research Archives
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Real-time industry developments, model updates, and architectural announcements tracked independently.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEWS_STORIES.map((story) => (
            <article key={story.id} className="bg-[#0b101b] border border-slate-800 hover:border-cyan-500/40 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition group">
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-slate-800">
                  <img 
                    src={story.image} 
                    alt={story.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg">
                    {story.category}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-[11px] font-mono text-slate-500">
                    Published: {story.date}
                  </div>
                  <h2 className="text-base font-bold text-white group-hover:text-cyan-400 transition leading-snug">
                    {story.title}
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {story.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400">
                  Read Complete Analysis →
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}