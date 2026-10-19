'use client';
import { useState } from 'react';
import Link from 'next/link';

interface NewLaunchCardProps {
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  pricingType?: string;
  category?: string;
  tags?: string[];
  imageUrl?: string;
  websiteUrl?: string;
}

// Master brand directory for accurate screenshots, clean names, and 4-5 quality badges
const TOOL_METADATA: Record<string, { domain: string; cleanName: string; badges: string[]; summary: string }> = {
  'superhuman': {
    domain: 'superhuman.com',
    cleanName: 'Superhuman AI',
    badges: ['Email Automation', 'AI Writer', 'Productivity', 'Smart Inbox', 'Executive Assistant'],
    summary: 'Blazing fast AI email client that drafts contextual replies, triages incoming mail, summarizes lengthy threads, and automates calendar workflows.',
  },
  'exa': {
    domain: 'exa.ai',
    cleanName: 'Exa AI',
    badges: ['Neural Search', 'Web Embeddings', 'AI Agents', 'Data Extraction', 'API Gateway'],
    summary: 'Search engine designed from scratch for LLMs and autonomous agents to retrieve live, clean, and semantically filtered web knowledge.',
  },
  'cohere': {
    domain: 'cohere.com',
    cleanName: 'Cohere',
    badges: ['Enterprise LLMs', 'Command R+', 'Multilingual RAG', 'Fine-Tuning', 'Embeddings'],
    summary: 'Scalable frontier enterprise language models optimized for complex multi-step reasoning, private cloud deployments, and multilingual search.',
  },
  'synthesia': {
    domain: 'synthesia.io',
    cleanName: 'Synthesia',
    badges: ['AI Avatars', 'Text to Video', 'Voice Cloning', 'Localization', 'Video Editing'],
    summary: 'Turn text and documents into realistic corporate video presentations with studio-grade expressive avatars in over 140 languages.',
  },
  'respeecher': {
    domain: 'respeecher.com',
    cleanName: 'Respeecher',
    badges: ['Voice Cloning', 'Audio Synthesis', 'Speech-to-Speech', 'Film & Gaming', 'Audio AI'],
    summary: 'Emmy-winning voice synthesis engine that matches subtle vocal nuances, emotional inflection, and natural acoustic timbre.',
  },
  'tavily': {
    domain: 'tavily.com',
    cleanName: 'Tavily Search',
    badges: ['Agent Search', 'Real-Time Web', 'RAG Pipelines', 'Fact Verification', 'Developer API'],
    summary: 'Search and information retrieval engine built specifically for autonomous agents, returning clean markdown and cited facts without web clutter.',
  },
  'recraft': {
    domain: 'recraft.ai',
    cleanName: 'Recraft',
    badges: ['Vector Graphics', 'Icon Sets', '3D Illustrations', 'Brand Design', 'Brand Consistency'],
    summary: 'AI design platform that generates clean, fully editable SVG vectors, 3D brand assets, and custom icon collections with consistent visual styles.',
  },
  'magnific': {
    domain: 'magnific.ai',
    cleanName: 'Magnific',
    badges: ['Detail Enhancement', '4K Upscaling', 'Texture Synthesis', 'Photoshop Plugin', 'Creative Re-render'],
    summary: 'High-fidelity image upscaler and relighting engine that hallucinates micro-details, textures, and crisp resolutions into low-res inputs.',
  },
  'ideogram': {
    domain: 'ideogram.ai',
    cleanName: 'Ideogram',
    badges: ['Typography AI', 'Image Generation', 'Graphic Design', 'Poster Creator', 'Photorealism'],
    summary: 'Industry-leading visual generation engine famous for flawless lettering, accurate text rendering, and stylized graphic design compositions.',
  },
  'chroma': {
    domain: 'trychroma.com',
    cleanName: 'Chroma DB',
    badges: ['Vector Database', 'Open Source', 'Embeddings Store', 'Python & JS SDK', 'RAG Memory'],
    summary: 'AI-native, open-source vector database designed to make it simple to build LLM apps by providing plug-and-play semantic retrieval.',
  },
  'deepgram': {
    domain: 'deepgram.com',
    cleanName: 'Deepgram',
    badges: ['Speech-to-Text', 'Nova-2 Model', 'Real-Time Audio', 'Voice Agent API', 'Low Latency'],
    summary: 'Lightning-fast voice AI platform delivering state-of-the-art automatic speech recognition, audio intelligence, and text-to-speech APIs.',
  },
  'pinecone': {
    domain: 'pinecone.io',
    cleanName: 'Pinecone',
    badges: ['Vector Search', 'Serverless DB', 'Semantic Search', 'Multimodal RAG', 'Low Latency'],
    summary: 'The managed vector database for high-performance AI applications, offering serverless index scaling and sub-50ms similarity search.',
  },
  'playht': {
    domain: 'playht.app',
    cleanName: 'PlayHT',
    badges: ['Voice Generator', 'Conversational AI', 'Sub-200ms Latency', 'Voice Cloning', 'Audiobooks'],
    summary: 'State-of-the-art voice generation platform delivering ultra-realistic, low-latency conversational speech for agents, apps, and creators.',
  },
  'play-ht': {
    domain: 'playht.app',
    cleanName: 'PlayHT',
    badges: ['Voice Generator', 'Conversational AI', 'Sub-200ms Latency', 'Voice Cloning', 'Audiobooks'],
    summary: 'State-of-the-art voice generation platform delivering ultra-realistic, low-latency conversational speech for agents, apps, and creators.',
  },
  'cartesia': {
    domain: 'cartesia.ai',
    cleanName: 'Cartesia',
    badges: ['Sonic Voice Engine', 'Sub-150ms Audio', 'Streaming Speech', 'Voice Agent SDK', 'Lifelike TTS'],
    summary: 'Next-generation generative voice infrastructure providing ultra-low-latency, expressive streaming speech for interactive voice assistants.',
  },
  'rephrase': {
    domain: 'rephrase.ai',
    cleanName: 'Rephrase.ai',
    badges: ['Hyper-Personalized', 'Video Generation', 'Digital Avatars', 'Enterprise Sales', 'Marketing AI'],
    summary: 'AI-powered studio creating personalized video campaigns at scale with photo-realistic digital presenters from simple text prompts.',
  },
  'weaviate': {
    domain: 'weaviate.io',
    cleanName: 'Weaviate',
    badges: ['Hybrid Search', 'Vector Database', 'Open Source', 'GraphQL API', 'Modular Embeddings'],
    summary: 'Cloud-native vector database storing both objects and vectors, combining keyword search with vector similarity for fast RAG applications.',
  },
  'leonardo': {
    domain: 'leonardo.ai',
    cleanName: 'Leonardo.Ai',
    badges: ['Game Asset Studio', 'Character Design', 'Canvas Editor', 'Style Tuning', 'Prompt Magic'],
    summary: 'Creative suite utilizing generative AI to produce production-ready visual assets, concept art, and textured 3D game models.',
  },
  'fireworks': {
    domain: 'fireworks.ai',
    cleanName: 'Fireworks AI',
    badges: ['Model Inference', 'Fast LLM Gateway', 'Function Calling', 'Open Weights', 'Compound AI'],
    summary: 'Fast production inference platform serving open-weights LLMs, vision models, and fine-tuned architectures with sub-100ms first-token latency.',
  },
  'together': {
    domain: 'together.ai',
    cleanName: 'Together AI',
    badges: ['GPU Cluster', 'Open Source LLMs', 'RedPajama', 'Custom Fine-Tuning', 'Fast Inference'],
    summary: 'Leading cloud platform for developers and researchers to train, fine-tune, and run state-of-the-art open-source generative AI models.',
  },
  'semantic': {
    domain: 'microsoft.com/en-us/semantic-kernel',
    cleanName: 'Semantic Kernel',
    badges: ['Enterprise SDK', 'Microsoft Cloud', 'Agent Orchestration', 'Memory Connectors', 'C# & Python'],
    summary: 'Lightweight enterprise SDK from Microsoft that integrates LLMs with conventional programming languages to build complex AI agents.',
  },
  'llamaindex': {
    domain: 'llamaindex.ai',
    cleanName: 'LlamaIndex',
    badges: ['Data Framework', 'RAG Pipelines', 'Context Augmentation', 'Document Loaders', 'Evaluation'],
    summary: 'The leading data framework for connecting custom enterprise data sources and private documents directly to LLMs for robust RAG.',
  },
  'qdrant': {
    domain: 'qdrant.tech',
    cleanName: 'Qdrant',
    badges: ['Vector Database', 'High Throughput', 'Hybrid Search', 'Cloud Infrastructure', 'Payload Filtering'],
    summary: 'Production-ready vector similarity engine engineered in Rust, built for large-scale embeddings, multimodal RAG, and deep semantic discovery.',
  },
  'descript': {
    domain: 'descript.com',
    cleanName: 'Descript',
    badges: ['Podcast Editing', 'Text-Based Video', 'Voice Clone Overdub', 'Studio Sound', 'Screen Recorder'],
    summary: 'All-in-one video and podcast editor that makes editing audio as simple as editing a text document, with automated voice cloning.',
  },
  'langgraph': {
    domain: 'langchain.com',
    cleanName: 'LangGraph',
    badges: ['Multi-Agent', 'Stateful Cycles', 'Human-in-the-Loop', 'Orchestration', 'SDK'],
    summary: 'Cyclic graph-based orchestration framework for developing complex, fault-tolerant multi-actor autonomous agent systems.',
  },
  'crewai': {
    domain: 'crewai.com',
    cleanName: 'CrewAI',
    badges: ['Role-Based Agents', 'Autonomous Workflows', 'Task Delegation', 'Python SDK', 'Multi-Agent'],
    summary: 'Leading open-source framework for orchestrating role-playing, autonomous AI agents to collaborate on complex problem solving.',
  },
  'suno': {
    domain: 'suno.com',
    cleanName: 'Suno',
    badges: ['Music Generation', 'Vocals & Lyrics', 'Multi-Genre Audio', 'Full Songs', 'Audio AI'],
    summary: 'Transform text prompts into complete radio-quality musical tracks with natural singing vocals and rich instrumentals.',
  },
  'canva': {
    domain: 'canva.com',
    cleanName: 'Canva Magic Studio',
    badges: ['Magic Design', 'Graphic Design', 'Social Media Kits', 'AI Presentation', 'Generative Fill'],
    summary: 'Intuitive visual communication platform supercharged with AI design tools for fast creation of graphics, decks, and marketing videos.',
  },
  'runway': {
    domain: 'runwayml.com',
    cleanName: 'Runway Gen-3',
    badges: ['Gen-3 Alpha', 'Video Synthesis', 'Camera Control', 'Motion Brush', 'Visual FX'],
    summary: 'Pioneering frontier visual AI platform that translates text, images, and video into cinematic, high-fidelity video sequences.',
  },
  'pika': {
    domain: 'pika.art',
    cleanName: 'Pika',
    badges: ['Pikaffects', 'Video Generation', 'Character Animation', 'Sound FX', 'Creative Video'],
    summary: 'Idea-to-video platform that makes it effortless to bring stories to life with cinematic motion control and synchronized audio.',
  },
  'krea': {
    domain: 'krea.ai',
    cleanName: 'Krea AI',
    badges: ['Real-Time Canvas', 'Image Upscaling', 'Visual Generation', 'Video FX', 'Creative Suite'],
    summary: 'Instantaneous generative canvas that renders high-definition art and upscale textures as quickly as you sketch or prompt.',
  },
  'cursor': {
    domain: 'cursor.com',
    cleanName: 'Cursor',
    badges: ['AI Code Editor', 'Copilot++ Chat', 'Repository Context', 'Bug Fixing', 'Fast Refactor'],
    summary: 'The AI-first code editor built on VS Code, engineered from the ground up for deep codebase indexing and intelligent auto-completions.',
  },
  'v0': {
    domain: 'v0.dev',
    cleanName: 'v0.dev',
    badges: ['Generative UI', 'Next.js & Tailwind', 'React Components', 'Component Library', 'Shadcn UI'],
    summary: 'Generative user-interface system by Vercel that converts natural language design prompts into clean, production-ready React code.',
  },
  'bolt': {
    domain: 'bolt.new',
    cleanName: 'Bolt.new',
    badges: ['Full-Stack Browser', 'Node.js Sandbox', 'One-Click Deploy', 'WebContainers', 'Code Generation'],
    summary: 'In-browser development sandbox that prompts, builds, runs, and deploys full-stack web applications straight from your browser.',
  },
  'chatgpt': {
    domain: 'chatgpt.com',
    cleanName: 'ChatGPT',
    badges: ['GPT-4o & o1', 'Conversational AI', 'Code Interpreter', 'Multimodal Vision', 'Custom GPTs'],
    summary: 'OpenAI landmark conversational intelligence platform, setting the benchmark for general reasoning, coding, and multi-turn workflows.',
  },
  'claude': {
    domain: 'claude.ai',
    cleanName: 'Claude',
    badges: ['Claude 3.5 Sonnet', 'Artifacts UI', '200K Context', 'Code Reasoning', 'Document Analysis'],
    summary: 'Next-generation AI assistant built by Anthropic, renowned for human-like prose, deep mathematical logic, and interactive Artifacts.',
  },
  'midjourney': {
    domain: 'midjourney.com',
    cleanName: 'Midjourney',
    badges: ['Photorealism', 'v6 Engine', 'Stylized Art', 'Web Interface', 'Concept Design'],
    summary: 'The gold standard in text-to-image synthesis, recognized worldwide for breathtaking cinematic lighting, texture, and visual fidelity.',
  },
  'deepseek': {
    domain: 'chat.deepseek.com',
    cleanName: 'DeepSeek',
    badges: ['DeepSeek R1', 'Open Architecture', 'Cost-Effective', 'Code Intelligence', 'Reasoning Benchmarks'],
    summary: 'High-performance open-weights reasoning model matching frontier proprietary benchmarks at a fraction of standard API inference costs.',
  },
  'huggingface': {
    domain: 'huggingface.co',
    cleanName: 'Hugging Face',
    badges: ['Open Source Hub', 'Model Repository', 'Spaces Apps', 'Transformers Library', 'Community Hub'],
    summary: 'The central platform where the global machine learning community collaborates on models, datasets, open weights, and web demos.',
  },
};

