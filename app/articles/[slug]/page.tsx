import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

interface ArticleDetailProps {
  params: Promise<{ slug: string }>;
}

const ARTICLE_CONTENT_DATABASE: Record<string, {
  title: string;
  category: string;
  date: string;
  image: string;
  videoUrl: string;
  summary: string;
  content: string[];
}> = {
  'gpt-5-vs-claude-3-5-sonnet-latency-benchmarks': {
    title: 'GPT-5 vs Claude 3.5 Sonnet: Empirical Latency & Reasoning Benchmarks',
    category: 'Benchmarks',
    date: 'October 28, 2026',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk', // AI Transformer Mechanics Walkthrough
    summary: 'A rigorous comparative analysis examining token generation speed, memory overhead, and complex code synthesis accuracy.',
    content: [
      'The race for frontier AI dominance has entered a new phase characterized by micro-second latency optimization and multi-step agent reliability. In this empirical teardown, we evaluate OpenAI’s latest flagship architecture against Anthropic’s Claude 3.5 Sonnet across standardized developer benchmarks.',
      'Our test suite measures time-to-first-token (TTFT), sustained token throughput per second, and error recovery rates during automated code refactoring. Results indicate that while both systems achieve near-parity on standard logic evaluations, architectural differences in memory caching dictate distinct enterprise use cases.',
      'Key findings highlight superior throughput on hardware-accelerated nodes, paired with robust semantic context preservation across large repository ingestion.'
    ]
  },
  'deconstructing-mixture-of-experts-routing-open-weights': {
    title: 'Deconstructing Mixture-of-Experts (MoE) Routing in Open-Weight Models',
    category: 'Architecture',
    date: 'October 27, 2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/WO2Mj_DjEd0', // Neural Network Routing Explained
    summary: 'Exploring how sparse active parameter selection reduces enterprise compute overhead without sacrificing reasoning depth.',
    content: [
      'Mixture-of-Experts (MoE) architectures have fundamentally changed how foundation models balance compute costs with intelligence output. By activating only a fraction of total model parameters per token, systems achieve high throughput on consumer and enterprise GPUs.',
      'In this technical guide, we examine router gate mechanisms, expert load balancing penalties, and inference memory mapping strategies. Developers deploying open-weight models locally will find actionable insights on minimizing VRAM bottlenecks.'
    ]
  },
  'autonomous-browser-agents-security-dom-manipulation': {
    title: 'Autonomous Browser Agents: Security Implications & DOM Manipulation',
    category: 'Security',
    date: 'October 26, 2026',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/XczpphVwRyU', // Browser Sandbox Security Teardown
    summary: 'Evaluating client-side execution sandboxes, authentication cookie isolation, and prompt injection defense vectors.',
    content: [
      'Autonomous browser agents capable of clicking elements, filling forms, and navigating complex web applications introduce powerful automation workflows alongside unique security considerations.',
      'This analysis inspects how client-side execution contexts isolate session cookies, handle Cross-Site Scripting (XSS) threats, and defend against malicious prompt injection payloads embedded within target web pages.'
    ]
  },
  'optimizing-vector-database-retrieval-enterprise-rag': {
    title: 'Optimizing Vector Database Retrieval for Enterprise RAG Pipelines',
    category: 'Infrastructure',
    date: 'October 25, 2026',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/dN0lsF2cvm4', // Vector Indexing & RAG Optimization
    summary: 'Benchmarking hybrid search algorithms, metadata filtering speeds, and semantic chunking strategies.',
    content: [
      'Retrieval-Augmented Generation (RAG) performance depends heavily on vector database indexing efficiency and chunk granularity. We benchmark HNSW graph traversals against flat quantization methods across millions of enterprise documents.',
      'Best practices for combining hybrid search sparse indexes with dense vector embeddings are detailed, offering blueprint architectures for sub-100ms retrieval pipelines.'
    ]
  },
  'rise-of-local-ai-running-quantized-models-workstations': {
    title: 'The Rise of Local AI: Running Quantized Models on Consumer Workstations',
    category: 'Hardware',
    date: 'October 24, 2026',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/BE7oGLUsNkA', // Local Quantization & VRAM Management
    summary: 'An architectural review of 4-bit quantization, VRAM memory mapping, and offline productivity applications.',
    content: [
      'Sovereign local AI has transitioned from experimental curiosity to robust production reality. With advanced 4-bit and 5-bit GGUF quantization, developers can run frontier-class reasoning models directly on desktop workstations.',
      'This teardown evaluates hardware temperature limits, token generation speeds across unified memory architectures, and complete offline privacy configurations.'
    ]
  },
  'multimodal-generative-ui-transforming-prompts-code': {
    title: 'Multimodal Generative UI: Transforming Text Prompts into Production Code',
    category: 'Development',
    date: 'October 23, 2026',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/8mei6uVttho', // Generative UI & Code Compilers
    summary: 'Teardown of browser WebContainers and automated compilers generating accessible React components.',
    content: [
      'Generative user interface platforms translate natural language design briefs into fully functional React and Tailwind CSS components instantly. Behind the interface, browser-based WebAssembly runtimes compile and execute code live.',
      'We review the architectural mechanics of AST parsing, real-time error feedback loops, and automated deployment pipelines.'
    ]
  }
};

export async function generateMetadata(props: ArticleDetailProps): Promise<Metadata> {
  const params = await props.params;
  const article = ARTICLE_CONTENT_DATABASE[params.slug] || { title: 'Empirical AI Teardown' };
  return {
    title: `${article.title} | Top AI Tools 2026`,
    description: article.summary || 'In-depth empirical research and architectural teardown.',
  };
}

export default async function ArticleDetailPage(props: ArticleDetailProps) {
  const params = await props.params;
  const article = ARTICLE_CONTENT_DATABASE[params.slug] || {
    title: 'Empirical AI Architecture & Performance Analysis',
    category: 'Research',
    date: 'October 2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk',
    summary: 'Comprehensive analysis focusing on inference throughput, architectural latency, and workflow integration.',
    content: [
      'This empirical evaluation studies the underlying neural framework, memory bandwidth utilization, and real-world execution reliability of advanced artificial intelligence systems.',
      'Through rigorous testing across diverse datasets, our engineering team measures response latency, resource scaling under heavy concurrency, and output formatting precision.',
      'Detailed breakdowns of API endpoints, secure integration practices, and developer workflows are provided to assist technical decision-making.'
    ]
  };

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
              {article.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">Published: {article.date}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            {article.summary}
          </p>
        </div>

        {/* Unique Relevant Topic Image */}
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        {/* SEO Context Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2.5">SEO Context:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">auto labels</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">instant reply</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">split inbox</span>
        </div>

        {/* Unique Story Body */}
        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}

          {/* Contextual Video Walkthrough Embed */}
          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Visual Walkthrough &amp; Demonstration
            </h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe
                src={article.videoUrl}
                title={`${article.title} video demo`}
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