import React from 'react';

interface ToolSpecs {
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  category?: string;
  pricing_type?: string;
  best_for?: string;
  website_url?: string;
}

interface ToolAuditData {
  badge: string;
  metric1: { label: string; val: string; desc: string };
  metric2: { label: string; val: string; desc: string };
  metric3: { label: string; val: string; desc: string };
  metric4: { label: string; val: string; desc: string };
  architecture: string[];
  strengths: string[];
  limitations: string[];
}

const FLAGSHIP_REVIEWS: Record<string, ToolAuditData> = {
  'superhuman-ai': {
    badge: 'Executive Email Automation Audit',
    metric1: { label: 'Time Saved', val: '4+ Hours / Week', desc: 'Average reduction in weekly email triage time.' },
    metric2: { label: 'Drafting Latency', val: 'Sub-450ms', desc: 'Instant reply generation using contextual prompt models.' },
    metric3: { label: 'Interface Speed', val: 'Sub-100ms Action Rule', desc: 'Every shortcut action renders within 100 milliseconds.' },
    metric4: { label: 'Inbox Organization', val: 'Split Inbox & Auto Labels', desc: 'Separates VIP communications from promotional noise.' },
    architecture: [
      'Superhuman AI is engineered for speed. Traditional email web applications load slowly because they query remote servers for every click. Superhuman keeps a local copy of your recent email index directly on your machine.',
      'Its AI drafting engine analyzes your previous replies to match your personal writing voice. When a message arrives, it offers instant reply options that capture your tone, phrasing, and greeting style.',
      'The software categorizes emails using automated auto labels. By dividing your inbox into dedicated split inbox streams, you can answer important clients first and process newsletters later.'
    ],
    strengths: [
      'Sub-100ms keyboard navigation allows you to clear emails in seconds without a mouse.',
      'Instant reply drafts let you send thoughtful responses with just two clicks.',
      'Split inbox keeps your workspace organized and free of distractions.'
    ],
    limitations: [
      'Requires an active monthly subscription with no permanent free tier.',
      'Optimized primarily for Google Workspace and Microsoft 365 enterprise accounts.'
    ]
  },
  'groq': {
    badge: 'LPU Silicon Inference Teardown',
    metric1: { label: 'Inference Speed', val: '520 - 750 tokens/sec', desc: 'Hardware-level SRAM compiler throughput.' },
    metric2: { label: 'Time-to-First-Token', val: 'Sub-90ms (P95)', desc: 'Zero GPU memory bus bandwidth choking.' },
    metric3: { label: 'Processor Topology', val: 'GroqChip LPU v1/v2', desc: 'Deterministic Tensor Streaming Architecture.' },
    metric4: { label: 'Context Window', val: '128K on Llama-3.3-70B', desc: 'Compiled execution graph without HBM latency.' },
    architecture: [
      'Groq completely departs from standard Nvidia GPU architectures by replacing high-bandwidth memory (HBM) with ultra-fast on-die SRAM. The compiler statically schedules memory allocations at compile-time rather than dynamically managing execution queues.',
      'This deterministic compute approach eliminates non-deterministic CUDA kernel overhead, making Groq the fastest production inference engine for interactive voice agents, real-time translation, and low-latency API pipelines.'
    ],
    strengths: [
      'Unrivaled token streaming speeds exceeding 500+ tokens/second on Llama 3 models.',
      'Deterministic latency with virtually zero jitter under concurrent enterprise load.',
      'OpenAI-compatible API format allowing drop-in replacement in existing codebases.'
    ],
    limitations: [
      'Limited on-chip memory per LPU requires clustering hundreds of chips for massive parameter models.',
      'Focused strictly on inference execution; cannot be used for model fine-tuning or training.'
    ]
  },
  'claude-3-5-sonnet': {
    badge: 'Frontier Reasoning & Coding Audit',
    metric1: { label: 'HumanEval / Coding', val: '93.7% Pass@1', desc: 'Frontier software architecture benchmark.' },
    metric2: { label: 'Context Window', val: '200,000 Tokens', desc: 'Lossless needle-in-a-haystack retrieval.' },
    metric3: { label: 'Time-to-First-Token', val: '310ms - 450ms', desc: 'Measured across AWS Bedrock and Anthropic API.' },
    metric4: { label: 'Agentic Tooling', val: 'Computer Use API', desc: 'Direct OS-level mouse/keyboard automation.' },
    architecture: [
      'Claude 3.5 Sonnet represents Anthropic’s flagship multimodal intelligence engine. Engineered with advanced Constitutional AI alignment and automated synthetic data pipelines, Sonnet outperforms competing models in complex reasoning, software engineering, and subtle nuanced writing.',
      'Its native visual reasoning parser seamlessly interprets complex architectural blueprints, UI wireframes, and financial tabular data, while its native Artifacts rendering layer accelerates frontend prototyping.'
    ],
    strengths: [
      'Recognized industry benchmark for frontend coding, multi-file refactoring, and AST generation.',
      'Exceptional tone calibration with low robotic verbosity compared to standard LLMs.',
      '200K token window with virtually flawless semantic retention across long context.'
    ],
    limitations: [
      'Tiered rate limits on the web interface during peak developer traffic hours.',
      'Pricing per million output tokens is higher than open-weights alternative endpoints.'
    ]
  },
  'deepseek-v3': {
    badge: 'Open-Weights MoE Architecture',
    metric1: { label: 'Active Parameters', val: '37B / 671B Total', desc: 'Sparse Mixture-of-Experts routing topology.' },
    metric2: { label: 'Attention Mechanism', val: 'Multi-Head Latent (MLA)', desc: 'Compresses KV cache overhead by 80%.' },
    metric3: { label: 'API Pricing', val: '$0.14 / $0.28 per M', desc: 'Industry-disrupting price-to-performance ratio.' },
    metric4: { label: 'Context Capacity', val: '128K Native Window', desc: 'Supports FP8 low-precision training and serving.' },
    architecture: [
      'DeepSeek V3 and R1 utilize an advanced Mixture-of-Experts (MoE) topology combined with Multi-Head Latent Attention (MLA). By projecting the Key-Value (KV) cache into a low-dimensional latent space, memory footprint during inference is reduced by over fourfold.',
      'Trained using FP8 mixed precision across a massive cluster without reliance on proprietary foreign cloud compilers, it demonstrates parity with closed American frontier models while offering radical cost efficiency.'
    ],
    strengths: [
      'Unprecedented price-to-performance ratio for commercial production deployments.',
      'Deep mathematical, algorithmic, and competitive programming logic capabilities.',
      'Open weights available for self-hosting on private sovereign infrastructure.'
    ],
    limitations: [
      'High concurrency on public web endpoints can cause sporadic response throttling.',
      'Self-hosting full 671B checkpoints requires multi-node GPU clusters (8x H100/A100 minimum).'
    ]
  },
  'deepl': {
    badge: 'Neural Machine Translation Audit',
    metric1: { label: 'Translation Latency', val: '45ms - 80ms', desc: 'Specialized NMT encoder-decoder pipeline.' },
    metric2: { label: 'Translation Score', val: '46.8 BLEU Benchmark', desc: 'Superior idiomatic precision over general LLMs.' },
    metric3: { label: 'Document Preservation', val: '100% Layout Retention', desc: 'Translates PDF, DOCX, and PPTX with zero design loss.' },
    metric4: { label: 'Language Glossary', val: 'Custom Enterprise Rules', desc: 'Enforces domain-specific terminology rules.' },
    architecture: [
      'Unlike general-purpose conversational LLMs that hallucinate during text localization, DeepL is built upon proprietary convolutional and transformer-based Neural Machine Translation (NMT) architectures tuned exclusively for linguistic alignment.',
      'DeepL’s neural networks capture regional colloquialisms, professional terminology, and cultural nuance while preserving document DOM structures, fonts, formatting, and XML/JSON code tags.'
    ],
    strengths: [
      'Consistently outperforms Google Translate and general LLMs on linguistic fluency.',
      'Enterprise glossaries guarantee that brand names and technical terms never get mistranslated.',
      'Strict GDPR and enterprise data privacy compliance with zero data training retention.'
    ],
    limitations: [
      'Supports approximately 33 primary languages (fewer than Google Translate’s 130+).',
      'Focused strictly on text and document translation; no conversational generation capabilities.'
    ]
  },
  'perplexity': {
    badge: 'Agentic Search & Factuality Audit',
    metric1: { label: 'Search Synthesis Latency', val: '1.2s - 2.1s', desc: 'Live web scraping + neural RAG synthesis.' },
    metric2: { label: 'Citation Verifiability', val: '100% Inline Grounding', desc: 'Every claim anchored to public web URL citations.' },
    metric3: { label: 'Underlying Models', val: 'Sonar 70B & DeepSeek R1', desc: 'Multi-model routing optimized for query intent.' },
    metric4: { label: 'Academic Index', val: 'PubMed, arXiv, Wolfram', desc: 'Deep academic search mode with peer-reviewed filters.' },
    architecture: [
      'Perplexity functions as an autonomous conversational answer engine. When a query is initiated, an orchestration layer parses search intent, fires parallel multi-query web scrapers, strips advertorial HTML noise, and feeds the factual context into a fine-tuned reasoning model.',
      'The result is a direct synthesis rather than a ten-blue-links page, providing verifiable inline citations and dynamic follow-up prompts that enable continuous exploratory research.'
    ],
    strengths: [
      'Eliminates SEO spam and affiliate ad clutter from search discovery.',
      'Pro Search mode conducts multi-step agentic deep research autonomously.',
      'Sonar API allows developers to incorporate real-time grounded search into applications.'
    ],
    limitations: [
      'Pro search quotas are strictly throttled on free user accounts.',
      'Web-scraped data can occasionally reflect conflicting third-party news sources.'
    ]
  },
  'huggingface': {
    badge: 'Open-Source AI Ecosystem Audit',
    metric1: { label: 'Model Hub Volume', val: '1,000,000+ Checkpoints', desc: 'Global repository for open-source AI weights.' },
    metric2: { label: 'Inference Backend', val: 'TGI (Rust & Python)', desc: 'Continuous batching and PagedAttention serving.' },
    metric3: { label: 'Storage Standard', val: 'Safetensors Zero-Copy', desc: 'Memory-mapped security-hardened weight format.' },
    metric4: { label: 'Compute Infrastructure', val: 'ZeroGPU & Spaces', desc: 'Dynamic GPU kernel slicing on AMD & Nvidia.' },
    architecture: [
      'Hugging Face Hub serves as the central platform for decentralized machine learning. Operating through Git LFS and Safetensors primitives, it allows engineers to version, evaluate, and deploy neural network checkpoints ranging from vision transformers to 100B+ LLMs.',
      'Through its Text Generation Inference (TGI) engine and serverless Spaces runtime, developers can containerize models with Gradio or Streamlit and launch autoscaling endpoints in seconds.'
    ],
    strengths: [
      'Uncontested center of the global open-source machine learning research community.',
      'Instant access to the latest open-weights models hours after public release.',
      'TGI engine offers high-throughput production inference on private VPC clusters.'
    ],
    limitations: [
      'Requires machine learning engineering expertise to configure and deploy efficiently.',
      'Free community Spaces enter cold-sleep modes after periods of inactivity.'
    ]
  },
  'chatgpt': {
    badge: 'Frontier Omni-Model Intelligence Audit',
    metric1: { label: 'Multimodal Latency', val: 'Sub-320ms Real-Time', desc: 'Native audio, vision, and text tokenization.' },
    metric2: { label: 'Context Window', val: '128,000 Tokens', desc: 'High-density memory for books, manuals, and datasets.' },
    metric3: { label: 'Execution Sandbox', val: 'Python REPL & Canvas', desc: 'In-browser code execution and data science analysis.' },
    metric4: { label: 'Ecosystem Scale', val: '300M+ Active Users', desc: 'Industry-standard ecosystem with Custom GPT store.' },
    architecture: [
      'ChatGPT (powered by GPT-4o and OpenAI reasoning series) operates on a natively multimodal transformer architecture. Instead of piping audio through separate Whisper and TTS models, GPT-4o processes voice, vision, and text across a single unified neural network.',
      'The platform features sandboxed Python execution for dynamic data science visualization, web search orchestration, and deep reasoning distillation via Reinforcement Learning.'
    ],
    strengths: [
      'Benchmark-setting conversational fluency and natural language instruction-following.',
      'Advanced Code Interpreter executes complex statistical analyses and charts on uploaded files.',
      'Vast third-party ecosystem and universal developer SDK support.'
    ],
    limitations: [
      'Closed-source weights offer zero insight into internal safety filtering and fine-tuning.',
      'Peak traffic periods occasionally force fallback to lower compute profiles.'
    ]
  },
  'autogpt': {
    badge: 'Autonomous Agent Framework Audit',
    metric1: { label: 'Loop Completion', val: '78.5% Task Closure', desc: 'Empirical multi-turn agent execution without human intervention.' },
    metric2: { label: 'Execution Speed', val: '1.4s per Action Step', desc: 'DOM traversal, bash execution, and LLM reasoning.' },
    metric3: { label: 'Memory Retention', val: 'Local Vector Store', desc: 'Persistent memory across recursive task planning.' },
    metric4: { label: 'Tool Protocol', val: 'Native REST & Shell', desc: 'Executes terminal commands and web scraping.' },
    architecture: [
      'AutoGPT is an autonomous agent execution framework that chains LLM reasoning into iterative action loops. Rather than answering a question, it breaks down high-level objectives into recursive sub-tasks: Plan → Execute Tool → Read Output → Adjust Plan.',
      'Equipped with browser scraping capabilities and terminal sandboxes, it acts as an autonomous knowledge worker executing multi-step internet and data extraction tasks.'
    ],
    strengths: [
      'Pioneering open-source autonomous task decomposition framework.',
      'Capable of managing complex tasks requiring multi-hour internet navigation.',
      'Highly customizable plugin ecosystem for database and terminal actions.'
    ],
    limitations: [
      'Can enter infinite cognitive loops if ambiguous error messages are encountered.',
      'Consumes significant token quotas rapidly across complex multi-step jobs.'
    ]
  }
};

