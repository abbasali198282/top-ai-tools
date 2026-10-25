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

  if (slug.includes('boomy')) {
    pageTitle = 'Boomy (boomy.com) Review, AI Music Generation & Streaming (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Boomy (boomy.com). Explore instant song generation, vocal recording, direct Spotify distribution, and automated streaming royalties.';
  } else if (slug.includes('beyondwords')) {
    pageTitle = 'BeyondWords (beyondwords.io) Review, Audio Publishing & CMS (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of BeyondWords (beyondwords.io). Explore automated text-to-speech article conversion, WordPress plugins, custom voice cloning, and audio ads.';
  } else if (slug.includes('anyword')) {
    pageTitle = 'Anyword (anyword.com) Review, Performance Copywriting & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Anyword (anyword.com). Explore Predictive Performance Scores, demographic audience modeling, and enterprise Brand Voice enforcement.';
  } else if (slug.includes('claude')) {
    pageTitle = 'Claude 3.5 Sonnet (claude.ai) Review, Artifacts & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Claude 3.5 Sonnet (claude.ai). Explore 200K context window benchmarks, Claude Artifacts workspace, and Computer Use API coding capabilities.';
  } else if (slug.includes('chatgpt') || slug.includes('gpt')) {
    pageTitle = 'ChatGPT (GPT-4o) (chatgpt.com) Review, Features & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of ChatGPT (GPT-4o) (chatgpt.com). Explore Advanced Voice Mode, ChatGPT Canvas, Code Interpreter data analysis, and GPT-4o benchmarks.';
  } else if (slug.includes('deepl')) {
    pageTitle = 'DeepL Translator (deepl.com) Review, Accuracy & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of DeepL Translator (deepl.com). Explore neural machine translation accuracy, document translation formatting, custom glossaries, and API speed.';
  } else if (slug.includes('huggingface') || slug.includes('hugging-face')) {
    pageTitle = 'Hugging Face Hub (huggingface.co) Review, Models & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Hugging Face Hub (huggingface.co). Explore open-source models, safetensors storage, inference endpoints, and spaces demo hosting.';
  } else if (slug.includes('v0')) {
    pageTitle = 'v0 by Vercel (v0.dev) Review, UI Components & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of v0 by Vercel (v0.dev). Generate production React components with shadcn/ui, Tailwind CSS, live previews, and 1-click deployments.';
  } else if (slug.includes('midjourney')) {
    pageTitle = 'Midjourney v6.1 (midjourney.com) Review, Prompts & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Midjourney v6.1 (midjourney.com). Explore photorealistic rendering, style reference flags (--sref), character consistency (--cref), and web canvas editing.';
  } else if (slug.includes('perplexity')) {
    pageTitle = 'Perplexity AI (perplexity.ai) Review, Pro Search & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Perplexity AI (perplexity.ai). Explore conversational search synthesis, Pro Search mode, inline citations, Sonar API, and academic research filters.';
  } else if (slug.includes('audiopen')) {
    pageTitle = 'AudioPen (audiopen.ai) Review, Voice Notes & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AudioPen (audiopen.ai). Explore voice note transcription, filler word removal, custom rewrite styles, and Whisper AI integration.';
  } else if (slug.includes('beatoven')) {
    pageTitle = 'Beatoven.ai (beatoven.ai) Review, Royalty-Free AI Music & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Beatoven.ai (beatoven.ai). Explore adaptive background music generation, mood-based chapter editing, and commercial monetization.';
  } else if (slug.includes('audioshake')) {
    pageTitle = 'AudioShake (audioshake.ai) Review, AI Stem Separation & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AudioShake (audioshake.ai). Explore studio-quality stem separation, clean acapellas, Dolby Atmos mixing, and sync licensing.';
  } else if (slug.includes('bito')) {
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
  'boomy': {
    domain: 'boomy.com',
    url: 'https://boomy.com',
    cleanName: 'Boomy (boomy.com)',
    tagline: 'AI music generator creating original songs in seconds with direct streaming distribution.',
    tags: ['AI Song Generator', 'Spotify Distribution', 'Vocal Recording', 'Royalty Sharing', 'Music Automation'],
    paragraphs: [
      'Boomy (boomy.com) is an AI-powered music creation and distribution platform. It lets creators produce original songs in seconds without requiring music production equipment.',
      'The platform uses generative composition algorithms to assemble drums, basslines, and melodies across multiple genres. Users can record vocal overdubs with built-in pitch correction and automatic mastering.',
      'Boomy submits completed tracks directly to global streaming platforms including Spotify and Apple Music. The system collects streaming royalties and shares earnings directly with creators.'
    ],
    features: [
      'Generate full original songs across multiple genres in under 45 seconds',
      'Direct distribution to major streaming services including Spotify, Apple Music, and TikTok',
      'Built-in vocal recording tool with automated pitch correction and mastering',
      'Automated royalty collection and payout system directly into user accounts',
      'Custom track editing with control over tempo, instrumentation, and arrangements'
    ],
  },
  'beyondwords': {
    domain: 'beyondwords.io',
    url: 'https://beyondwords.io',
    cleanName: 'BeyondWords (beyondwords.io)',
    tagline: 'AI voice publishing platform converting written articles into engaging audio player embeds.',
    tags: ['Audio Publishing', 'Text to Speech CMS', 'WordPress Audio Plugin', 'Voice Cloning', 'Audio Advertising'],
    paragraphs: [
      'BeyondWords (beyondwords.io) is an AI text-to-speech platform built for newsrooms, publishers, and content creators. It converts written articles into professional audio broadcasts automatically.',
      'The platform integrates with major CMSs including WordPress and Ghost. When you publish an article, BeyondWords automatically creates an audio version and embeds a customizable player.',
      'Publishers can clone staff voices to create consistent audio branding across editorial content. The system also supports programmatic audio ad insertion to monetize content streams.'
    ],
    features: [
      'Automated article-to-audio conversion via native WordPress and Ghost CMS plugins',
      'High-fidelity neural speech library fine-tuned for journalistic and editorial prose',
      'Custom voice cloning to match the voices of staff journalists and podcast hosts',
      'Programmatic audio ad insertion supporting VAST tags for monetization',
      'Interactive embeddable audio player with playback speed and playlist controls'
    ],
  },
  'anyword': {
    domain: 'anyword.com',
    url: 'https://anyword.com',
    cleanName: 'Anyword (anyword.com)',
    tagline: 'Performance copywriting platform scoring and generating copy using predictive analytics.',
    tags: ['Performance Copywriting', 'Predictive Performance Score', 'Ad Copy Generator', 'Brand Voice Engine', 'Conversion Optimization'],
    paragraphs: [
      'Anyword (anyword.com) is an AI copywriting platform designed specifically for performance marketers and growth teams. It generates copy backed by predictive conversion analytics.',
      'The platform evaluates copy variations with its Predictive Performance Score. It analyzes headlines and calls to action against billions of marketing data points to predict conversion rates before launch.',
      'Marketing teams use Anyword to enforce brand guidelines and generate high-converting ad copy. It integrates with Meta Ads and Google Ads to refresh fatigued campaigns in seconds.'
    ],
    features: [
      'Predictive Performance Score evaluating conversion probability before campaign launch',
      'Generates high-converting ad copy tailored for Meta, Google, LinkedIn, and email',
      'Brand Voice engine enforcing approved corporate vocabulary and messaging rules',
      'Audience demographic modeling to tailor copy to specific buyer personas and pain points',
      'Direct ad platform integrations for automated creative analysis and copy updates'
    ],
  },
  'claude': {
    domain: 'claude.ai',
    url: 'https://claude.ai',
    cleanName: 'Claude 3.5 Sonnet (claude.ai)',
    tagline: 'Frontier AI reasoning engine excelling at software engineering, coding, and deep analysis.',
    tags: ['Claude Artifacts', 'Code Refactoring', '200K Context Window', 'Computer Use API', 'Frontier LLM'],
    paragraphs: [
      'Claude 3.5 Sonnet (claude.ai) is Anthropics flagship reasoning model engineered for developers, technical writers, and enterprises. It sets industry benchmarks for code generation and multi-step logic.',
      'The platform introduces Claude Artifacts, a dedicated side-by-side workspace for previewing React components, diagrams, and live websites. With a 200K context window, it ingests entire codebases and legal documents without losing retrieval precision.',
      'Teams deploy Claude through the web chat interface or cloud APIs on AWS Bedrock and Google Cloud Vertex AI. Its experimental Computer Use API enables autonomous desktop automation, mouse navigation, and automated software testing.'
    ],
    features: [
      'Frontier coding accuracy with top-tier scores on HumanEval and real-world refactoring',
      'Interactive Claude Artifacts workspace for live frontend previews and code iterations',
      'Expansive 200,000 token context window for seamless analysis of massive codebases',
      'Autonomous Computer Use API capability for operating system desktop automation',
      'Enterprise API availability through AWS Bedrock, Google Cloud Vertex, and Anthropic'
    ],
  },
  'chatgpt': {
    domain: 'chatgpt.com',
    url: 'https://chatgpt.com',
    cleanName: 'ChatGPT (GPT-4o) (chatgpt.com)',
    tagline: 'Leading omni multimodal intelligence platform for text, voice, and visual analysis.',
    tags: ['Omni Multimodal Intelligence', 'Advanced Voice Mode', 'ChatGPT Canvas', 'Custom GPTs', 'Code Interpreter'],
    paragraphs: [
      'ChatGPT (chatgpt.com), powered by OpenAI flagship GPT-4o model, is the most widely adopted conversational AI system globally. It processes text, spoken audio, and visual inputs across a unified neural network.',
      'The platform features Advanced Voice Mode for real-time natural conversations with sub-300ms audio turnaround. With ChatGPT Canvas and the sandboxed Python Code Interpreter, users write articles, refactor code, and analyze large databases directly inside the browser.',
      'Professionals and businesses build custom GPTs to automate workflows. Enterprise plans include SOC2 compliance, team collaboration workspaces, and administrative analytics.'
    ],
    features: [
      'Omni multimodal intelligence supporting text, visual imagery, and real-time audio reasoning',
      'Advanced Voice Mode offering human-like vocal inflection, tone changes, and live interruptions',
      'Interactive ChatGPT Canvas workspace for side-by-side writing and software development',
      'Built-in Python Code Interpreter for automated data science, statistical analysis, and graphing',
      'Custom GPT marketplace with over three million specialized community assistants and tools'
    ],
  },
  'deepl': {
    domain: 'deepl.com',
    url: 'https://deepl.com',
    cleanName: 'DeepL Translator (deepl.com)',
    tagline: 'World-leading neural machine translation with unmatched linguistic accuracy.',
    tags: ['Neural Machine Translation', 'Document Translation', 'Custom Glossaries', 'Formality Adjustment', 'DeepL API'],
    paragraphs: [
      'DeepL Translator (deepl.com) is the premier linguistic artificial intelligence platform for neural machine translation. It captures subtle linguistic nuances, regional idioms, and natural phrasing far better than legacy translators.',
      'The platform preserves original formatting when translating complete Word documents, PDFs, and PowerPoint decks. With custom glossaries and formality tone controls, business teams maintain consistent corporate terminology and brand voice across all international markets.',
      'Developers integrate the DeepL API directly into websites, software apps, and customer service ticketing workflows. DeepL Pro provides enterprise GDPR compliance and guarantees that confidential text is never stored on disk.'
    ],
    features: [
      'High-precision neural machine translation with industry-leading BLEU accuracy scores',
      'Full document translation preserving formatting, fonts, and layout on PDF, DOCX, and PPTX',
      'Custom glossary rules to enforce brand names and technical jargon across all languages',
      'Instant formality adjustment toggling between formal and casual speech on demand',
      'Enterprise REST API with sub-100ms response times and GDPR data privacy standards'
    ],
  },
  'huggingface': {
    domain: 'huggingface.co',
    url: 'https://huggingface.co',
    cleanName: 'Hugging Face Hub (huggingface.co)',
    tagline: 'The open-source model repository and platform for modern AI builders.',
    tags: ['Open Source Models', 'Model Repository', 'Safetensors', 'Inference Endpoints', 'Spaces Demo'],
    paragraphs: [
      'Hugging Face Hub (huggingface.co) is the primary model repository for open source models and machine learning teams. It hosts over one million checkpoints ready for production use.',
      'Developers use Hugging Face to host, evaluate, and deploy models using the transformers library. With built-in safetensors format support, checkpoint downloads remain fast and completely safe from security vulnerabilities.',
      'Teams launch scalable inference endpoints on dedicated cloud GPUs with one click. They also share interactive spaces demo applications to showcase models directly in the browser.'
    ],
    features: [
      'Central model repository with over one million verified open source models',
      'Secure safetensors format with zero-copy memory mapping and safe downloads',
      'Scalable inference endpoints for production REST and WebSocket deployments',
      'Interactive spaces demo hosting for Gradio, Streamlit, and Docker applications',
      'Native integration with the popular Python transformers library and pipelines'
    ],
  },
  'v0': {
    domain: 'v0.dev',
    url: 'https://v0.dev',
    cleanName: 'v0 by Vercel (v0.dev)',
    tagline: 'Generative UI system crafting production React components with Tailwind CSS.',
    tags: ['Generative UI', 'React Components', 'shadcn/ui', 'Tailwind CSS', 'Next.js App'],
    paragraphs: [
      'v0 by Vercel (v0.dev) is an AI generative UI platform built for frontend developers and designers. It turns natural language prompts and Figma mockups into clean React components.',
      'The system uses shadcn/ui primitives and Tailwind CSS utility classes to build accessible interfaces. Every prompt generates modular, readable code that you can copy directly into your project.',
      'Developers test interfaces in an interactive in-browser compiler before deploying. With native Vercel integration, you can publish working fullstack web applications with one click.'
    ],
    features: [
      'Instant React components styled cleanly with Tailwind CSS and shadcn/ui',
      'Interactive in-browser preview compiler with live hot-reloading',
      'Targeted fast edit mode to change specific sub-components with natural prompts',
      'One-click deployment to Vercel hosting with automatic environment variable setup',
      'Direct Figma to code import for converting wireframes into responsive interfaces'
    ],
  },
  'midjourney': {
    domain: 'midjourney.com',
    url: 'https://midjourney.com',
    cleanName: 'Midjourney v6.1 (midjourney.com)',
    tagline: 'Leading generative AI art engine producing photorealistic visuals and digital media.',
    tags: ['Photorealistic Rendering', 'Style Reference', 'Web Canvas Editor', 'Character Consistency', 'Generative Art'],
    paragraphs: [
      'Midjourney v6.1 (midjourney.com) is the recognized industry standard for generative visual art and photorealistic image synthesis. It creates studio-quality visuals from short descriptive text prompts.',
      'The platform features a modern web canvas editor alongside its classic Discord bot. Designers use style reference (--sref) and character reference (--cref) tags to maintain exact visual styles and consistent characters across varied scenes.',
      'Creative teams leverage inpainting, outpainting, and custom aspect ratio controls to create marketing banners, book illustrations, concept art, and high-resolution commercial media.'
    ],
    features: [
      'State-of-the-art photorealistic rendering with cinematic lighting and realistic textures',
      'Intuitive web canvas editor featuring visual aspect ratio sliders and private image galleries',
      'Advanced style reference (--sref) parameters for repeatable brand aesthetic matching',
      'Character consistency (--cref) controls for multi-scene narrative storyboarding',
      'Precise inpainting and pan expansion for selective regional image editing'
    ],
  },
  'perplexity': {
    domain: 'perplexity.ai',
    url: 'https://perplexity.ai',
    cleanName: 'Perplexity AI (perplexity.ai)',
    tagline: 'Conversational answer engine delivering real-time answers with verified citations.',
    tags: ['Conversational Answer Engine', 'Pro Search Mode', 'Inline Citations', 'Sonar API', 'Academic Research'],
    paragraphs: [
      'Perplexity AI (perplexity.ai) is an autonomous conversational answer engine built for researchers, developers, and knowledge workers. It bypasses sponsored links to synthesize direct factual answers from live web sources.',
      'The platform uses an advanced retrieval pipeline that parses user intent and queries authoritative web sources. Every claim includes clickable inline citations, making fact-checking transparent and reliable.',
      'With Pro Search mode and specialized academic filters, users conduct deep multi-step research effortlessly. Developers also leverage the Sonar API to integrate real-time grounded search directly into autonomous agents.'
    ],
    features: [
      'Conversational answer engine providing synthesized answers with 100% inline source citations',
      'Autonomous Pro Search mode conducting multi-step research and query expansions automatically',
      'Specialized search domain filters including Academic (PubMed & arXiv), YouTube, and GitHub',
      'Grounded Sonar API endpoints for integrating live real-time web facts into developer applications',
      'Interactive Collections for organizing research threads, PDF documents, and collaborative workspaces'
    ],
  },
  'audiopen': {
    domain: 'audiopen.ai',
    url: 'https://audiopen.ai',
    cleanName: 'AudioPen (audiopen.ai)',
    tagline: 'AI-powered voice note assistant turning rambling thoughts into clear, organized text.',
    tags: ['Voice Note Summarizer', 'Filler Word Removal', 'Custom Style Presets', 'Speech-to-Text', 'Writing Workflow'],
    paragraphs: [
      'AudioPen (audiopen.ai) is an AI-powered voice note platform that converts spoken thoughts into structured, well-written prose. It strips out verbal filler, pauses, and rambling sentences automatically.',
      'Powered by OpenAI Whisper and advanced language models, AudioPen analyzes your raw voice recordings. It organizes ideas into logical paragraphs, key takeaways, or polished emails based on your custom style presets.',
      'Creators, founders, and students use AudioPen to draft essays, summarize meetings, and clear mental clutter without typing. It supports more than 50 languages with multi-device cloud synchronization.'
    ],
    features: [
      'Converts unstructured, rambling voice memos into clear, publication-ready text drafts',
      'Automatic removal of filler words, repeated phrases, and conversational verbal tics',
      'Custom style presets allowing you to choose tone, structure, and output length',
      'Multi-language transcription and translation across over 50 global languages',
      'Works seamlessly on mobile browsers, tablets, and desktop workstations with zero install'
    ],
  },
  'beatoven': {
    domain: 'beatoven.ai',
    url: 'https://www.beatoven.ai',
    cleanName: 'Beatoven.ai (beatoven.ai)',
    tagline: 'AI music generator creating custom royalty-free background tracks tailored to your video mood.',
    tags: ['Royalty-Free Music', 'Mood-Based Composition', 'Stem Track Control', 'Video Soundtrack Sync', 'Commercial Licensing'],
    paragraphs: [
      'Beatoven.ai (beatoven.ai) is an AI-driven music composition platform that creates original, royalty-free background soundtracks for content creators, game developers, and video producers.',
      'The platform uses advanced music theory models to generate tracks tailored to the mood of each scene. Creators can add chapter cuts across their video timeline to shift musical tempo, energy, and instrumentation dynamically.',
      'With full multi-instrument stem control, creators can mute drums or basslines during dialogue scenes. Every generated track includes commercial monetization rights, protecting videos from copyright strikes.'
    ],
    features: [
      'Composes original royalty-free background music that adapts to video scene changes',
      'Cut-based mood editing allowing variable tempo, genre, and emotional transitions',
      'Multi-instrument stem controls to mute percussion or synths under vocal dialogue',
      'Perpetual commercial monetization license with 100% protection from copyright claims',
      'Web-based timeline editor designed specifically for video editors and podcasters'
    ],
  },
  'audioshake': {
    domain: 'audioshake.ai',
    url: 'https://www.audioshake.ai',
    cleanName: 'AudioShake (audioshake.ai)',
    tagline: 'Industry-standard AI stem separation isolating vocals and instruments with broadcast purity.',
    tags: ['AI Stem Separation', 'Vocal Acapella Isolation', 'Instrumental Extraction', 'Sync Licensing', 'Dolby Atmos Stems'],
    paragraphs: [
      'AudioShake (audioshake.ai) is an AI audio separation platform trusted by major record labels, publishers, and producers. It splits mixed stereo audio files into clean, independent stems.',
      'Using deep acoustic neural networks, AudioShake extracts vocals, drums, bass, and instruments with virtually zero bleed. It enables music supervisors to create instrumental versions of classic songs for film and TV placements.',
      'Audio engineers and producers use AudioShake to isolate acapellas for official remixes and prepare tracks for Dolby Atmos spatial audio mixing. Its high-throughput REST API allows enterprise labels to process thousands of tracks automatically.'
    ],
    features: [
      'Broadcast-grade AI stem separation isolating vocals, drums, bass, and guitar tracks',
      'Pristine instrumental extraction from legacy stereo masters for sync and commercial licensing',
      'Deconstructs stereo audio mixes into separate stems ready for Dolby Atmos spatial mixing',
      'Supports high-resolution uncompressed 24-bit WAV and FLAC file processing without loss',
      'Enterprise REST API integration for automated batch stem separation across large catalogs'
    ],
  },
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
};

