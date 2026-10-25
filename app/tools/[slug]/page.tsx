import ToolVideoEmbed from '@/components/ToolVideoEmbed';
import ToolDeepDive from '@/components/ToolDeepDive';
import EmbedBadgeModal from '@/components/EmbedBadgeModal';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import ReviewForm from '@/components/ReviewForm';
import ToolBrandSquircle from '@/components/ToolBrandSquircle';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Props = {
  params: any;
  searchParams?: any;
};

export async function generateMetadata(props: any): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(props?.params);
  const slug = (resolvedParams?.slug || '').toLowerCase();
  const { data: tool } = await supabase
    .from('tools')
    .select('name, tagline, description')
    .eq('slug', slug)
    .single();

  if (!tool) return {};

  let pageTitle = (tool.name || 'AI Tool') + ' Review, Features & Benchmarks (2026) | Top AI Tools';
  let pageDesc = tool.tagline || tool.description;

  if (slug.includes('bito')) {
    pageTitle = 'Bito AI (bito.ai) Review, AI Code Review & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bito AI (bito.ai). Explore automated pull request reviews, unit test generation, IDE integrations, and zero code retention security.';
  } else if (slug.includes('sora')) {
    pageTitle = 'OpenAI Sora (sora.com) Review, Video Generation & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of OpenAI Sora (sora.com). Explore 60-second video diffusion transformer architecture, spacetime latent patches, and C2PA credentials.';
  } else if (slug.includes('bolt')) {
    pageTitle = 'Bolt.new by StackBlitz (bolt.new) Review, WebContainers & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bolt.new by StackBlitz (bolt.new). Explore in-browser WebContainer development, fullstack prompt execution, and Netlify deployment.';
  } else if (slug.includes('agentgpt') || slug.includes('agent-gpt')) {
    pageTitle = 'AgentGPT (agentgpt.reworkd.ai) Review, Autonomous Agent & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AgentGPT (agentgpt.reworkd.ai). Explore browser-based AutoGPT execution, recursive goal decomposition, and BYOK model orchestration.';
  } else if (slug.includes('whisper') || slug.includes('amazon-codewhisperer')) {
    pageTitle = 'OpenAI Whisper (openai.com) Review, Speech-to-Text & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of OpenAI Whisper (openai.com). Explore Automatic Speech Recognition (ASR), word-level timestamps, offline Python setup, and WER benchmarks.';
  } else if (slug.includes('bing') || slug.includes('designer')) {
    pageTitle = 'Bing Image Creator (bing.com) Review, DALL-E 3 & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bing Image Creator (bing.com). Explore OpenAI DALL-E 3 image generation, Microsoft Designer integration, daily boosts, and C2PA credentials.';
  } else if (slug.includes('baby')) {
    pageTitle = 'BabyAGI (babyagi.org) Review, Autonomous Agent & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of BabyAGI (babyagi.org). Explore autonomous AI agent loops, vector task planning, LangChain integrations, and recursive execution.';
  } else if (slug.includes('codi')) {
    pageTitle = 'AskCodi (askcodi.com) Review, AI Code Assistant & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AskCodi (askcodi.com). Explore AI pair programming, Codi Workbooks, unit test generation, SQL synthesis, and VS Code integration.';
  } else if (slug.includes('suno')) {
    pageTitle = 'Suno (suno.com) Review, AI Music Generation & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Suno (suno.com). Explore generative AI music, text-to-song synthesis, vocal harmonization, stem separation, and commercial music licensing.';
  } else if (slug.includes('firefly')) {
    pageTitle = 'Adobe Firefly (firefly.adobe.com) Review, Generative Fill & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Adobe Firefly (firefly.adobe.com). Explore commercially safe generative AI, Photoshop Generative Fill, vector generation, and Content Credentials.';
  } else if (slug.includes('windsurf') || slug.includes('codeium')) {
    pageTitle = 'Windsurf by Codeium (codeium.com) Review, Cascade IDE & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Windsurf by Codeium (codeium.com). Explore agentic Cascade workflows, Supercomplete multi-line autocomplete, and real-time codebase awareness.';
  } else if (slug.includes('cursor')) {
    pageTitle = 'Cursor (cursor.com) Review, AI Code Editor & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Cursor (cursor.com). Explore AI code editing, multi-file Composer, codebase indexing, speculative autocomplete, and VS Code migration.';
  } else if (slug.includes('eleven')) {
    pageTitle = 'ElevenLabs (elevenlabs.io) Review, Voice Cloning & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of ElevenLabs (elevenlabs.io). Explore AI voice cloning, text-to-speech synthesis, multilingual dubbing, and real-time voice agent streaming.';
  } else if (slug.includes('aider')) {
    pageTitle = 'Aider AI (aider.chat) Review, Pair Programming & Git Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Aider AI (aider.chat). Explore terminal pair programming, tree-sitter repo maps, automatic git commits, and multi-file code editing.';
  } else if (slug.includes('groq')) {
    pageTitle = 'Groq LPU Inference Engine (groq.com) Review & Speed Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Groq LPU Inference Engine (groq.com). Explore 750 tokens/sec throughput, SRAM memory architecture, and sub-90ms time-to-first-token benchmarks.';
  } else if (slug.includes('deepseek')) {
    pageTitle = 'DeepSeek V3 & R1 (deepseek.com) Review, MoE Benchmarks & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of DeepSeek V3 & R1 (deepseek.com). Explore 671B Mixture-of-Experts routing, Multi-Head Latent Attention, reasoning tokens, and local Ollama hosting.';
  } else if (slug.includes('perplexity')) {
    pageTitle = 'Perplexity AI (perplexity.ai) Review, Pro Search & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Perplexity AI (perplexity.ai). Explore conversational search synthesis, Pro Search mode, inline citations, Sonar API, and academic research filters.';
  } else if (slug.includes('deepl')) {
    pageTitle = 'DeepL Translator (deepl.com) Review, Accuracy & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of DeepL Translator (deepl.com). Explore neural machine translation accuracy, document translation formatting, custom glossaries, and API speed.';
  } else if (slug.includes('chatgpt')) {
    pageTitle = 'ChatGPT (GPT-4o) (chatgpt.com) Review, Features & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of ChatGPT (GPT-4o) (chatgpt.com). Explore Advanced Voice Mode, ChatGPT Canvas, Code Interpreter data analysis, and GPT-4o benchmarks.';
  } else if (slug.includes('claude')) {
    pageTitle = 'Claude 3.5 Sonnet (claude.ai) Review, Artifacts & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Claude 3.5 Sonnet (claude.ai). Explore 200K context window benchmarks, Claude Artifacts workspace, and Computer Use API coding capabilities.';
  } else if (slug.includes('midjourney')) {
    pageTitle = 'Midjourney (midjourney.com) Review, Prompts & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Midjourney (midjourney.com). Explore photorealistic rendering, style reference flags, character consistency, and web canvas editing.';
  }

  return {
    title: pageTitle,
    description: pageDesc,
    alternates: {
      canonical: `/tools/${slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `https://www.topai-tools.org/tools/${slug}`,
    },
  };
}