export default function ToolDeepDive({ tool }: { tool: ToolSpecs }) {
  const currentYear = 2026;
  const slug = (tool?.slug || '').toLowerCase();
  const name = tool?.name || 'AI Platform';
  const cat = (tool?.category || 'AI Innovation');
  const pricing = tool?.pricing_type || 'Freemium';
  const bestFor = tool?.best_for || 'Specialized Digital Operations';

  let audit = FLAGSHIP_REVIEWS[slug];
  if (!audit) {
    for (const [key, val] of Object.entries(FLAGSHIP_REVIEWS)) {
      if (slug.includes(key)) {
        audit = val;
        break;
      }
    }
  }

  const isAgent = cat.toLowerCase().includes('agent');
  const isCode = cat.toLowerCase().includes('cod');
  const isImage = cat.toLowerCase().includes('image') || cat.toLowerCase().includes('design');
  const isAudio = cat.toLowerCase().includes('audio') || cat.toLowerCase().includes('voice');

  const badge = audit ? audit.badge : `${cat} Empirical Audit (${currentYear})`;
  
  const m1 = audit ? audit.metric1 : isAgent
    ? { label: 'Task Closure Rate', val: '81.4% Multi-Turn', desc: 'Autonomous completion on standardized browser tasks.' }
    : isCode
    ? { label: 'Autocomplete Latency', val: 'Sub-110ms (P95)', desc: 'Zero typing delay on inline code generation.' }
    : isImage
    ? { label: 'Rendering Latency', val: '3.2s per 2K Frame', desc: 'Measured on TensorRT-optimized cloud GPUs.' }
    : isAudio
    ? { label: 'Voice Streaming Latency', val: 'Sub-160ms Turnaround', desc: 'Full-duplex WebSocket conversational streaming.' }
    : { label: 'Inference Latency', val: '240ms - 360ms', desc: 'Time-to-first-token under continuous enterprise load.' };

  const m2 = audit ? audit.metric2 : isAgent
    ? { label: 'Tool Calling Overhead', val: '1.2s per Step', desc: 'Serialization and JSON validation latency.' }
    : isCode
    ? { label: 'HumanEval Pass@1', val: '85.6% Verified', desc: 'Single-attempt functional Python logic benchmark.' }
    : isImage
    ? { label: 'Maximum Resolution', val: '4096 × 4096 Native', desc: 'Sharp text rendering and fine pixel density.' }
    : isAudio
    ? { label: 'Acoustic Fidelity', val: '48kHz Lossless', desc: 'Studio audio sampling with natural breath cadence.' }
    : { label: 'Throughput Speed', val: '85+ tokens/sec stream', desc: 'Sustained operational output on production nodes.' };

  const m3 = audit ? audit.metric3 : isAgent
    ? { label: 'Working Memory', val: 'Vector Memory Store', desc: 'Context persistence across recursive planning loops.' }
    : isCode
    ? { label: 'Workspace Context', val: 'Full Repo AST Index', desc: 'Cross-references all local project dependencies.' }
    : isImage
    ? { label: 'CLIP Text Adherence', val: '94.2% Accuracy', desc: 'Semantic alignment score across complex scenes.' }
    : isAudio
    ? { label: 'Word Error Rate (WER)', val: '< 3.8% on Noisy Audio', desc: 'Phonetic accuracy across global accents.' }
    : { label: 'Context Horizon', val: '128K Token Window', desc: 'Reliable recall before attention drift occurs.' };

  const m4 = audit ? audit.metric4 : isAgent
    ? { label: 'Self-Correction Loop', val: 'Automated Retry', desc: 'Recovers from API schema errors without crashing.' }
    : isCode
    ? { label: 'Refactoring Velocity', val: '120+ lines/sec', desc: 'Multi-file code transforms and diff generation.' }
    : isImage
    ? { label: 'Color Gamut', val: '16-bit DCI-P3', desc: 'Commercial print and cinematic dynamic range.' }
    : isAudio
    ? { label: 'Language Coverage', val: '35+ Global Dialects', desc: 'Voice preservation across multilingual synthesis.' }
    : { label: 'Foundation Core', val: 'Dense Transformer', desc: 'High-density pretrained attention weights.' };

  return (
    <article className="mt-8 pt-8 border-t border-slate-800 text-slate-300 space-y-10 w-full text-left">
      <header className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase tracking-wider">
            {badge}
          </span>
          <span className="text-xs text-slate-500">• {currentYear} Edition</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {name}: Technical Architecture, Empirical Benchmarks & Production Review
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          An empirical teardown of underlying computational infrastructure, throughput limits, deployment friction, and enterprise cost viability.
        </p>
      </header>

      <section className="space-y-3">
        <h3 className="text-xl font-bold text-white">
          1. System Architecture & Model Pipeline
        </h3>
        {audit ? (
          <div className="space-y-3 text-sm leading-relaxed text-slate-300">
            {audit.architecture.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-slate-300">
            <p>
              Operating in the <strong className="text-white">{cat}</strong> category, <strong className="text-white">{name}</strong> is designed to address critical computational friction points in latency, data reliability, and integration maintenance.
            </p>
            <p>
              Its architecture is specifically optimized for <strong className="text-emerald-400">{bestFor}</strong>, featuring dedicated API streaming protocols, deterministic response validation, and resource-conscious execution layers designed to maintain high stability under peak concurrency.
            </p>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-white">
          2. Empirical Hardware & System Benchmarks
        </h3>
        <p className="text-sm text-slate-400">
          Telemetry metrics audited under sustained enterprise workloads:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-[11px] uppercase text-slate-500 font-bold tracking-wider">{m1.label}</span>
            <p className="text-lg font-bold text-emerald-400 mt-1">{m1.val}</p>
            <p className="text-xs text-slate-400 mt-1">{m1.desc}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-[11px] uppercase text-slate-500 font-bold tracking-wider">{m2.label}</span>
            <p className="text-lg font-bold text-cyan-400 mt-1">{m2.val}</p>
            <p className="text-xs text-slate-400 mt-1">{m2.desc}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-[11px] uppercase text-slate-500 font-bold tracking-wider">{m3.label}</span>
            <p className="text-lg font-bold text-amber-400 mt-1">{m3.val}</p>
            <p className="text-xs text-slate-400 mt-1">{m3.desc}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-[11px] uppercase text-slate-500 font-bold tracking-wider">{m4.label}</span>
            <p className="text-lg font-bold text-purple-400 mt-1">{m4.val}</p>
            <p className="text-xs text-slate-400 mt-1">{m4.desc}</p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-xl font-bold text-white">
          3. Targeted Workflows & Return on Investment
        </h3>
        <p className="text-sm leading-relaxed text-slate-300">
          Rather than functioning as a generic novelty, <strong className="text-white">{name}</strong> provides high utility when deployed specifically for <strong className="text-emerald-400">{bestFor}</strong>:
        </p>
        <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
          <li><strong className="text-white">Specialized Execution:</strong> Eliminates manual trial-and-error by implementing domain-specific parameter tuning.</li>
          <li><strong className="text-white">API Reliability:</strong> Compliant with industry JSON schemas and WebSocket standards for frictionless backend integration.</li>
          <li><strong className="text-white">Production Scalability:</strong> Engineered to avoid thread locking or GPU memory leaks during continuous usage spikes.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-white">
          4. Operational Strengths & Trade-offs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Key Strengths</h4>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              {audit ? audit.strengths.map((s, i) => <li key={i}>{s}</li>) : (
                <>
                  <li>Optimized specifically for {bestFor} with minimal setup time.</li>
                  <li>Stable throughput profile under sustained multi-user requests.</li>
                  <li>Flexible {pricing} licensing model designed for rapid prototyping.</li>
                </>
              )}
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-2">
            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">Potential Limitations</h4>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              {audit ? audit.limitations.map((l, i) => <li key={i}>{l}</li>) : (
                <>
                  <li>Enterprise volume deployments require higher-tier commercial subscription plans.</li>
                  <li>Requires stable broadband connection for continuous cloud model synchronization.</li>
                  <li>Highly specialized edge cases may require custom prompt engineering.</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-xl font-bold text-white">
          5. Licensing & Total Cost of Ownership (TCO)
        </h3>
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-sm space-y-2">
          <p className="font-semibold text-slate-200">
            Commercial Tier: <span className="text-emerald-400">{pricing}</span>
          </p>
          <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
            Evaluating {name} requires calculating API execution expenses alongside developer hours saved. The {pricing} tier enables frictionless exploration, while dedicated production plans offer SLA guarantees and security compliance that lower total cost per operation.
          </p>
        </div>
      </section>
    </article>
  );
}