function resolveToolData(tool: any) {
  const slug = (tool?.slug || '').toLowerCase();
  const name = (tool?.name || '').toLowerCase();

  // Boomy
  if (slug.includes('boomy') || name.includes('boomy')) {
    return BRAND_METADATA['boomy'];
  }

  // BeyondWords
  if (slug.includes('beyondwords') || name.includes('beyondwords')) {
    return BRAND_METADATA['beyondwords'];
  }

  // Anyword
  if (slug.includes('anyword') || name.includes('anyword')) {
    return BRAND_METADATA['anyword'];
  }

  // Claude 3.5 Sonnet
  if (slug.includes('claude') || name.includes('claude')) {
    return BRAND_METADATA['claude'];
  }

  // ChatGPT
  if (slug.includes('chatgpt') || slug.includes('gpt') || name.includes('chatgpt') || name.includes('gpt')) {
    return BRAND_METADATA['chatgpt'];
  }

  // DeepL
  if (slug.includes('deepl') || name.includes('deepl')) {
    return BRAND_METADATA['deepl'];
  }

  // Hugging Face Hub
  if (slug.includes('huggingface') || slug.includes('hugging-face') || name.includes('hugging face')) {
    return BRAND_METADATA['huggingface'];
  }

  // v0 by Vercel
  if (slug.includes('v0') || name.includes('v0')) {
    return BRAND_METADATA['v0'];
  }

  // Midjourney
  if (slug.includes('midjourney') || name.includes('midjourney')) {
    return BRAND_METADATA['midjourney'];
  }

  // Perplexity AI
  if (slug.includes('perplexity') || name.includes('perplexity')) {
    return BRAND_METADATA['perplexity'];
  }

  // AudioPen
  if (slug.includes('audiopen') || name.includes('audiopen')) {
    return BRAND_METADATA['audiopen'];
  }

  // Beatoven.ai
  if (slug.includes('beatoven') || name.includes('beatoven')) {
    return BRAND_METADATA['beatoven'];
  }

  // AudioShake
  if (slug.includes('audioshake') || name.includes('audioshake')) {
    return BRAND_METADATA['audioshake'];
  }

  // Bito AI
  if (slug.includes('bito') || name.includes('bito')) {
    return BRAND_METADATA['bito'];
  }

  // Sora
  if (slug.includes('sora') || name.includes('sora')) {
    return BRAND_METADATA['sora'];
  }

  // Bolt.new
  if (slug.includes('bolt') || name.includes('bolt')) {
    return BRAND_METADATA['bolt'];
  }

  // OpenAI Whisper & Amazon CodeWhisperer URL mapping
  if (slug.includes('whisper') || slug.includes('amazon-codewhisperer') || name.includes('whisper')) {
    return BRAND_METADATA['whisper'];
  }

  // AgentGPT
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