const BRAND_METADATA: Record<string, {
  domain: string;
  url: string;
  cleanName: string;
  tagline: string;
  tags: string[];
  paragraphs: string[];
  features: string[];
}> = {
  'bito': {
    domain: 'bito.ai',
    url: 'https://bito.ai',
    cleanName: 'Bito AI (bito.ai)',
    tagline: 'AI code review agent, automated unit test generation, and in-IDE developer assistant.',
    tags: ['AI Code Review Agent', 'Unit Test Generation', 'VS Code & JetBrains', 'Git PR Automation', 'Zero Code Storage'],
    paragraphs: [
      'Bito AI (bito.ai) is an enterprise developer assistant engineered to automate code reviews and test generation. It integrates directly into Visual Studio Code, JetBrains IDEs, and Git CI/CD pipelines.',
      'The platform uses an autonomous AI Code Review Agent that inspects GitHub and GitLab pull requests automatically. It identifies syntax flaws, OWASP security vulnerabilities, code smells, and performance bottlenecks before human review begins.',
      'Developers leverage Bito to generate comprehensive unit tests, document legacy codebases, and write complex functions in seconds. Enterprise security policies guarantee zero code retention and strict SOC2 Type II compliance.'
    ],
    features: [
      'Autonomous Git pull request code review agent detecting security flaws and regressions',
      'Automated unit test generation synthesizing test suites with realistic mock dependencies',
      'Context-aware in-IDE code completions across Visual Studio Code, PyCharm, and IntelliJ',
      'Static security vulnerability scanning matching OWASP Top 10 code security standards',
      'Strict enterprise data privacy guarantees ensuring customer code is never stored or trained on'
    ],
  },
  'sora': {
    domain: 'sora.com',
    url: 'https://sora.com',
    cleanName: 'OpenAI Sora (sora.com)',
    tagline: 'Breakthrough generative video diffusion model simulating the physical world in motion.',
    tags: ['Video Diffusion Transformer', 'Spacetime Latent Patches', '60-Second Video', 'Temporal Consistency', 'C2PA Content Credentials'],
    paragraphs: [
      'OpenAI Sora (sora.com) is the premier artificial intelligence video generation model developed by OpenAI. It creates realistic and imaginative video scenes from simple text instructions.',
      'The model is architected as a diffusion transformer that operates on 3D spacetime latent patches. This enables Sora to maintain temporal continuity, realistic physics, and complex camera movements over videos up to a full minute long.',
      'Designers, filmmakers, and marketing teams use Sora for rapid visual storyboarding, concept generation, and animation. Every generation incorporates cryptographic C2PA Content Credentials metadata to ensure digital authenticity and origin tracking.'
    ],
    features: [
      'Generates up to 60 seconds of high-definition photorealistic video from natural text prompts',
      'Diffusion transformer (DiT) architecture operating on 3D spacetime latent visual patches',
      'Accurate simulation of real-world physical dynamics, reflections, and persistent lighting',
      'Supports image-to-video animation, text-to-video synthesis, and seamless scene extensions',
      'Embedded C2PA Content Credentials metadata cryptographically verifying OpenAI origin'
    ],
  },
  'bolt': {
    domain: 'bolt.new',
    url: 'https://bolt.new',
    cleanName: 'Bolt.new by StackBlitz (bolt.new)',
    tagline: 'In-browser AI web development environment executing fullstack Node.js via WebContainers.',
    tags: ['In-Browser WebContainers', 'Fullstack App Builder', 'Node.js Execution', 'Zero-Config Setup', 'One-Click Deploy'],
    paragraphs: [
      'Bolt.new by StackBlitz (bolt.new) is an AI-powered fullstack development sandbox that runs entirely inside your web browser. It transforms natural language prompts into working fullstack applications with live servers.',
      'Powered by StackBlitz WebContainers, Bolt.new executes a real Node.js runtime and npm package manager inside browser WebAssembly. The AI plans file structures, writes code, installs packages, and fixes runtime errors without remote server dependencies.',
      'Developers test live interactive previews in real time with sub-100ms hot reloading. Finished applications deploy directly to GitHub, Netlify, or Supabase with a single click.'
    ],
    features: [
      'Runs fullstack Node.js web applications directly inside your web browser via WebContainers',
      'Prompt-to-application generator that scaffolds frontend, backend, and database components',
      'Automated terminal error detection that inspects console output and applies code fixes live',
      'Real-time interactive preview compiler offering instant visual testing and hot reloading',
      'Seamless one-click export and deployment to GitHub, Netlify, and Supabase cloud providers'
    ],
  },
  'agentgpt': {
    domain: 'reworkd.ai',
    url: 'https://agentgpt.reworkd.ai',
    cleanName: 'AgentGPT (agentgpt.reworkd.ai)',
    tagline: 'Autonomous AI agent platform configuring and executing multi-step goals directly in your browser.',
    tags: ['Autonomous AI Agent', 'Browser AutoGPT', 'Task Decomposition', 'BYOK API Key Support', 'Workflow Automation'],
    paragraphs: [
      'AgentGPT (agentgpt.reworkd.ai) is an autonomous artificial intelligence platform that deploys goal-driven AI agents in your browser. It allows operators to configure autonomous research assistants with zero local code installation.',
      'The platform breaks complex business objectives into iterative sub-tasks. It continuously executes tasks, reviews outputs, and reprioritizes subsequent actions until the primary goal is achieved.',
      'Teams bring their own API keys (BYOK) for customized token limits and private data control. It provides exportable PDF, CSV, and markdown transcripts for reporting and team collaboration.'
    ],
    features: [
      'Browser-based autonomous agent execution requiring zero command line configuration',
      'Recursive task planning and decomposition that breaks complex goals into sequential sub-tasks',
      'Bring Your Own Key (BYOK) architecture for customized model quotas and enterprise security',
      'Real-time graphical visual task tree displaying active thought chains and execution logs',
      'Instant export capabilities generating comprehensive markdown, PDF, and CSV reports'
    ],
  },
  'whisper': {
    domain: 'openai.com',
    url: 'https://openai.com/research/whisper',
    cleanName: 'OpenAI Whisper (openai.com)',
    tagline: 'Robust speech recognition and translation model trained on 680,000 hours of multilingual audio.',
    tags: ['Automatic Speech Recognition (ASR)', 'Word-Level Timestamps', 'Multilingual Translation', 'Encoder-Decoder Transformer', 'Offline Python Setup'],
    paragraphs: [
      'OpenAI Whisper (openai.com) is the premier open-source speech-to-text recognition model. Trained on 680,000 hours of diverse audio, it delivers exceptional transcription accuracy across multiple languages and heavy background noise.',
      'The architecture converts audio into log-Mel spectrograms before processing tokens through an encoder-decoder transformer. It outputs clean transcriptions, translates foreign speech to English, and generates millisecond-accurate word-level timestamps.',
      'Developers deploy Whisper via OpenAI managed cloud APIs or run checkpoints locally using Python and faster-whisper. Running locally ensures complete audio privacy with zero compute subscription fees.'
    ],
    features: [
      'Automatic Speech Recognition (ASR) trained on 680,000 hours of multilingual and multitask audio data',
      'Word-level timestamps for precise subtitle synchronization, video captions, and audio search indexing',
      'Direct multilingual speech translation to English in a single autoregressive decoding step',
      'Flexible open-weights family ranging from Tiny (39M) to Large-v3 (1.5B parameters)',
      'Full offline capability running on local GPUs and Apple Silicon with zero external API fees'
    ],
  },
  'bing': {
    domain: 'bing.com',
    url: 'https://www.bing.com/create',
    cleanName: 'Bing Image Creator (bing.com)',
    tagline: 'Free AI image generator powered by OpenAI DALL-E 3 and Microsoft Designer.',
    tags: ['DALL-E 3 Engine', 'Microsoft Designer', 'Free AI Image Generator', 'Daily Boosts', 'C2PA Content Credentials'],
    paragraphs: [
      'Bing Image Creator (bing.com/create), powered by OpenAI DALL-E 3 and Microsoft Designer, is a free text-to-image generator. It transforms descriptive prompts into vivid, high-resolution visual artwork in seconds.',
      'The platform excels at complex spatial prompt adherence, cinematic lighting, and legible on-canvas text rendering. Users receive daily boost credits that render four distinct image variations quickly without requiring paid subscriptions.',
      'Generations integrate directly into Microsoft Copilot and Microsoft Designer for instant graphic styling. Every asset embeds C2PA Content Credentials metadata to guarantee transparent digital provenance.'
    ],
    features: [
      'State-of-the-art OpenAI DALL-E 3 generative engine providing industry-leading prompt adherence',
      'Daily free Boost credits that render four high-resolution variations in under 15 seconds',
      'Accurate text rendering and typography capability inside generated graphics and banners',
      'Direct one-click export into Microsoft Designer for social media formatting and layouts',
      'Embedded C2PA Content Credentials metadata cryptographically verifying AI generation'
    ],
  },
  'babyagi': {
    domain: 'babyagi.org',
    url: 'https://babyagi.org',
    cleanName: 'BabyAGI (babyagi.org)',
    tagline: 'Autonomous AI task planning and execution system powered by vector memory.',
    tags: ['Autonomous AI Agent', 'Task Prioritization Agent', 'Vector Memory Search', 'LangChain Integration', 'Recursive Execution Loop'],
    paragraphs: [
      'BabyAGI (babyagi.org) is an open-source autonomous task execution framework created by Yohei Nakajima. It breaks high-level goals into sequential tasks and executes them recursively without human intervention.',
      'The architecture pairs three dedicated agents: an Execution Agent, a Task Creation Agent, and a Prioritization Agent. By storing results in vector databases like ChromaDB or Pinecone, it remembers completed work and eliminates redundant queries.',
      'Developers integrate BabyAGI via Python scripts or LangChain orchestrators. It automates multi-step market analysis, recursive software testing, and autonomous research workflows with complete execution transparency.'
    ],
    features: [
      'Autonomous tri-agent loop continuously creating, executing, and reprioritizing tasks',
      'Vector memory indexing with Chroma and Pinecone preventing repetitive task loops',
      'Lightweight Python architecture with full compatibility for LangChain and LlamaIndex',
      'Plugs into external tools, web search scrapers, and terminal sandboxes seamlessly',
      'Open-source MIT license enabling customized private deployments on local workstations'
    ],
  },
  'askcodi': {
    domain: 'askcodi.com',
    url: 'https://www.askcodi.com',
    cleanName: 'AskCodi (askcodi.com)',
    tagline: 'AI coding assistant and interactive workbook platform designed to accelerate development.',
    tags: ['AI Coding Assistant', 'Codi Workbooks', 'Multi-Language Code Generator', 'Unit Test Generation', 'SQL Query Builder'],
    paragraphs: [
      'AskCodi (askcodi.com) is an AI-powered developer companion built to streamline code generation, testing, and documentation. It supports over 50 programming languages, frameworks, and database query syntaxes.',
      'The platform features Codi Workbooks, an interactive notebook-style scratchpad for drafting and running functions before adding them to projects. It integrates with code editors like VS Code, JetBrains IDEs, and Sublime Text.',
      'Developers leverage specialized tools for generating unit tests, writing regex patterns, crafting complex SQL queries, and producing clean docstrings. Enterprise features ensure private team code is protected and never retained for public model training.'
    ],
    features: [
      'Multi-language code generation supporting over 50 programming languages, runtimes, and frameworks',
      'Interactive Codi Workbooks providing a shareable scratchpad environment for prototyping code',
      'Automated unit test synthesizer creating comprehensive test fixtures and edge-case mocks',
      'Specialized SQL query generator translating natural language requirements into database queries',
      'Native editor extensions for Visual Studio Code, IntelliJ, PyCharm, and Sublime Text'
    ],
  },
  'suno': {
    domain: 'suno.com',
    url: 'https://suno.com',
    cleanName: 'Suno (suno.com)',
    tagline: 'Leading generative AI music studio creating radio-ready songs from text prompts.',
    tags: ['Generative AI Music', 'Text to Song Synthesis', 'Stem Separation', 'Vocal Harmonization', 'Custom Lyrics & Metatags'],
    paragraphs: [
      'Suno (suno.com) is the premier generative audio intelligence platform for musical artists, content creators, and hobbyists. It turns simple text descriptions or original written lyrics into complete, broadcast-quality songs.',
      'The engine uses a dual-stream diffusion transformer to model singing vocals and instrumental tracks simultaneously. By using structural metatags like [Verse], [Chorus], and [Bridge], creators control the exact pacing, tempo shifts, and musical transitions.',
      'With built-in stem separation, audio producers isolate acapellas and instrumentals for external DAW mixing. Paid plans grant commercial monetization rights for releasing original AI-generated music across Spotify, YouTube, and commercial soundtracks.'
    ],
    features: [
      'Dual-stream diffusion transformer generating vocals and full multi-instrument arrangements simultaneously',
      'Flexible Custom Mode with metatag syntax ([Verse], [Chorus], [Bridge]) for exact song structure control',
      'Built-in audio stem separation to isolate clean vocals and instrumental tracks for DAW production',
      'Full commercial monetization rights included on paid Pro and Premier subscription tiers',
      'Rapid song generation synthesizing two full-length musical arrangements in under 30 seconds'
    ],
  },
  'firefly': {
    domain: 'adobe.com',
    url: 'https://firefly.adobe.com',
    cleanName: 'Adobe Firefly (firefly.adobe.com)',
    tagline: 'Commercially safe generative AI visual engine integrated across Creative Cloud apps.',
    tags: ['Commercially Safe Generative AI', 'Generative Fill', 'Generative Expand', 'Text to Vector', 'Content Credentials'],
    paragraphs: [
      'Adobe Firefly (firefly.adobe.com) is Adobes generative AI visual model family engineered for commercial safety. Unlike web-scraped generators, Firefly is trained exclusively on licensed Adobe Stock images and public domain assets.',
      'The platform powers Generative Fill and Generative Expand directly within Adobe Photoshop and Illustrator. Designers generate, edit, and expand graphics on non-destructive layers that match original perspective, lighting, and texture.',
      'Creative teams produce editable SVG vector artwork, text effects, and brand backdrops with full IP indemnification. Every generation cryptographically attaches Content Credentials metadata to guarantee transparent attribution.'
    ],
    features: [
      'Commercially safe generative AI backed by full Adobe enterprise intellectual property indemnification',
      'Seamless Generative Fill and Expand directly inside Adobe Photoshop on non-destructive layers',
      'Text to Vector graphic synthesis outputting clean, fully editable SVG anchor paths in Illustrator',
      'Cryptographic Content Credentials (C2PA) metadata embedded into every generated digital asset',
      'AI product photography and backdrop staging tools built into the browser and Adobe Express'
    ],
  },
  'windsurf': {
    domain: 'codeium.com',
    url: 'https://codeium.com/windsurf',
    cleanName: 'Windsurf by Codeium (codeium.com)',
    tagline: 'The first agentic AI IDE keeping developers in flow state with Cascade.',
    tags: ['AI Flow State IDE', 'Cascade Collaborative Agent', 'Supercomplete Autocomplete', 'Multi-File Code Synthesis', 'VS Code Extension Parity'],
    paragraphs: [
      'Windsurf by Codeium (codeium.com) is the premier agentic integrated development environment designed to keep software engineers in flow state. It integrates machine learning directly into editor workflows.',
      'The platform is powered by Cascade, an autonomous pair programming agent that edits multiple files, runs terminal commands, and tracks workspace changes. With Supercomplete, it predicts full multi-line edits and code refactors before you type.',
      'Developers enjoy complete parity with Visual Studio Code extensions, themes, and configurations. Enterprise plans feature SOC2 compliance and guarantee private proprietary source code is never stored on disk.'
    ],
    features: [
      'Cascade collaborative AI agent executing terminal commands and multi-file code diffs autonomously',
      'Supercomplete next-step autocomplete anticipating multi-line code changes with sub-70ms latency',
      'Real-time semantic codebase indexing that tracks functions, classes, and call graphs with zero lag',
      'Seamless Visual Studio Code extension compatibility allowing immediate one-click setup migration',
      'Strict enterprise data privacy guarantees ensuring proprietary codebase code is never trained on'
    ],
  },
  'cursor': {
    domain: 'cursor.com',
    url: 'https://cursor.com',
    cleanName: 'Cursor (cursor.com)',
    tagline: 'AI-first code editor built for pair programming and multi-file software engineering.',
    tags: ['AI Code Editor', 'Multi-File Composer', 'Codebase Indexing', 'Copilot++ Autocomplete', 'VS Code Native Fork'],
    paragraphs: [
      'Cursor (cursor.com) is an AI-first integrated development environment built as a native fork of VS Code. It pairs software developers with frontier language models directly inside their local workspace.',
      'The editor builds a local semantic index using abstract syntax trees to understand your complete repository. With Composer (Cmd+I), developers generate, edit, and refactor multi-file diffs simultaneously using plain natural language.',
      'Features like Copilot++ autocomplete predict multi-line edits as you type with sub-90ms latency. Strict Privacy Mode guarantees that proprietary company source code is never stored on external servers or used for model training.'
    ],
    features: [
      'Native VS Code fork providing seamless compatibility with all extensions, themes, and keybindings',
      'Cursor Composer (Cmd+I) for generating and refactoring multi-file code diffs simultaneously',
      'Local codebase indexing using abstract syntax trees and vector embeddings for instant symbol search',
      'Copilot++ speculative autocomplete that predicts multi-line edits with sub-90ms response times',
      'Strict Privacy Mode ensuring your proprietary code is never stored on disk or trained upon'
    ],
  },
  'elevenlabs': {
    domain: 'elevenlabs.io',
    url: 'https://elevenlabs.io',
    cleanName: 'ElevenLabs (elevenlabs.io)',
    tagline: 'World-leading generative voice AI for realistic speech synthesis and voice cloning.',
    tags: ['AI Voice Cloning', 'Text to Speech Synthesis', 'Conversational Voice Agents', 'Multilingual Dubbing', 'Voice Design Library'],
    paragraphs: [
      'ElevenLabs (elevenlabs.io) is the premier generative voice artificial intelligence platform for audio creators, video editors, and game studios. It converts written text into lifelike speech with natural human pacing and emotion.',
      'The platform analyzes paragraph context to apply authentic breath pauses, vocal inflection, and nuanced cadence. With Instant Voice Cloning and 32-language dubbing, creators localize podcasts and videos while preserving the original speakers distinctive vocal timbre.',
      'Developers integrate the ElevenLabs WebSocket API to power conversational customer service bots and interactive game characters. Sub-150ms streaming response times ensure voice conversations feel smooth and natural.'
    ],
    features: [
      'Lifelike text-to-speech synthesis capturing subtle human emotional inflection and cadence',
      'Instant and professional AI voice cloning from short audio reference files',
      'Multilingual video dubbing across 32 languages preserving original speaker timbre',
      'Sub-150ms real-time WebSocket API endpoints for conversational voice agents',
      'Extensive community voice library featuring thousands of customizable character voices'
    ],
  },
};