export default function NewLaunchCard({
  name,
  slug,
  tagline,
  description,
  pricingType = 'Freemium',
  category,
  tags = [],
  imageUrl,
  websiteUrl,
}: NewLaunchCardProps) {
  const [imgError, setImgError] = useState(false);

  // Match against tool metadata
  const searchKey = (name + ' ' + slug).toLowerCase();
  let matchedMeta: { domain: string; cleanName: string; badges: string[]; summary: string } | null = null;
  for (const [key, val] of Object.entries(TOOL_METADATA)) {
    if (searchKey.includes(key)) {
      matchedMeta = val;
      break;
    }
  }

  // 1. Resolve Display Name
  const displayName = matchedMeta ? matchedMeta.cleanName : name;

  // 2. Resolve Domain for live UI snapshot
  let domain = matchedMeta ? matchedMeta.domain : '';
  if (!domain && websiteUrl && !websiteUrl.includes('topai-tools.org') && !websiteUrl.startsWith('/')) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      const host = parsed.hostname.replace(/^www\./, '');
      if (host && !host.includes('topai-tools.org')) {
        domain = host;
      }
    } catch {}
  }
  if (!domain) {
    domain = (slug || 'ai').toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
  }

  const previewBanner = imageUrl || ('https://image.thum.io/get/width/600/crop/600/noanimate/https://' + domain);

  // 3. Resolve 4-5 Quality / Feature Badges
  let displayBadges: string[] = [];
  if (matchedMeta && matchedMeta.badges.length > 0) {
    displayBadges = matchedMeta.badges;
  } else if (tags && tags.length >= 3) {
    displayBadges = tags.slice(0, 4);
  } else {
    displayBadges = [
      category || 'AI Innovation',
      'Generative AI',
      'API Integration',
      'Workflow Automation',
    ];
  }

  // 4. Resolve Description
  const displayDescription = matchedMeta
    ? matchedMeta.summary
    : (description || tagline || 'Empirically evaluated AI platform offering real-time model throughput, verified benchmarks, and low latency inference.');

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-200 p-4 font-sans text-slate-800">
      <div className="space-y-3.5">
        {/* Square App Screenshot / Feature Mockup */}
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60 shadow-inner flex items-center justify-center">
          {!imgError ? (
            <img
              src={previewBanner}
              alt={displayName + ' interface preview'}
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#0c1427] to-[#070b14] text-white text-center">
              <span className="text-3xl font-black text-cyan-400 mb-1">
                {displayName.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-xs font-semibold text-slate-300 truncate max-w-[140px]">
                {displayName}
              </span>
            </div>
          )}
        </div>

        {/* Title row with bold text and pricing badge */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <h3 className="font-extrabold text-[19px] text-[#222a36] tracking-tight truncate">
            {displayName}
          </h3>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded border border-slate-300/80 bg-slate-50 text-slate-600 tracking-wide shrink-0">
            {pricingType || 'Freemium'}
          </span>
        </div>

        {/* 4 to 5 Key Quality Badges (Deep Teal) */}
        <div className="flex flex-wrap gap-1.5 min-h-[58px] content-start">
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
        <p className="text-[12.5px] text-[#556172] line-clamp-4 leading-relaxed font-normal">
          {displayDescription}
        </p>
      </div>

      {/* Vibrant Magenta Details Button */}
      <div className="pt-4 mt-auto">
        <Link
          href={'/tools/' + slug}
          className="w-full block py-2.5 px-4 text-center text-[14px] font-bold text-white bg-[#d60087] hover:bg-[#b80074] active:scale-[0.98] rounded-lg transition-colors shadow-sm tracking-wide"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
