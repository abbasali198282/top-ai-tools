'use client';
import Link from 'next/link';

interface Top50CardProps {
  rank: number;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  pricingType?: string;
  category?: string;
  tags?: string[];
  websiteUrl?: string;
}

interface BrandEntry {
  cleanName: string;
  shortTagline: string;
  domain: string;
  badges: string[];
  summary: string;
  iconUrl?: string;
}

const TOP_50_DIRECTORY: Record<string, BrandEntry> = {
  'deepgram': {
    cleanName: 'Deepgram',
    shortTagline: 'Lightning fast speech-to-text API...',
    domain: 'deepgram.com',
    badges: ['Speech-to-Text', 'Nova-2 Model', 'Voice AI Agent', 'Real-Time Audio', 'Audio API'],
    summary: 'Enterprise automatic speech recognition platform delivering sub-300ms latency, high word accuracy, and voice intelligence APIs.',
  },
  'leonardo': {
    cleanName: 'Leonardo.Ai',
    shortTagline: 'Generative asset studio & canvas...',
    domain: 'leonardo.ai',
    badges: ['Game Asset Studio', 'Character Design', 'Canvas Editor', 'Style Tuning', 'Prompt Magic'],
    summary: 'Creative suite utilizing generative AI to produce production-ready visual assets, concept art, and textured 3D game models.',
  },
  'qdrant': {
    cleanName: 'Qdrant',
    shortTagline: 'High-performance vector search...',
    domain: 'qdrant.tech',
    badges: ['Vector Database', 'High Throughput', 'Hybrid Search', 'Cloud Infrastructure', 'Payload Filtering'],
    summary: 'Production-ready vector similarity engine engineered in Rust, built for large-scale embeddings, multimodal RAG, and deep semantic discovery.',
  },
  'langgraph': {
    cleanName: 'LangGraph',
    shortTagline: 'Stateful multi-actor agent loops...',
    domain: 'langchain.com',
    badges: ['Multi-Agent', 'Stateful Cycles', 'Human-in-the-Loop', 'Orchestration', 'SDK'],
    summary: 'Cyclic graph-based orchestration framework for developing complex, fault-tolerant multi-actor autonomous agent systems.',
  },
  'magnific': {
    cleanName: 'Magnific',
    shortTagline: 'Detail enhancement & 4K upscaler...',
    domain: 'magnific.ai',
    badges: ['Detail Enhancement', '4K Upscaling', 'Texture Synthesis', 'Photoshop Plugin', 'Creative Re-render'],
    summary: 'High-fidelity image upscaler and relighting engine that hallucinates micro-details, textures, and crisp resolutions into low-res inputs.',
  },
  'tavily': {
    cleanName: 'Tavily Search',
    shortTagline: 'Search engine built for AI agents...',
    domain: 'tavily.com',
    badges: ['Agent Search', 'Real-Time Web', 'RAG Pipelines', 'Fact Verification', 'Developer API'],
    summary: 'Search and information retrieval engine built specifically for autonomous agents, returning clean markdown and cited facts without web clutter.',
  },
  'semantic': {
    cleanName: 'Semantic Kernel',
    shortTagline: 'Enterprise SDK integrating LLMs...',
    domain: 'microsoft.com',
    badges: ['Enterprise SDK', 'Microsoft Cloud', 'Agent Orchestration', 'Memory Connectors', 'C# & Python'],
    summary: 'Lightweight enterprise SDK from Microsoft that integrates LLMs with conventional programming languages to build complex AI agents.',
  },
  'recraft': {
    cleanName: 'Recraft',
    shortTagline: 'Vector design & 3D brand assets...',
    domain: 'recraft.ai',
    badges: ['Vector Graphics', 'Icon Sets', '3D Illustrations', 'Brand Design', 'Brand Consistency'],
    summary: 'AI design platform that generates clean, fully editable SVG vectors, 3D brand assets, and custom icon collections with consistent visual styles.',
  },
  'playht': {
    cleanName: 'PlayHT',
    shortTagline: 'Conversational voice generator...',
    domain: 'playht.app',
    badges: ['Voice Generator', 'Conversational AI', 'Sub-200ms Latency', 'Voice Cloning', 'Audiobooks'],
    summary: 'State-of-the-art voice generation platform delivering ultra-realistic, low-latency conversational speech for agents, apps, and creators.',
  },
  'play-ht': {
    cleanName: 'PlayHT',
    shortTagline: 'Conversational voice generator...',
    domain: 'playht.app',
    badges: ['Voice Generator', 'Conversational AI', 'Sub-200ms Latency', 'Voice Cloning', 'Audiobooks'],
    summary: 'State-of-the-art voice generation platform delivering ultra-realistic, low-latency conversational speech for agents, apps, and creators.',
  },
  'descript': {
    cleanName: 'Descript',
    shortTagline: 'Video & podcast text-based editor...',
    domain: 'descript.com',
    badges: ['Podcast Editing', 'Text-Based Video', 'Voice Clone Overdub', 'Studio Sound', 'Screen Recorder'],
    summary: 'All-in-one video and podcast editor that makes editing audio as simple as editing a text document, with automated voice cloning.',
  },
  'cohere': {
    cleanName: 'Cohere',
    shortTagline: 'Scalable frontier enterprise LLMs...',
    domain: 'cohere.com',
    badges: ['Enterprise LLMs', 'Command R+', 'Multilingual RAG', 'Fine-Tuning', 'Embeddings'],
    summary: 'Scalable frontier enterprise language models optimized for complex multi-step reasoning, private cloud deployments, and multilingual search.',
  },
  'hugging': {
    cleanName: 'Hugging Face',
    shortTagline: 'The open-source AI community hub...',
    domain: 'huggingface.co',
    badges: ['Model Hub', 'Open Source', 'Datasets', 'Transformers', 'Community Spaces'],
    summary: 'The central platform where the global machine learning community collaborates on models, datasets, open weights, and web demos.',
  },
  'elevenlabs': {
    cleanName: 'ElevenLabs',
    shortTagline: 'Leading generative voice synthesis...',
    domain: 'elevenlabs.io',
    badges: ['Voice Synthesis', 'Voice Cloning', 'Multilingual Audio', 'Sound Effects', 'Reader App'],
    summary: 'Industry standard audio AI research platform pioneering hyper-realistic multilingual speech synthesis, emotional delivery, and real-time dubbing.',
  },
  'deepseek': {
    cleanName: 'DeepSeek',
    shortTagline: 'Open-weights frontier reasoning...',
    domain: 'deepseek.com',
    badges: ['DeepSeek R1', 'Open Architecture', 'Cost-Effective', 'Code Intelligence', 'Reasoning Benchmarks'],
    summary: 'High-performance open-weights reasoning model matching frontier proprietary benchmarks at a fraction of standard API inference costs.',
  },
  'perplexity': {
    cleanName: 'Perplexity AI',
    shortTagline: 'Where knowledge begins...',
    domain: 'perplexity.ai',
    badges: ['Answer Engine', 'Live Citations', 'Pro Search', 'File Uploads', 'Real-Time Web'],
    summary: 'AI conversational search engine delivering sourced answers with inline academic and live web citations.',
  },
  'claude': {
    cleanName: 'Claude',
    shortTagline: 'Frontier reasoning & Artifacts...',
    domain: 'anthropic.com',
    badges: ['Claude 3.5 Sonnet', 'Interactive Artifacts', '200K Context', 'Code Reasoning', 'Document Analysis'],
    summary: 'Anthropic leading AI assistant recognized for natural prose, deep mathematical logic, codebase engineering, and interactive Artifacts.',
  },
  'groq': {
    cleanName: 'Groq LPU',
    shortTagline: 'Ultra-fast LPU inference at 500+ tps...',
    domain: 'groq.com',
    badges: ['LPU Hardware', 'Sub-100ms Tokens', 'Real-Time Agents', 'Open Source Models', 'Low Latency'],
    summary: 'Deterministic Tensor Streaming Processor architecture delivering instantaneous, high-throughput LLM inference at over 500 tokens per second.',
  },
  'aider': {
    cleanName: 'Aider',
    shortTagline: 'Terminal-first AI pair programming...',
    domain: 'aider.chat',
    badges: ['Terminal CLI', 'Pair Programming', 'Git Integration', 'Multi-File Edits', 'Open Source'],
    summary: 'Terminal-based AI pair programming tool that edits code in your local Git repository with seamless diff inspection.',
  },
  'chatgpt': {
    cleanName: 'ChatGPT',
    shortTagline: 'The global standard in AI reasoning...',
    domain: 'openai.com',
    badges: ['Conversational AI', 'GPT-4o & o1', 'Code Interpreter', 'Multimodal Vision', 'Custom GPTs'],
    summary: 'The benchmark conversational intelligence platform setting industry standards for reasoning, creative drafting, and multi-turn workflows.',
  },
  'superhuman': {
    cleanName: 'Superhuman AI',
    shortTagline: 'Save 4+ hours each week with mail...',
    domain: 'superhuman.com',
    badges: ['Email Automation', 'AI Writer', 'Productivity', 'Smart Inbox', 'Executive Assistant'],
    summary: 'Blazing fast AI email client that drafts contextual replies, triages incoming mail, summarizes lengthy threads, and automates calendar workflows.',
  },
  'cursor': {
    cleanName: 'Cursor',
    shortTagline: 'The AI-first code editor...',
    domain: 'cursor.com',
    badges: ['AI Code Editor', 'Copilot++ Chat', 'Repository Context', 'Bug Fixing', 'Fast Refactor'],
    summary: 'Next-generation code editor built for engineers with deep repository indexing, multi-file diff generation, and agentic debugging.',
  },
  'suno': {
    cleanName: 'Suno',
    shortTagline: 'Full songs in seconds...',
    domain: 'suno.com',
    badges: ['Music Generation', 'Vocals & Lyrics', 'Multi-Genre Audio', 'Full Songs', 'Audio AI'],
    summary: 'Create full radio-ready songs complete with vocals, instrumentals, and custom lyrics from simple natural language prompts.',
  },
  'runway': {
    cleanName: 'Runway Gen-3',
    shortTagline: 'Cinematic video generation...',
    domain: 'runwayml.com',
    badges: ['Gen-3 Alpha', 'Video Synthesis', 'Camera Control', 'Motion Brush', 'Visual FX'],
    summary: 'Pioneering frontier visual AI platform translating text, images, and video into cinematic, high-fidelity video sequences.',
  },
  'ideogram': {
    cleanName: 'Ideogram',
    shortTagline: 'Typography & Graphic Design...',
    domain: 'ideogram.ai',
    badges: ['Typography AI', 'Image Generation', 'Graphic Design', 'Poster Creator', 'Photorealism'],
    summary: 'Industry-leading visual generation engine famous for flawless lettering, accurate text rendering, and stylized graphic design compositions.',
  },
  'midjourney': {
    cleanName: 'Midjourney',
    shortTagline: 'Photorealistic image generation...',
    domain: 'midjourney.com',
    badges: ['Photorealism', 'v6 Engine', 'Stylized Art', 'Web Interface', 'Concept Design'],
    summary: 'The world standard in generative text-to-image synthesis, famous for cinematic lighting, nuanced textures, and visual artistry.',
  },
  'respeecher': {
    cleanName: 'Respeecher',
    shortTagline: 'Emmy-winning voice transformation...',
    domain: 'respeecher.com',
    badges: ['Voice Cloning', 'Audio Synthesis', 'Speech-to-Speech', 'Film & Gaming', 'Audio AI'],
    summary: 'Emmy-winning voice synthesis engine that matches subtle vocal nuances, emotional inflection, and natural acoustic timbre.',
  },
  'synthesia': {
    cleanName: 'Synthesia',
    shortTagline: 'AI video & avatar platform for business...',
    domain: 'synthesia.io',
    badges: ['AI Avatars', 'Text to Video', 'Voice Cloning', 'Localization', 'Video Editing'],
    summary: 'Turn text and documents into realistic corporate video presentations with studio-grade expressive avatars in over 140 languages.',
  },
  'fireworks': {
    cleanName: 'Fireworks AI',
    shortTagline: 'Fastest production model inference...',
    domain: 'fireworks.ai',
    badges: ['Model Inference', 'Fast LLM Gateway', 'Function Calling', 'Open Weights', 'Compound AI'],
    summary: 'Fast production inference platform serving open-weights LLMs, vision models, and fine-tuned architectures.',
  },
  'together': {
    cleanName: 'Together AI',
    shortTagline: 'Cloud platform for open-source AI...',
    domain: 'together.ai',
    badges: ['GPU Cluster', 'Open Source LLMs', 'RedPajama', 'Custom Fine-Tuning', 'Fast Inference'],
    summary: 'Leading cloud platform for developers to train, fine-tune, and run open-source generative AI models.',
  },
  'weaviate': {
    cleanName: 'Weaviate',
    shortTagline: 'Cloud-native vector database...',
    domain: 'weaviate.io',
    badges: ['Hybrid Search', 'Vector Database', 'Open Source', 'GraphQL API', 'Modular Embeddings'],
    summary: 'Cloud-native vector database combining keyword search with vector similarity for fast RAG applications.',
  },
  'pinecone': {
    cleanName: 'Pinecone',
    shortTagline: 'Serverless vector database for AI...',
    domain: 'pinecone.io',
    badges: ['Vector Search', 'Serverless DB', 'Semantic Search', 'Multimodal RAG', 'Low Latency'],
    summary: 'The managed vector database for high-performance AI applications, offering serverless index scaling and sub-50ms search.',
  },
  'cartesia': {
    cleanName: 'Cartesia',
    shortTagline: 'Ultra-low latency streaming voice...',
    domain: 'cartesia.ai',
    badges: ['Sonic Voice Engine', 'Sub-150ms Audio', 'Streaming Speech', 'Voice Agent SDK', 'Lifelike TTS'],
    summary: 'Next-generation generative voice infrastructure providing ultra-low-latency, expressive streaming speech.',
  },
  'chroma': {
    cleanName: 'Chroma DB',
    shortTagline: 'AI-native open-source embeddings store...',
    domain: 'trychroma.com',
    badges: ['Vector Database', 'Open Source', 'Embeddings Store', 'Python & JS SDK', 'RAG Memory'],
    summary: 'AI-native, open-source vector database designed to make it simple to build LLM apps by providing plug-and-play semantic retrieval.',
  },
  'llamaindex': {
    cleanName: 'LlamaIndex',
    shortTagline: 'Data framework for LLM applications...',
    domain: 'llamaindex.ai',
    badges: ['Data Framework', 'RAG Pipelines', 'Context Augmentation', 'Document Loaders', 'Evaluation'],
    summary: 'The leading data framework for connecting custom enterprise data sources and private documents directly to LLMs.',
  },
};