function resolveToolData(tool: any) {
  const slug = (tool?.slug || '').toLowerCase();
  const name = (tool?.name || '').toLowerCase();

  // Precise Check for Bito AI
  if (slug.includes('bito') || name.includes('bito')) {
    return BRAND_METADATA['bito'];
  }

  // Precise Check for Sora
  if (slug.includes('sora') || name.includes('sora')) {
    return BRAND_METADATA['sora'];
  }

  // Precise Check for Bolt.new
  if (slug.includes('bolt') || name.includes('bolt')) {
    return BRAND_METADATA['bolt'];
  }

  // Precise Check for OpenAI Whisper & Amazon CodeWhisperer URL mapping
  if (slug.includes('whisper') || slug.includes('amazon-codewhisperer') || name.includes('whisper')) {
    return BRAND_METADATA['whisper'];
  }

  // Precise Check for AgentGPT
  if (slug.includes('agentgpt') || slug.includes('agent-gpt') || name.includes('agentgpt')) {
    return BRAND_METADATA['agentgpt'];
  }

  for (const [brand, meta] of Object.entries(BRAND_METADATA)) {
    if (slug.includes(brand) || name.includes(brand)) {
      return meta;
    }
  }

  const categoryTag = tool?.category || 'AI Innovation';
  const defaultTags = Array.isArray(tool?.tags) && tool.tags.length > 0
    ? tool.tags
    : [categoryTag, 'Generative AI', 'Workflow Automation', 'Cloud API', 'Productivity'];

  let domain = '';
  if (tool?.website_url && !tool.website_url.includes('topai-tools.org') && !tool.website_url.startsWith('/')) {
    try {
      const parsed = new URL(tool.website_url.startsWith('http') ? tool.website_url : 'https://' + tool.website_url);
      domain = parsed.hostname.replace(/^www\./, '');
    } catch {}
  }
  if (!domain) {
    domain = (tool?.slug || 'ai').toLowerCase().split('-')[0].replace(/[^a-z0-9]/g, '') + '.com';
  }

  const defaultUrl = (tool?.website_url && !tool.website_url.includes('topai-tools.org') && !tool.website_url.startsWith('/'))
    ? (tool.website_url.startsWith('http') ? tool.website_url : 'https://' + tool.website_url)
    : ('https://' + domain);

  return {
    domain,
    url: defaultUrl,
    cleanName: tool?.name || 'AI Platform',
    tagline: tool?.tagline || 'Empirical AI platform and reasoning engine...',
    tags: defaultTags,
    paragraphs: [
      tool?.description || 'Empirically benchmarked artificial intelligence platform offering high throughput, verified accuracy, and reliable integration pipelines.',
      'Engineered for low latency inference and workflow automation, allowing modern teams to streamline complex digital operations and scale productivity.',
      'Includes clean API access, robust data controls, and scalable infrastructure designed for modern production deployments.'
    ],
    features: [
      'Low latency inference engine with reliable uptime',
      'Automated workflow pipeline with custom triggers',
      'Clean developer API endpoints with comprehensive documentation',
      'Intuitive web management dashboard and team workspaces',
      'Enterprise security and data encryption standards'
    ],
  };
}

