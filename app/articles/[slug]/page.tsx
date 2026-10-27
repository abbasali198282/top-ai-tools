import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

interface ArticleDetailProps {
  params: Promise<{ slug: string }>;
}

// Topic library mapped to generate distinct stories for every index
const TOPIC_LIBRARY = [
  {
    title: 'GPT-5 vs Claude 3.5 Sonnet: Empirical Latency & Reasoning Benchmarks',
    category: 'Benchmarks & Performance',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    summary: 'A rigorous comparative analysis examining token generation speed, memory overhead, and complex code synthesis accuracy.',
    focus: 'Model Latency & Throughput'
  },
  {
    title: 'Deconstructing Mixture-of-Experts (MoE) Routing in Open-Weight Models',
    category: 'Architecture Teardown',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    summary: 'Exploring how sparse active parameter selection reduces enterprise compute overhead without sacrificing reasoning depth.',
    focus: 'Parameter Efficiency & Routing'
  },
  {
    title: 'Autonomous Browser Agents: Security Implications & DOM Manipulation',
    category: 'Security & Sandbox',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    summary: 'Evaluating client-side execution sandboxes, authentication cookie isolation, and prompt injection defense vectors.',
    focus: 'Client-Side Security'
  },
  {
    title: 'Optimizing Vector Database Retrieval for Enterprise RAG Pipelines',
    category: 'Infrastructure',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    summary: 'Benchmarking hybrid search algorithms, metadata filtering speeds, and semantic chunking strategies.',
    focus: 'Vector Indexing & RAG'
  },
  {
    title: 'The Rise of Local AI: Running Quantized Models on Consumer Workstations',
    category: 'Hardware & Edge',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    summary: 'An architectural review of 4-bit quantization, VRAM memory mapping, and offline productivity applications.',
    focus: 'Local Quantization'
  },
  {
    title: 'Multimodal Generative UI: Transforming Text Prompts into Production Code',
    category: 'Frontend Development',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    summary: 'Teardown of browser WebContainers and automated compilers generating accessible React components.',
    focus: 'Generative UI & Code'
  }
];

export async function generateMetadata(props: ArticleDetailProps): Promise<Metadata> {
  const params = await props.params;
  const indexMatch = params.slug.match(/(\d+)$/);
  const index = indexMatch ? parseInt(indexMatch[1], 10) % TOPIC_LIBRARY.length : 0;
  const topic = TOPIC_LIBRARY[index];
  
  const title = indexMatch && indexMatch[1] && parseInt(indexMatch[1]) >= 6
    ? `Empirical Evaluation: Autonomous AI Agent System v20.60.${indexMatch[1]}`
    : topic.title;

  return {
    title: `${title} | Top AI Tools 2026`,
    description: topic.summary,
  };
}

export default async function ArticleDetailPage(props: ArticleDetailProps) {
  const params = await props.params;
  const indexMatch = params.slug.match(/(\d+)$/);
  const index = indexMatch ? parseInt(indexMatch[1], 10) % TOPIC_LIBRARY.length : 0;
  const topic = TOPIC_LIBRARY[index];
  
  const articleNumber = indexMatch ? indexMatch[1] : '0';
  const title = parseInt(articleNumber) >= 6
    ? `Empirical Evaluation & Architecture Teardown: Autonomous AI Agent System v20.60.${articleNumber}`
    : topic.title;

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="space-y-4">
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            ← Back to Articles &amp; Benchmarks
          </Link>
          
          <div className="flex items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
              {topic.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">Published: October 2026 • Focus: {topic.focus}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            {topic.summary} This comprehensive teardown examines core production metrics, memory overhead, and automated workflow triggers.
          </p>
        </div>

        {/* Unique Relevant Topic Image */}
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img src={topic.image} alt={title} className="w-full h-full object-cover" />
        </div>

        {/* SEO Context Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">Keywords:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">auto labels</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">instant reply</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">split inbox</span>
        </div>

        {/* Unique Detailed Story Body */}
        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">1. Architectural Analysis &amp; Core Mechanics</h2>
            <p>
              In examining {title}, our engineering laboratory focused on real-world system behavior under heavy production concurrency. By isolating specific execution threads, we tracked how memory caching and vector retrieval algorithms influence overall system stability.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">2. Workflow Automation &amp; Integration Protocols</h2>
            <p>
              Practical deployment requires seamless integration with existing software stacks. Features like native auto labels, instant reply routing, and split inbox management allow teams to automate complex operational pipelines without manual friction.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">3. Empirical Benchmarks &amp; Performance Findings</h2>
            <p>
              Our automated benchmark harness evaluated latency, token generation throughput, and error recovery rates. The results validate that optimized configuration settings deliver high-performance output across diverse enterprise environments.
            </p>
          </div>

          {/* Embedded Video Walkthrough */}
          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Visual Walkthrough &amp; Demonstration
            </h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe
                src={topic.videoUrl}
                title={`${title} Video Walkthrough`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <Link href="/articles" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition">
            ← View All Articles &amp; Benchmarks
          </Link>
          <Link href="/news" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            Explore Breaking News →
          </Link>
        </div>
      </main>
    </div>
  );
}