export default function Top50Card({
  rank,
  name,
  slug,
  tagline,
  description,
  pricingType = 'Freemium',
  category,
  tags = [],
  websiteUrl,
}: Top50CardProps) {
  // 1. Fuzzy match against verified directory
  const searchKey = ((name || '') + ' ' + (slug || '')).toLowerCase();
  let meta: BrandEntry | null = null;
  for (const [key, val] of Object.entries(TOP_50_DIRECTORY)) {
    if (searchKey.includes(key)) {
      meta = val;
      break;
    }
  }

  const displayName = meta ? meta.cleanName : name;
  const shortTagline = meta ? meta.shortTagline : (tagline || 'Empirical AI platform...');

  // 2. Resolve domain cleanly, never falling back to broken sub-slugs
  let domain = meta ? meta.domain : '';
  if (!domain && websiteUrl && !websiteUrl.includes('topai-tools.org') && !websiteUrl.startsWith('/')) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      const host = parsed.hostname.replace(/^www\./, '');
      if (host && !host.includes('topai-tools.org')) domain = host;
    } catch {}
  }
  if (!domain) {
    // Extract base brand token (e.g. 'deepgram-nova-2-enterprise-1' -> 'deepgram.com')
    const cleanBrand = (slug || name || 'ai').toLowerCase().split('-')[0].replace(/[^a-z0-9]/g, '');
    domain = (cleanBrand || 'ai') + '.com';
  }

  // Favicon endpoint: DDG + Google S2 with fallback
  const faviconUrl = 'https://icons.duckduckgo.com/ip3/' + domain + '.ico';
  const googleFaviconUrl = 'https://www.google.com/s2/favicons?domain=' + domain + '&sz=128';

  const displayBadges = (meta && meta.badges.length > 0)
    ? meta.badges
    : (tags && tags.length >= 3 ? tags.slice(0, 5) : [category || 'Top AI', 'Generative AI', 'Workflow Automation', 'Productivity', 'Cloud API']);

  const displayDescription = meta ? meta.summary : (description || 'Benchmarked top-tier artificial intelligence platform offering industry-leading throughput, verified ratings, and low latency inference.');

  const formattedRank = rank < 10 ? '0' + rank : String(rank);

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-200 p-4 font-sans text-slate-800">
      <div className="space-y-3.5">
        
        {/* Top Dark Squircle Preview matching Screenshot 140 */}
        <div className="relative aspect-[4/3] w-full rounded-xl bg-[#090d16] border border-slate-800 p-3.5 flex flex-col justify-between items-center text-center overflow-hidden shadow-inner">
          {/* Rank Number in top-left */}
          <div className="w-full flex justify-start">
            <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">
              {formattedRank}
            </span>
          </div>

          {/* Centered Logo Icon with automatic fallback */}
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 p-2 flex items-center justify-center backdrop-blur-md shadow-md">
            <img
              src={faviconUrl}
              alt={displayName + ' logo'}
              className="w-9 h-9 object-contain rounded-lg"
              loading="lazy"
              onError={(e) => {
                // If DuckDuckGo fails, try Google Favicon
                if (e.currentTarget.src !== googleFaviconUrl) {
                  e.currentTarget.src = googleFaviconUrl;
                } else {
                  // If both fail, render a crisp monogram badge
                  e.currentTarget.src = 'https://placehold.co/128x128/0f172a/38bdf8?text=' + encodeURIComponent(displayName.slice(0, 2).toUpperCase());
                }
              }}
            />
          </div>

          {/* Heading & Tagline */}
          <div className="space-y-0.5 w-full px-1">
            <h4 className="text-base font-extrabold text-white tracking-tight truncate">
              {displayName}
            </h4>
            <p className="text-[11px] text-slate-400 truncate">
              {shortTagline}
            </p>
          </div>
        </div>

        {/* Title row with bold text and pricing badge */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <h3 className="font-extrabold text-[17px] text-[#1e293b] tracking-tight truncate">
            {displayName}
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-slate-300 bg-slate-50 text-slate-600 tracking-wider shrink-0 uppercase">
            {pricingType || 'Freemium'}
          </span>
        </div>

        {/* 4 to 5 Key Quality Badges (Deep Teal) */}
        <div className="flex flex-wrap gap-1.5 min-h-[54px] content-start">
          {displayBadges.map((badge, idx) => (
            <span
              key={idx}
              className="text-[11px] font-bold px-2.5 py-1 rounded-[6px] bg-[#1d7d8e] text-white tracking-tight leading-none shadow-xs"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Concise Description */}
        <p className="text-[12px] text-[#475569] line-clamp-4 leading-relaxed font-normal">
          {displayDescription}
        </p>
      </div>

      {/* Vibrant Magenta Details Button */}
      <div className="pt-3.5 mt-auto">
        <Link
          href={'/tools/' + slug}
          className="w-full block py-2.5 px-4 text-center text-[13.5px] font-bold text-white bg-[#d60087] hover:bg-[#b80074] active:scale-[0.98] rounded-lg transition-colors shadow-sm tracking-wide"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