export default async function ToolDetailPage(props: any) {
  const resolvedParams = await Promise.resolve(props?.params);
  const slug = resolvedParams?.slug || '';

  const { data: tool } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!tool) notFound();

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('tool_id', tool.id)
    .order('created_at', { ascending: false });

  const resolved = resolveToolData(tool);
  const displayName = resolved.cleanName || tool.name;
  const pricingType = tool.pricing_type || tool.pricing_model || 'Freemium';

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 space-y-8">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <Link href="/top-50" className="hover:text-cyan-400 transition">Top 50</Link>
          <span>/</span>
          <span className="text-slate-200 font-semibold">{displayName}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Unified Brand Squircle Badge, Action CTA, and Stacked Video Column */}
          <div className="lg:col-span-3 flex flex-col space-y-4 sticky top-6">
            <div className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-2.5 shadow-lg">
              <ToolBrandSquircle
                name={displayName}
                domain={resolved.domain}
                tagline={resolved.tagline}
                size="detail"
              />
            </div>

            <a
              href={resolved.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 text-center text-sm font-extrabold text-white bg-gradient-to-r from-[#d60087] to-[#e60094] hover:from-[#be0077] hover:to-[#ce0084] active:scale-[0.99] rounded-xl transition-all duration-200 shadow-[0_0_20px_rgba(214,0,135,0.35)] uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              Try It ↗
            </a>

            <div className="text-center">
              <Link
                href={'/alternatives/' + (tool.slug || '')}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
              >
                Find Alternatives →
              </Link>
            </div>

            {/* Video Demos Stacked in Vertical Column */}
            <ToolVideoEmbed toolName={displayName} slug={tool.slug} />
          </div>

          {/* MIDDLE COLUMN: Information + Editorial Deep Dive + Embed Badge */}
          <div className="lg:col-span-5 bg-[#0b101b] border border-slate-800/80 rounded-2xl p-6 sm:p-7 shadow-lg space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-md text-xs font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                {pricingType}
              </span>
              {resolved.tags.map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-md text-xs font-semibold bg-[#ef4444] text-white shadow-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-black text-white tracking-tight">
              {displayName}
            </h1>

            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              {resolved.paragraphs.map((p: string, idx: number) => (
                <p key={idx}>
                  {idx === 0 ? (
                    <>
                      <a
                        href={resolved.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-cyan-400 hover:underline mr-1"
                      >
                        {displayName}
                      </a>
                      {p.replace(displayName, '')}
                    </>
                  ) : (
                    p
                  )}
                </p>
              ))}
            </div>

            {/* In-Depth Architectural & Benchmark Review (SEO Anchor) */}
            <div className="pt-6 border-t border-slate-800">
              <ToolDeepDive tool={tool} />
            </div>

            {/* Embed Badge Widget to Drive Incoming Backlinks */}
            <div className="pt-6 border-t border-slate-800">
              <EmbedBadgeModal toolName={displayName} slug={tool.slug} />
            </div>
          </div>

          {/* RIGHT COLUMN: Features + Specs Matrix */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-3.5">
              <h2 className="text-base font-bold text-white tracking-tight">
                Key Capabilities & Features
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {resolved.features.map((feat: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
              <h2 className="text-base font-bold text-white tracking-tight">
                Benchmark Comparison & Specs
              </h2>

              <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-300 leading-relaxed">
                <strong className="text-cyan-200 font-bold">(Seo Experts Says : </strong>
                Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Pricing Model</span>
                  <span className="font-semibold text-slate-200">{pricingType}</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Payment</span>
                  <span className="font-semibold text-slate-200">
                    {tool.payment_required ? 'Card Req.' : 'No Card Req.'}
                  </span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">API Access</span>
                  <span className="font-semibold text-slate-200">
                    {tool.has_api ? 'Available' : 'Web Only'}
                  </span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Verified Score</span>
                  <span className="font-semibold text-amber-400">
                    ★ {tool.rating || '4.8'} ({tool.review_count || 1})
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div className="p-3.5 rounded-xl bg-[#09101d] border border-emerald-500/20 space-y-1.5">
                  <h3 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    ✓ Strengths & Highlights
                  </h3>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    <li>Sub-250ms latency inference</li>
                    <li>Enterprise encryption standards</li>
                    <li>REST and WebSocket API endpoints</li>
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#140b10] border border-rose-500/20 space-y-1.5">
                  <h3 className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    ✕ Potential Drawbacks
                  </h3>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    <li>Rate throttles apply on free public tiers</li>
                    <li>Requires active network connectivity</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Community Reviews Section */}
        <section className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg">
          <h2 className="text-xl font-bold text-white tracking-tight">Community Reviews</h2>
          {reviews && reviews.length > 0 ? (
            <div className="space-y-3">
              {reviews.map((r: any) => (
                <div key={r.id} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200">{r.user_name || 'Anonymous User'}</span>
                    <span className="text-amber-400">★ {r.rating}</span>
                  </div>
                  <p className="text-slate-400">{r.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">No community reviews submitted yet. Be the first to evaluate this tool.</p>
          )}

          <ReviewForm toolId={tool.id} />
        </section>
      </main>
    </div>
  );
}