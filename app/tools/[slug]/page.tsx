import ToolVideoEmbed from '@/components/ToolVideoEmbed';
import ToolEditorialGuide from '@/components/ToolEditorialGuide';
import { getToolGuide } from '@/lib/tool-guides';
import EmbedBadgeModal from '@/components/EmbedBadgeModal';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import ReviewForm from '@/components/ReviewForm';
import ToolBrandSquircle from '@/components/ToolBrandSquircle';
import { getToolScreenshot } from '@/lib/tool-screenshots';
import { socialMeta, stripTitleSuffix } from '@/lib/seo';
import { TOP_50 } from '@/lib/top50';
import { getPairsForTool } from '@/lib/comparisons';
import { getCategorySlugForLabel } from '@/lib/categories';
import { getAlternativesEntry } from '@/lib/alternatives-content';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Prerendered at build and served statically, so crawlers never trigger the
// three Supabase queries behind each page. Each hourly deploy refreshes them.
export async function generateStaticParams() {
  const { data } = await supabase.from('tools').select('slug');
  return (data ?? [])
    .map((tool: { slug?: string | null }) => tool.slug ?? null)
    .filter((slug): slug is string => {
      if (!slug) return false;
      return !/-\d+$/.test(slug);
    })
    .map((slug) => ({ slug }));
}

type Props = {
  params: any;
  searchParams?: any;
};

export async function generateMetadata(props: any): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(props?.params);
  const slug = (resolvedParams?.slug || '').toLowerCase();
  const { data: tool } = await supabase
    .from('tools')
    .select('name, tagline, description, website_url')
    .eq('slug', slug)
    .single();

  if (!tool) return {};

  let siteDomain = '';
  try {
    siteDomain = new URL(
      tool.website_url?.startsWith('http') ? tool.website_url : 'https://' + (tool.website_url || '')
    ).hostname.replace(/^www\./, '');
  } catch {}

  const toolName = tool.name || 'AI Tool';
  // The root layout appends ' | Top AI Tools' (15 characters), so titles must
  // stay within 45 characters here to render under Google's ~60-char cutoff.
  const TITLE_BUDGET = 45;
  let pageTitle = `${toolName} Review (2026): Features & Pricing`;
  if (pageTitle.length > TITLE_BUDGET) pageTitle = `${toolName} Review (2026)`;
  if (pageTitle.length > TITLE_BUDGET) pageTitle = `${toolName} Review`;
  let pageDesc = siteDomain
    ? `${tool.name} (${siteDomain}) review: ${tool.tagline || tool.description}`
    : tool.tagline || tool.description;

  if (slug === 'beautiful-ai' || slug === 'beautiful') {
    pageTitle = 'Beautiful.ai (beautiful.ai) Review, Smart Slides & Pricing (2026) | Top AI Tools';
    pageDesc = 'Beautiful.ai review with verified Pro and Teams prices, Smart Slides that reflow automatically, AI deck drafts, PowerPoint exchange and live data charts.';
  } else if (slug === 'bardeen-ai' || slug === 'bardeen') {
    pageTitle = 'Bardeen (bardeen.ai) Review, Browser Automation & Pricing (2026) | Top AI Tools';
    pageDesc = 'Bardeen review with verified credit prices, browser scraping, lead enrichment, AI agents, scheduled playbooks and what each monthly allowance covers.';
  } else if (slug === 'browse-ai' || slug === 'browse') {
    pageTitle = 'Browse AI (browse.ai) Review, Web Scraping & Monitoring (2026) | Top AI Tools';
    pageDesc = 'Browse AI review with verified credit and website limits, no-code robot training, scheduled change monitoring, prebuilt robots and API access.';
  } else if (slug === 'adobe-firefly' || slug === 'firefly') {
    pageTitle = 'Adobe Firefly (firefly.adobe.com) Review, Generative Fill & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Adobe Firefly (firefly.adobe.com). Explore commercially safe generative AI, Photoshop Generative Fill, vector generation, and Content Credentials.';
  } else if (slug === 'adcreative-ai' || slug === 'adcreative') {
    pageTitle = 'AdCreative.ai (adcreative.ai) Review, Pricing & Creative Scores (2026) | Top AI Tools';
    pageDesc = 'AdCreative.ai review with verified Pro tier prices, credits and brand slots, generated ad variants, product scenes and how its conversion score should be used.';
  } else if (slug === 'article-forge' || slug === 'articleforge') {
    pageTitle = 'Article Forge (articleforge.com) Review, Pricing & Long-Form AI (2026) | Top AI Tools';
    pageDesc = 'Article Forge review with verified Standard pricing, the 25,000-word monthly cap, scheduled publishing, bulk runs and the editing the output still needs.';
  } else if (slug === 'bertha-ai' || slug === 'bertha') {
    pageTitle = 'Bertha AI (bertha.ai) Review: Closed, Licences Rescinded (2026) | Top AI Tools';
    pageDesc = 'Bertha AI is closed. The vendor says all licences, including the Chrome extension, have been rescinded, and the homepage now carries a refund letter instead of pricing.';
  } else if (slug === 'boomy') {
    pageTitle = 'Boomy (boomy.com) Review, Pricing & AI Song Generation (2026) | Top AI Tools';
    pageDesc = 'Boomy review with verified Free, Creator and Pro prices, save limits, basic versus advanced editing, and ownership terms that the pricing page does not publish.';
  } else if (slug === 'beyondwords') {
    pageTitle = 'BeyondWords (beyondwords.io) Review, Audio Publishing & Billing (2026) | Top AI Tools';
    pageDesc = 'BeyondWords review: article-to-audio narration, embeddable players, voice cloning, CMS integrations and credit billing at one credit per character.';
  } else if (slug === 'anyword') {
    pageTitle = 'Anyword (anyword.com) Review, Pricing & Predictive Copy (2026) | Top AI Tools';
    pageDesc = 'Anyword review with verified Starter and Data-Driven prices, prediction allowances, unlimited copy generation and how far a performance score can be trusted.';
  } else if (slug === 'claude-3-5-sonnet' || slug === 'claude') {
    pageTitle = 'Claude (claude.ai) Review, Models & Artifacts (2026) | Top AI Tools';
    pageDesc = 'Claude review: Anthropic\u2019s assistant, its Fable, Opus, Sonnet and Haiku model families, the Artifacts workspace, Claude Code and API access. Check the vendor page for current plans and limits.';
  } else if (slug === 'chatgpt' || slug === 'gpt-4o') {
    pageTitle = 'ChatGPT (chatgpt.com) Review, Plans & GPT-6 Models (2026) | Top AI Tools';
    pageDesc = 'ChatGPT review: the Free, Go, Plus and Pro plans, the GPT-6 and GPT-5.6 model families, and where to check current usage limits and model access.';
  } else if (slug === 'deepl' || slug === 'deepl-translator') {
    pageTitle = 'DeepL Translator (deepl.com) Review, Pricing & API (2026) | Top AI Tools';
    pageDesc = 'DeepL review with verified Free, Individual, Team and Business limits, document translation, glossaries, translation memory and API character allowances.';
  } else if (slug === 'hugging-face' || slug === 'huggingface') {
    pageTitle = 'Hugging Face Hub (huggingface.co) Review, Models & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Hugging Face Hub (huggingface.co). Explore open-source models, safetensors storage, inference endpoints, and spaces demo hosting.';
  } else if (slug === 'v0' || slug === 'v0-by-vercel') {
    pageTitle = 'v0 by Vercel (v0.dev) Review, UI Components & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of v0 by Vercel (v0.dev). Generate production React components with shadcn/ui, Tailwind CSS, live previews, and 1-click deployments.';
  } else if (slug === 'midjourney' || slug === 'midjourney-v6') {
    pageTitle = 'Midjourney V8.2 (midjourney.com) Review, Pricing & Video Specs (2026) | Top AI Tools';
    pageDesc = 'Midjourney V8.2 review with verified plans from $10 to $120, fast GPU hours, video limits, style and character references, and who needs Pro for commercial use.';
  } else if (slug === 'perplexity' || slug === 'perplexity-ai') {
    pageTitle = 'Perplexity AI (perplexity.ai) Review, Pro Search & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Perplexity AI (perplexity.ai). Explore conversational search synthesis, Pro Search mode, inline citations, Sonar API, and academic research filters.';
  } else if (slug === 'audiopen') {
    pageTitle = 'AudioPen (audiopen.ai) Review, Pricing & Voice Notes (2026) | Top AI Tools';
    pageDesc = 'AudioPen review with verified Prime pass prices, the three-minute free cap, 15-minute recordings, uploads, rewrites and SuperSummaries.';
  } else if (slug === 'beatoven' || slug === 'beatoven-ai') {
    pageTitle = 'Beatoven.ai (beatoven.ai) Review, Pricing & Licensing (2026) | Top AI Tools';
    pageDesc = 'Beatoven.ai review with verified minute-based plan prices, text-to-music and sound effects, and the non-exclusive licence that permits monetised video.';
  } else if (slug === 'audioshake') {
    pageTitle = 'AudioShake (audioshake.ai) Review, Pricing & Stem Separation (2026) | Top AI Tools';
    pageDesc = 'AudioShake review with verified Indie stem prices, output formats and bit rate, API billing per minute and when separation beats original multitracks.';
  } else if (slug === 'bito' || slug === 'bito-ai') {
    pageTitle = 'Bito AI (bito.ai) Review, AI Code Review & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bito AI (bito.ai). Explore automated pull request reviews, unit test generation, IDE integrations, and zero code retention security.';
  } else if (slug === 'sora' || slug === 'openai-sora') {
    pageTitle = 'OpenAI Sora (sora.com) Review: Closed in 2026 | Top AI Tools';
    pageDesc = 'Sora (sora.com) was discontinued. The web and app closed on 26 April 2026 and the API followed on 24 September 2026. This page records what it did and how to export content before deletion.';
  } else if (slug === 'bolt' || slug === 'bolt-new') {
    pageTitle = 'Bolt.new by StackBlitz (bolt.new) Review, WebContainers & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bolt.new by StackBlitz (bolt.new). Explore in-browser WebContainer development, fullstack prompt execution, and Netlify deployment.';
  } else if (slug === 'agentgpt' || slug === 'agent-gpt') {
    pageTitle = 'AgentGPT (agentgpt.reworkd.ai) Review: Sunset in 2025 (2026) | Top AI Tools';
    pageDesc = 'AgentGPT is discontinued. Reworkd announced a sunset for February 6, 2025; the demo may still load with five free runs but has no support or roadmap.';
  } else if (slug === 'whisper' || slug === 'openai-whisper') {
    pageTitle = 'OpenAI Whisper (openai.com) Review, Pricing & Speech-to-Text (2026) | Top AI Tools';
    pageDesc = 'Whisper review with the verified API rate of $0.006 per minute, MIT-licensed open weights, model sizes, memory needs and the 25 MB upload cap.';
  } else if (slug === 'bing' || slug === 'bing-image-creator') {
    pageTitle = 'Bing Image Creator (bing.com) Review, DALL-E 3 & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bing Image Creator (bing.com). Explore OpenAI DALL-E 3 image generation, Microsoft Designer integration, daily boosts, and C2PA credentials.';
  } else if (slug === 'babyagi') {
    pageTitle = 'BabyAGI (babyagi.org) Review, Autonomous Agent & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of BabyAGI (babyagi.org). Explore autonomous AI agent loops, vector task planning, LangChain integrations, and recursive execution.';
  } else if (slug === 'askcodi') {
    pageTitle = 'AskCodi (askcodi.com) Review, AI Code Assistant & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AskCodi (askcodi.com). Explore AI pair programming, Codi Workbooks, unit test generation, SQL synthesis, and VS Code integration.';
  } else if (slug === 'suno' || slug === 'suno-ai') {
    pageTitle = 'Suno v6 (suno.com) Review, Pricing & AI Music Specs (2026) | Top AI Tools';
    pageDesc = 'Suno v6 review with verified plans, monthly credits and downloads, commercial rights, stem separation, Studio editing and the v6-mini, v6 and v6-wild models.';
  } else if (slug === 'windsurf' || slug === 'windsurf-codeium') {
    pageTitle = 'Windsurf by Codeium (codeium.com) Review, Cascade IDE & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Windsurf by Codeium (codeium.com). Explore agentic Cascade workflows, Supercomplete multi-line autocomplete, and real-time codebase awareness.';
  } else if (slug === 'cursor') {
    pageTitle = 'Cursor (cursor.com) Review, AI Code Editor & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Cursor (cursor.com). Explore AI code editing, multi-file Composer, codebase indexing, speculative autocomplete, and VS Code migration.';
  } else if (slug === 'elevenlabs') {
    pageTitle = 'ElevenLabs (elevenlabs.io) Review, Voice Cloning & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of ElevenLabs (elevenlabs.io). Explore AI voice cloning, text-to-speech synthesis, multilingual dubbing, and real-time voice agent streaming.';
  } else if (slug === 'aider' || slug === 'aider-ai') {
    pageTitle = 'Aider AI (aider.chat) Review, Pair Programming & Git Workflows (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Aider AI (aider.chat). Explore terminal pair programming, tree-sitter repo maps, automatic git commits, and multi-file code editing.';
  } else if (slug === 'groq') {
    pageTitle = 'Groq LPU Inference Engine (groq.com) Review, Speed & Pricing (2026) | Top AI Tools';
    pageDesc = 'Groq review covering its LPU inference hardware, the Speed claims Groq publishes, supported open models, and current API pricing.';
  } else if (slug === 'deepseek' || slug === 'deepseek-r1' || slug === 'deepseek-v3') {
    pageTitle = 'DeepSeek (deepseek.com) Review, V4 API Pricing & Specs (2026) | Top AI Tools';
    pageDesc = 'DeepSeek review with verified API prices for deepseek-flash and deepseek-v4-pro, 1M-token context, off-peak discounts, and what replaced the V3 and R1 models.';
  } else if (slug === 'superhuman' || slug === 'superhuman-ai') {
    pageTitle = 'Superhuman AI (superhuman.com) Review, AI Email Client & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Superhuman AI (superhuman.com). Explore the AI email client from the company formerly known as Grammarly, including split inbox, Instant Reply and Auto Labels.';
  } else if (slug === 'devin') {
    pageTitle = 'Devin AI (devin.ai) Review, Autonomous Coding Agent & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Devin AI (devin.ai) by Cognition. Explore autonomous software engineering, parallel cloud agents, pull request reviews, and enterprise deployment.';
  } else if (slug === 'github-copilot') {
    pageTitle = 'GitHub Copilot (github.com) Review, AI Pair Programming & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of GitHub Copilot (github.com). Explore inline completions, Copilot Chat, multi-model routing, agent mode, and enterprise code security.';
  } else if (slug === 'gemini-advanced') {
    pageTitle = 'Google Gemini Advanced (gemini.google.com) Review, Multimodal AI & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Google Gemini Advanced (gemini.google.com). Explore multimodal reasoning, 1M-token context, Deep Research, Canvas, and Workspace integration.';
  } else if (slug === 'v0-dev') {
    pageTitle = 'v0 by Vercel (v0.dev) Review, AI UI Generation & Pricing (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of v0 by Vercel (v0.dev). Explore prompt-to-React generation with shadcn/ui and Tailwind, live previews, and one-click deployment.';
  } else if (slug === 'notion-ai') {
    pageTitle = 'Notion AI (notion.com) Review, Pricing & Agents (2026) | Top AI Tools';
    pageDesc = 'Notion AI review with verified seat prices, what Business includes, monthly credit limits, Notion Agent, AI Meeting Notes and Enterprise Search.';
  } else if (slug === 'zapier') {
    pageTitle = 'Zapier (zapier.com) Review, Pricing & AI Automation (2026) | Top AI Tools';
    pageDesc = 'Zapier review with verified plan prices and task limits, how tasks are shared with AI steps, multi-step Zaps, Agents and Zapier MCP.';
  } else if (slug === 'make') {
    pageTitle = 'Make (make.com) Review, Pricing & Automation Specs (2026) | Top AI Tools';
    pageDesc = 'Make review with verified credit-based pricing, the visual scenario builder, free routers and error handlers, and how credits compare with task pricing.';
  } else if (slug === 'runway-gen3') {
    pageTitle = 'Runway (runway.com) Review, Pricing & Gen-4.5 Video Specs (2026) | Top AI Tools';
    pageDesc = 'Runway review with verified plan prices and credits, Gen-4.5 video costs, Gen-3 Alpha status, App Studio, Runway MCP and export limits.';
  } else if (slug === 'topaz-labs') {
    pageTitle = 'Topaz Labs (topazlabs.com) Review, Pricing & Upscaling Specs (2026) | Top AI Tools';
    pageDesc = 'Topaz Labs review with verified Studio and Pro prices, Photo, Video and Gigapixel features, video credits, export caps and commercial terms.';
  } else if (slug === 'arize') {
    pageTitle = 'Arize AI (arize.com) Review, Pricing, AX & Phoenix (2026) | Top AI Tools';
    pageDesc = 'Arize AI review with verified AX Free and Pro limits, span and retention caps, enterprise options and the open-source Phoenix alternative.';
  } else if (slug === 'autodraw') {
    pageTitle = 'AutoDraw (autodraw.com) Review, Free Google Sketch Tool (2026) | Top AI Tools';
    pageDesc = 'AutoDraw review: how Google Creative Lab suggests artist-drawn replacements for rough sketches, what the free tool does and where it stops.';
  } else if (slug === 'girlfriendgpt') {
    pageTitle = 'GIRLFRIENDGPT (gptgirlfriend.online) Review, Features & Safety (2026) | Top AI Tools';
    pageDesc = 'GIRLFRIENDGPT review for adults: character chat, custom personas, voice and images, free limits, subscription tiers and safety terms.';
  } else if (slug === 'axiom') {
    pageTitle = 'Axiom (axiom.ai) Review, Pricing & Browser Automation (2026) | Top AI Tools';
    pageDesc = 'Axiom review with verified runtime prices, cloud concurrency and run caps, desktop execution, APIs and MCP for no-code browser bots.';
  } else if (slug === 'appicons-ai') {
    pageTitle = 'AppIcons AI (appicons.ai) Review, Pricing & Icon Exports (2026) | Top AI Tools';
    pageDesc = 'AppIcons AI review with verified credit pack prices, per-generation credit costs and the iOS, Android and favicon export packs.';
  } else if (slug === 'pika-labs') {
    pageTitle = 'Pika (pika.art) Review, Pricing & Pika 2.5 Video Specs (2026) | Top AI Tools';
    pageDesc = 'Pika review with verified plan credits and prices, Pika 2.5 and Pikaframes, third-party video models, credit expiry and commercial terms.';
  } else if (slug === 'jasper-ai') {
    pageTitle = 'Jasper AI (jasper.ai) Review, Pricing & Brand Agents (2026) | Top AI Tools';
    pageDesc = 'Jasper AI review with verified Pro pricing and seat limits, Brand IQ and Product IQ context, marketing agents, Grid and Business terms.';
  } else if (slug === 'descript') {
    pageTitle = 'Descript (descript.com) Review, Pricing & Underlord Editing (2026) | Top AI Tools';
    pageDesc = 'Descript review with verified plan prices, media hour and AI credit limits, text-based editing, Studio Sound, Underlord and export resolutions.';
  } else if (slug === 'replit-agent') {
    pageTitle = 'Replit Agent (replit.com) Review, Pricing & App Building (2026) | Top AI Tools';
    pageDesc = 'Replit Agent review with verified Core and Pro prices, credit-metered agent usage, browser testing, deployment and collaboration limits.';
  } else if (slug === 'akkio') {
    pageTitle = 'Akkio (akkio.com) Review, AI Analytics & Deployment (2026) | Top AI Tools';
    pageDesc = 'Akkio review: agents for audience, strategy and forecasting, natural-language data exploration, embedded analytics and quote-only pricing.';
  } else if (slug === 'bluewillow') {
    pageTitle = 'BlueWillow (bluewillow.ai) Review, Free AI Image Generator (2026) | Top AI Tools';
    pageDesc = 'BlueWillow review: free browser image generation on LimeWire, the Discord community, upscaling, commercial-use terms and unverified pricing.';
  } else if (slug === 'assemblyai') {
    pageTitle = 'AssemblyAI (assemblyai.com) Review, Pricing & Speech API (2026) | Top AI Tools';
    pageDesc = 'AssemblyAI review with verified per-hour speech-to-text rates, streaming and TTS prices, free credits and concurrency limits.';
  } else if (slug === 'aleph-alpha') {
    pageTitle = 'Aleph Alpha (aleph-alpha.com) Review, Kolibri & Sovereign AI (2026) | Top AI Tools';
    pageDesc = 'Aleph Alpha review: the open Kolibri model, one-million-token context, on-premises and air-gapped deployment, and quote-only pricing.';
  } else if (slug === 'bark') {
    pageTitle = 'Bark TTS (github.com/suno-ai/bark) Review, Open-Source Audio (2026) | Top AI Tools';
    pageDesc = 'Bark review: Suno open-source text-to-speech under the MIT licence, expressive cues, 13 languages, hardware needs and cloning limits.';
  } else if (slug === 'cast-ai') {
    pageTitle = 'Cast AI (cast.ai) Review, Kubernetes Cost Optimization (2026) | Top AI Tools';
    pageDesc = 'Cast AI review: cluster cost monitoring, automated rightsizing, Spot and GPU optimization, free versus paid plans and quote-only pricing.';
  } else if (slug === 'artflow-ai') {
    pageTitle = 'Artflow AI (artflow.ai) Review, Pricing & Actor Characters (2026) | Top AI Tools';
    pageDesc = 'Artflow review with verified plan prices and credits, reusable Actors, image and video tools, and licensing that changes by tier.';
  } else if (slug === 'adobe-podcast') {
    pageTitle = 'Adobe Podcast (podcast.adobe.com) Review, Pricing & Enhance Speech (2026) | Top AI Tools';
    pageDesc = 'Adobe Podcast review with verified free and Firefly Pro limits, Enhance Speech, Studio remote recording, transcript editing and video support.';
  } else if (slug === 'tavily') {
    pageTitle = 'Tavily (tavily.com) Review: Search API for AI Agents (2026) | Top AI Tools';
    pageDesc = 'Tavily review: the search API built for AI agents. A free Researcher plan includes 1,000 monthly credits, paid credits start at $0.008, and crawl and extract endpoints are included.';
  } else if (slug === 'deepgram') {
    pageTitle = 'Deepgram (deepgram.com) Review: Speech API from $0.46/hr (2026) | Top AI Tools';
    pageDesc = 'Deepgram review: transcription from $0.46 per hour and $200 in free credit for new accounts. Streaming speech-to-text, text-to-speech and voice agents in one API.';
  } else if (slug === 'synthesia') {
    pageTitle = 'Synthesia (synthesia.io) Review: Business AI Video (2026) | Top AI Tools';
    pageDesc = 'Synthesia review: script-to-video with AI avatars, dubbing in 130+ languages, a free Basic tier, and what Starter, Pro and Enterprise add for teams.';
  } else if (slug === 'weaviate') {
    pageTitle = 'Weaviate (weaviate.io) Review: Vector Database Pricing (2026) | Top AI Tools';
    pageDesc = 'Weaviate review: open-source vector database with hybrid search. Self-host free under the open-source licence or use managed cloud from $45 per month.';
  } else if (slug === 'cohere') {
    pageTitle = 'Cohere (cohere.com) Review: Enterprise LLMs & RAG (2026) | Top AI Tools';
    pageDesc = 'Cohere review: Command, Embed and Rerank models for enterprise RAG, free trial API keys, private deployment through North, and pay-as-you-go token pricing.';
  }

  // Meta descriptions under ~70 characters waste snippet space. Tool rows with
  // only a terse tagline get one factual sentence about what this page shows.
  if (pageDesc.length < 90) {
    pageDesc = `${pageDesc.replace(/[.\s]+$/, '')}. Full listing: features, pricing where published, and a direct link to the vendor.`;
  }

  pageTitle = stripTitleSuffix(pageTitle);
  if (pageTitle.length > TITLE_BUDGET) {
    const withoutYear = pageTitle.replace(/\s*\(2026\)\s*$/, '').trim();
    pageTitle = withoutYear.length <= TITLE_BUDGET ? withoutYear : `${toolName} Review (2026)`;
  }
  if (pageTitle.length > TITLE_BUDGET) pageTitle = `${toolName} Review`;
  if (pageTitle.length > TITLE_BUDGET) pageTitle = toolName.slice(0, TITLE_BUDGET - 1).trim() + '…';

  return {
    title: pageTitle,
    description: pageDesc,
    alternates: {
      canonical: `/tools/${slug}`,
    },
    ...socialMeta({ title: pageTitle, description: pageDesc, path: `/tools/${slug}` }),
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
  'beautiful': {
    domain: 'beautiful.ai',
    url: 'https://www.beautiful.ai',
    cleanName: 'Beautiful.ai (beautiful.ai)',
    tagline: 'Presentation software where Smart Slides keep layouts in place as content changes.',
    tags: ['Smart Slides', 'AI Deck Drafts', 'PowerPoint Exchange', 'Live Data Charts', 'Team Collaboration'],
    paragraphs: [
      'Beautiful.ai (beautiful.ai) builds presentations on Smart Slides. Each layout applies design rules automatically, so adding text or an image reflows the slide instead of breaking alignment.',
      'AI generation turns a prompt, document or link into a structured draft. The product lists more than 300 layouts, covering timelines, funnels, comparisons and data slides.',
      'Pro is a single seat at $14.50 a month billed annually. Teams costs $40 per user monthly on annual billing and adds collaboration, live data linking and shared brand settings.'
    ],
    features: [
      'Smart Slides that reflow spacing and alignment as content changes',
      'AI deck drafts from a prompt, document or link',
      'More than 300 layouts including timelines, funnels and data slides',
      'PowerPoint import and export for .pptx workflows',
      'Live data linking and shared brand settings on Teams'
    ],
  },
  'bardeen': {
    domain: 'bardeen.ai',
    url: 'https://www.bardeen.ai',
    cleanName: 'Bardeen (bardeen.ai)',
    tagline: 'Browser automation and scraping with credit-based pricing.',
    tags: ['Browser Scraper', 'Lead Enrichment', 'AI Agents', 'Scheduled Playbooks', 'Credit Pricing'],
    paragraphs: [
      'Bardeen (bardeen.ai) automates browser work without code. Playbooks scrape pages, enrich contact records and move data between apps.',
      'The free allowance is 100 credits and it expires at the end of each billing period. Basic costs $10 a month for another 100 credits, and Premium costs $50 for 1,000.',
      'Agents add judgement steps such as lead qualification, while scheduled playbooks handle recurring research and list refreshes. The site does not publish a per-action rate.'
    ],
    features: [
      'Point-and-click web scraping into structured tables',
      'Contact enrichment inside the same playbook',
      'AI agents for lead qualification and account research',
      'Scheduled runs for recurring monitoring',
      'Credit-based plans from $10 to $50 a month'
    ],
  },
  'browse': {
    domain: 'browse.ai',
    url: 'https://www.browse.ai',
    cleanName: 'Browse AI (browse.ai)',
    tagline: 'Cloud robots that extract website data and monitor pages for changes.',
    tags: ['No-Code Scraping', 'Change Monitoring', 'Prebuilt Robots', 'Spreadsheet Sync', 'API Access'],
    paragraphs: [
      'Browse AI (browse.ai) trains cloud robots to extract data from websites. You click the fields you want, and the job runs on a schedule without local code.',
      'Credits meter each run, and website caps limit how many sources a plan can watch. Free covers 50 credits and two sites, Personal $19 a month annually, and Professional $69.',
      'The platform also monitors pages for changes, which supports price tracking, listing alerts and competitor research. Premium starts at $500 a month for catalogue-scale work.'
    ],
    features: [
      'Point-and-click robot training with no code',
      'More than 200 prebuilt robots for common sites',
      'Scheduled runs and change alerts',
      'Data sync to spreadsheets plus API access',
      'Plans from free to $500 a month Premium'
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
  'adcreative': {
    domain: 'adcreative.ai',
    url: 'https://www.adcreative.ai',
    cleanName: 'AdCreative.ai (adcreative.ai)',
    tagline: 'Ad creative generation with predictive scoring across social and display formats.',
    tags: ['Ad Creative Generator', 'Creative Score', 'Product Photoshoots', 'Brand Slots', 'Multi-Format Output'],
    paragraphs: [
      'AdCreative.ai (adcreative.ai) generates banners, ad text, product scenes and video-style ads, then grades each variant with a predictive conversion score.',
      'Monthly Pro tiers cost $39, $249 and $999. They include 20, 300 and 300 credits, with one, ten and 25 brand slots respectively.',
      'The score is a ranking aid, not a guarantee. Quarterly and yearly tabs show lower promotional rates, so confirm the renewal price before subscribing.'
    ],
    features: [
      'Creative Score ranking for generated variants',
      'One brief producing social, story and display sizes',
      'Generated product scenes for e-commerce',
      'Competitor ad research',
      'Brand slots rising from one to 25 by tier'
    ],
  },
  'articleforge': {
    domain: 'articleforge.com',
    url: 'https://www.articleforge.com',
    cleanName: 'Article Forge (articleforge.com)',
    tagline: 'Automated long-form article writer with scheduling and WordPress publishing.',
    tags: ['Long-Form Writer', 'Automatic Research', 'Scheduled Publishing', 'Bulk Generation', 'API Access'],
    paragraphs: [
      'Article Forge (articleforge.com) writes long-form articles from a keyword or topic. It researches, outlines and drafts in one run, and can publish to a connected blog on a schedule.',
      'Standard costs $27 a month, or $13 billed yearly, with 25,000 words and one user. At roughly 1,500 words an article, that is about 16 posts a month.',
      'The output still needs a fact-check and an edit. Plagiarism screening is not verification, and thin automated pages are unlikely to rank for long.'
    ],
    features: [
      'Articles of about 1,500 words from a short prompt',
      'Research step before drafting',
      'Scheduled posting to a connected blog',
      'Bulk runs from a keyword list',
      'API access on the Standard tier'
    ],
  },
  'bertha': {
    domain: 'bertha.ai',
    url: 'https://bertha.ai',
    cleanName: 'Bertha AI (bertha.ai)',
    tagline: 'Discontinued WordPress and Chrome AI writing assistant.',
    tags: ['Discontinued', 'WordPress Plugin', 'Chrome Extension', 'Licences Rescinded', 'Refund Notice'],
    paragraphs: [
      'Bertha AI (bertha.ai) is closed. The homepage now states that Bertha AI is no more and that all licences have been rescinded, including the Chrome extension.',
      'There is no pricing table, checkout or renewal path left. The old pricing link redirects to the closure notice.',
      'A founder letter on the page says paying customers will be contacted about pro rata refunds. Existing installs should be deactivated rather than treated as supported.'
    ],
    features: [
      'Product status: closed, with no current support',
      'All licences rescinded according to the vendor',
      'Former WordPress, Elementor and Gutenberg assistant',
      'Chrome extension also withdrawn',
      'Refund letter published on the homepage'
    ],
  },
  'boomy': {
    domain: 'boomy.com',
    url: 'https://boomy.com',
    cleanName: 'Boomy (boomy.com)',
    tagline: 'Browser-based song generator with tiered editing and save limits.',
    tags: ['Prompt-Based Songs', 'Browser Editor', 'Free Tier', 'Monthly Plans', 'Save Library'],
    paragraphs: [
      'Boomy (boomy.com) creates songs in the browser from a style or short prompt. Tracks can be edited on the page without installing a DAW.',
      'Free includes basic editing and up to 25 saved songs. Creator costs $9.99 a month with advanced editing and 500 saves, and Pro costs $29.99 with unlimited saves.',
      'Ownership, royalty and distribution terms are not published on the pricing page. Get the licence in writing before releasing a track commercially.'
    ],
    features: [
      'Song generation from a style or idea',
      'Basic editing on Free, advanced editing on paid plans',
      'Save limits of 25, 500 or unlimited by tier',
      'Browser-only workflow with nothing to install',
      'Monthly pricing at $9.99 and $29.99'
    ],
  },
  'beyondwords': {
    domain: 'beyondwords.io',
    url: 'https://beyondwords.io',
    cleanName: 'BeyondWords (beyondwords.io)',
    tagline: 'Automated article narration and audio players for publishers.',
    tags: ['Article to Audio', 'Embeddable Player', 'Voice Cloning', 'CMS Integrations', 'Credit Billing'],
    paragraphs: [
      'BeyondWords (beyondwords.io) turns published articles into narrated audio with an embeddable player. It is built for newsrooms and content sites rather than individual podcasters.',
      'Usage is metered in credits. One credit covers one character, roughly 1,000 credits a minute, while video narration costs 50 credits a second.',
      'Pricing is quote-only: the sales form asks for company size and monthly article volume. The company cites The Irish Times, Schibsted and La Nacion as customers.'
    ],
    features: [
      'Automatic article-to-audio conversion',
      'Customisable player embedded on the page',
      'Cloned voices for a consistent narrator',
      'CMS integrations and API access',
      'Analytics on audio engagement'
    ],
  },
  'anyword': {
    domain: 'anyword.com',
    url: 'https://anyword.com',
    cleanName: 'Anyword (anyword.com)',
    tagline: 'Copywriting platform that scores variants against marketing data.',
    tags: ['Performance Predictions', 'Unlimited Copy', 'Brand Voice', 'Channel Templates', 'Blog Wizard'],
    paragraphs: [
      'Anyword (anyword.com) generates marketing copy and scores variants for likely performance. The prediction ranks options before a team spends on traffic.',
      'Copy generation is unlimited on every published tier. The metered limits are predictions, data rows, seats and workspaces.',
      'Starter costs $49 a month with one seat and 50 predictions. Data-Driven costs $99 with three seats and 100 predictions, and higher tiers are quote-only.'
    ],
    features: [
      'Predictive performance score for copy variants',
      'Unlimited words generated on every tier',
      'Brand voice profiles',
      'Templates for ads, email, landing pages and social',
      'Blog Wizard with a plagiarism checker'
    ],
  },
  'claude': {
    domain: 'claude.ai',
    url: 'https://claude.ai',
    cleanName: 'Claude (claude.ai)',
    tagline: 'Anthropic\u2019s AI assistant for writing, analysis and coding, with Artifacts and Claude Code.',
    tags: ['Claude Artifacts', 'Claude Code', 'Model Families', 'API Access', 'Connectors'],
    paragraphs: [
      'Claude (claude.ai) is Anthropic\u2019s AI assistant. It runs on the web, in desktop and mobile apps, and through an API, and it is used for writing, analysis, research and software work.',
      'Anthropic sells Claude as several model families. As of December 2026 the current releases are Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5. Plans, usage limits and prices change often, so confirm them on the vendor\u2019s pricing page.',
      'Artifacts opens generated code, documents and diagrams in a panel beside the chat. Claude Code lets developers delegate coding tasks from the terminal, desktop app or mobile app, and companion products connect Claude to Chrome, Excel, PowerPoint and Google Workspace.'
    ],
    features: [
      'Fable, Opus, Sonnet and Haiku model families, currently numbered 5.x',
      'Artifacts panel for live previews of code, documents and diagrams',
      'Claude Code for delegating coding work from the terminal, desktop or mobile',
      'Web, desktop and mobile apps plus an API',
      'Companion products for Chrome, Excel, PowerPoint and Google Workspace'
    ],
  },
  'chatgpt': {
    domain: 'chatgpt.com',
    url: 'https://chatgpt.com',
    cleanName: 'ChatGPT (chatgpt.com)',
    tagline: 'OpenAI\u2019s assistant, sold on Free, Go, Plus and Pro plans with the GPT-6 model family.',
    tags: ['GPT-6 Models', 'Free & Paid Plans', 'Reasoning Models', 'Voice & Vision', 'API Access'],
    paragraphs: [
      'ChatGPT (chatgpt.com) is OpenAI\u2019s assistant. It answers in text and voice, reads images and files, and is sold on Free, Go, Plus and Pro plans.',
      'As of December 2026 the model picker lists the GPT-6 family (Sol, Luna and Astra variants), GPT-5.6 (Sol, Sol Pro, Terra and Luna) and GPT-5 Thinking Mini. Higher tiers such as GPT-6 Astra and GPT-6.1 Sol are limited to Plus and Pro.',
      'Plans and limits change often. Confirm current pricing, usage caps and model access on the vendor\u2019s pricing page before committing.'
    ],
    features: [
      'GPT-6 and GPT-5.6 model families with named variants',
      'Free, Go, Plus and Pro subscription tiers',
      'Text, voice and image input in one interface',
      'API access through OpenAI',
      'Plan pages list exact prices and usage limits'
    ],
  },
  'deepl': {
    domain: 'deepl.com',
    url: 'https://www.deepl.com',
    cleanName: 'DeepL Translator (deepl.com)',
    tagline: 'Neural machine translation for text, documents and voice.',
    tags: ['Machine Translation', 'Document Translation', 'Glossaries', 'Translation Memory', 'DeepL API'],
    paragraphs: [
      'DeepL (deepl.com) translates text, documents and speech. It is used where output has to read naturally rather than word for word.',
      'Free allows 50,000 characters a month, one document and a five-entry glossary. Individual costs EUR 7.49 a month billed annually with 300,000 characters.',
      'Team costs EUR 24.99 per user with one million characters, and Business EUR 49.99 for unlimited characters plus translation memory. Enterprise is quoted.'
    ],
    features: [
      'Text and document translation that preserves layout',
      'Glossaries for names, products and jargon',
      'Translation memory on Business',
      'Write Pro add-on with DeepL Voice minutes',
      'API with a one-million-character developer allowance'
    ],
  },
  'huggingface': {
    domain: 'huggingface.co',
    url: 'https://huggingface.co',
    cleanName: 'Hugging Face Hub (huggingface.co)',
    tagline: 'Open model, dataset and demo hosting for AI builders.',
    tags: ['Open Models', 'Model Cards', 'Spaces', 'Inference Providers', 'Safetensors'],
    paragraphs: [
      'Hugging Face Hub (huggingface.co) hosts open models, datasets and browser demos in one place. It is also the company behind the transformers and safetensors libraries, which most open-model projects rely on.',
      'Browsing and downloading public repositories is free. PRO costs $9 per month and adds private storage, $2 of inference credits and eight times the ZeroGPU quota, while Team adds SSO, audit logs and storage regions at $20 per user.',
      'Model cards sit at the centre of the platform. They document training data, evaluation results and licence terms, and gated models add an access request. Teams use them to decide whether a checkpoint is safe to ship.'
    ],
    features: [
      'Public model and dataset hosting with model cards and licence terms',
      'Spaces for Gradio and Docker demos with shared ZeroGPU compute',
      'Inference Providers for hosted model calls from one account',
      'PRO storage, inference credits and priority ZeroGPU queue',
      'Team SSO, audit logs, resource groups and storage regions'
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
    url: 'https://www.midjourney.com',
    cleanName: 'Midjourney V8.2 (midjourney.com)',
    tagline: 'Subscription image and video generator known for distinctive, art-directed output.',
    tags: ['Image Generation', 'V8.2 Model', 'Video Generation', 'Style References', 'Moodboards'],
    paragraphs: [
      'Midjourney V8.2 (midjourney.com) generates images and short videos from text prompts. V8.2 is the current release, and Midjourney says it improves aesthetics, image quality and personalization, especially for profiles with many rating points.',
      'The web editor handles prompting, upscaling, folders and galleries, while Discord remains available for community prompt sharing. Style references copy the look of an image, character references keep a face consistent, and moodboards steer a project.',
      'Plans run from $10 to $120 per month with a 20% discount for yearly billing. Fast GPU time is the main allowance, Relax mode is unlimited for images from Standard, and stealth mode is limited to Pro and Mega.'
    ],
    features: [
      'V8.2 image model with improved aesthetics and personalization',
      'Short video generation with SD output on Basic and HD on paid tiers',
      'Style, character and moodboard controls for consistent art direction',
      'Web editor with folders, galleries and inpainting tools',
      'Commercial terms included, with Pro or Mega required above $1M revenue'
    ],
  },
  'perplexity': {
    domain: 'perplexity.ai',
    url: 'https://www.perplexity.ai',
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
    tagline: 'Voice notes rewritten into structured text, sold as fixed-term passes.',
    tags: ['Voice Notes', 'Rewrite Presets', 'SuperSummaries', 'Audio Uploads', 'Prime Passes'],
    paragraphs: [
      'AudioPen (audiopen.ai) turns unscripted speech into written notes. It rewrites the transcript into structured text instead of preserving every hesitation.',
      'There is no monthly subscription. Prime passes cost $33 for three months, $99 a year or $159 for two years, with unlimited recordings of up to 15 minutes.',
      'Free recordings stop at three minutes and exclude uploads and SuperSummaries. The paid passes add 100 MB uploads and unlimited rewrites.'
    ],
    features: [
      'Speech converted into organised written notes',
      'Unlimited rewrites on Prime',
      'SuperSummaries that combine several notes',
      'Audio uploads up to 100 MB',
      'Voice typing into other fields'
    ],
  },
  'beatoven': {
    domain: 'beatoven.ai',
    url: 'https://www.beatoven.ai',
    cleanName: 'Beatoven.ai (beatoven.ai)',
    tagline: 'Royalty-free background music and sound effects generated from text.',
    tags: ['Text to Music', 'Text to SFX', 'Music Search', 'Non-Exclusive Licence', 'Minute-Based Plans'],
    paragraphs: [
      'Beatoven.ai (beatoven.ai) composes royalty-free background music from a description of mood, genre and length. It targets video editors and podcasters rather than full song production.',
      'Plans are sold in download minutes: $6 for 15 minutes, $10 for 30 and $20 for 60. The free plan allows five generations.',
      'The licence is non-exclusive and perpetual for video or audio content, and it permits monetising that content. It does not grant exclusive ownership.'
    ],
    features: [
      'Music generated from mood and genre prompts',
      'Text-to-SFX generation',
      'AI music search for existing tracks',
      'Non-exclusive perpetual licence with monetisation',
      'Plans metered in download minutes'
    ],
  },
  'audioshake': {
    domain: 'audioshake.ai',
    url: 'https://audioshake.ai',
    cleanName: 'AudioShake (audioshake.ai)',
    tagline: 'Stem separation for producers, labels and sync teams.',
    tags: ['Stem Separation', 'Vocal Isolation', 'WAV Output', 'API Access', 'Indie Plans'],
    paragraphs: [
      'AudioShake (audioshake.ai) separates a finished mix into individual stems. Producers send a track and receive vocals, drums, bass and other parts as separate files.',
      'Indie plans cost $20 for four stems, $39 for ten and $60 for twenty a month. Output is 44.1 kHz at 128 kbps, with bit depth matched to the input.',
      'The API bills per minute of source audio for each target model. High-volume catalogues and live use go through enterprise terms.'
    ],
    features: [
      'Mix separation into vocals, drums, bass and more',
      'WAV and MP3 output',
      'Input bit depth preserved at 44.1 kHz',
      'Per-minute API billing',
      'Self-serve Indie plans from $20 a month'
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
    url: 'https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation',
    cleanName: 'OpenAI Sora (sora.com)',
    tagline: "OpenAI's text-to-video app, discontinued in 2026.",
    tags: ['Closed 26 Apr 2026', 'API shut down 24 Sep 2026', 'Storyboard', 'Remix', 'Cameo'],
    paragraphs: [
      "Sora was OpenAI's text-to-video app. It generated short clips from text prompts and still images, then let people edit them with Storyboard, Remix, Blend and Loop.",
      'The web and app experiences were discontinued on 26 April 2026. The API followed on 24 September 2026. Visiting sora.com now returns a page that tells users to export their data.',
      'Existing users can export content during the posted window. OpenAI says remaining Sora data will be permanently deleted. The company lists no direct replacement for the product.'
    ],
    features: [
      'Web and app discontinued on 26 April 2026',
      'API discontinued on 24 September 2026',
      'Storyboard sequenced shots into a scene',
      'Remix and Blend reworked existing clips',
      'Cameo placed a consistent likeness in new scenes',
      'Export window for existing Sora content'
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
    tagline: 'Discontinued browser demo of goal-driven autonomous agents.',
    tags: ['Discontinued', 'Autonomous Agent', 'Goal Decomposition', 'Browser Demo', 'Sunset 2025'],
    paragraphs: [
      'AgentGPT (agentgpt.reworkd.ai) is a browser demo that breaks a goal into tasks and attempts them in sequence. Reworkd announced a sunset for February 6, 2025.',
      'There is no pricing page or paid tier. The free interface shows a limit of five runs and offers no upgrade path.',
      'The demo may still load, but it has no support commitment or roadmap. Treat it as a historical example rather than a production tool.'
    ],
    features: [
      'Product status: sunset announced for February 6, 2025',
      'Goal-to-task decomposition in the browser',
      'Five free runs with no upgrade path',
      'No export, audit log or permission model',
      'No pricing or commercial licence'
    ],
  },
  'whisper': {
    domain: 'openai.com',
    url: 'https://openai.com/research/whisper',
    cleanName: 'OpenAI Whisper (openai.com)',
    tagline: 'Open speech recognition model with a paid hosted API.',
    tags: ['Speech Recognition', 'Open Weights', 'Multilingual', 'Timestamps', 'Hosted API'],
    paragraphs: [
      'Whisper (openai.com) transcribes speech, translates it into English and detects the spoken language. The code and weights are released under the MIT licence.',
      'The hosted API costs $0.006 per minute, about $0.36 an hour. GPT-4o transcribe is also $0.006 a minute, the mini variant $0.003 and realtime Whisper $0.017.',
      'Self-hosting removes per-minute fees but needs hardware. Large needs roughly 10 GB of VRAM and turbo about 6 GB, and API uploads are capped at 25 MB.'
    ],
    features: [
      'Open weights under the MIT licence',
      '98 languages listed in the API guide',
      'Translation of non-English speech into English',
      'Model sizes from 39 million to 1.55 billion parameters',
      'Hosted transcription at $0.006 per minute'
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
    cleanName: 'Suno v6 (suno.com)',
    tagline: 'Generative music studio turning prompts and lyrics into complete songs.',
    tags: ['Generative AI Music', 'v6 Models', 'Stem Separation', 'Suno Studio', 'Commercial Rights'],
    paragraphs: [
      'Suno v6 (suno.com) turns a written prompt or your own lyrics into a finished song with vocals and instruments. The current models are v6, v6-wild and v6-mini, and paid plans can train custom models on your own catalog.',
      'Free gives 50 credits per day with no downloads and no commercial rights. Pro adds 2,500 monthly credits, 20 downloads, commercial use and two stem modes. Premier adds Studio with MIDI, effects and automation, plus 10,000 credits and 60 downloads.',
      'Paid plans accept audio uploads, so you can record a melody and build around it. Queue priority and up to ten simultaneous songs matter when a deadline is close, and stem separation lets producers finish a mix in a DAW.'
    ],
    features: [
      'Three v6 models for balanced, experimental and free-tier generation',
      'Commercial rights and downloads on Pro and Premier subscriptions',
      'Two stem modes on Pro and an advanced split on Premier',
      'Suno Studio with MIDI, effects, automation and custom plugin design',
      'Voice recording and custom models on paid plans'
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
    url: 'https://www.cursor.com',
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
    tagline: 'Voice AI platform for speech synthesis, cloning, dubbing and agents.',
    tags: ['Text to Speech', 'Voice Cloning', 'Dubbing Studio', 'Voice Agents', 'Audio API'],
    paragraphs: [
      'ElevenLabs (elevenlabs.io) is a voice platform built around text to speech. It also covers speech to text, sound effects, music, voice cloning, dubbing and a studio for long-form projects, using the Eleven v4 and v3 models.',
      'Free includes 10,000 credits each month. Starter at $6 adds a commercial licence, instant cloning and Dubbing Studio, while Creator at $22 adds professional cloning and extra credits. Pro at $99 raises audio quality and API output.',
      'Scale at $299 adds three seats and three professional clones, and Business at $990 adds ten seats, ten clones and low-latency pricing. Enterprise is quoted by sales with HIPAA terms and custom concurrency.'
    ],
    features: [
      'Text to speech with the Eleven v4 and v3 voice models',
      'Instant cloning from Starter and professional cloning from Creator',
      'Dubbing Studio with glossary rules for brand names',
      'Studio project management for audiobooks and podcasts',
      'API with 44.1kHz PCM output on Pro'
    ],
  },
  'aider': {
    domain: 'aider.chat',
    url: 'https://aider.chat',
    cleanName: 'Aider AI (aider.chat)',
    tagline: 'Open-source terminal pair programmer that edits and commits your repository.',
    tags: ['Terminal Agent', 'Git Commits', 'Repo Map', 'Multi-File Edits', 'Apache 2.0'],
    paragraphs: [
      'Aider (aider.chat) is an open-source pair programmer that runs in the terminal. It edits files in a local Git repository and commits each change with a generated message.',
      'The software is Apache 2.0 licensed and has no subscription. You connect a model provider and pay that provider for API usage.',
      'A repository map gives the model the codebase context it needs, and a test loop can run linters and fix failures. It supports more than 100 languages.'
    ],
    features: [
      'Edits applied directly inside a local Git repository',
      'Automatic commits with descriptive messages',
      'Repository map for codebase context',
      'Test and lint loop that fixes failures',
      'Free under Apache 2.0; you pay only for model usage'
    ],
  },
  'groq': {
    domain: 'groq.com',
    url: 'https://groq.com',
    cleanName: 'Groq LPU Inference Engine (groq.com)',
    tagline: 'Fast inference cloud running open models on custom LPU hardware.',
    tags: ['LPU Inference', 'GPT-OSS Models', 'OpenAI-Compatible API', 'Whisper STT', 'Low Latency'],
    paragraphs: [
      'Groq LPU Inference Engine (groq.com) runs open models on custom inference chips and sells the output through GroqCloud. The company calls the processor the LPU, and its newer LPX design works alongside Nvidia GPUs.',
      'GPT-OSS 120B runs at roughly 500 tokens per second for $0.15 per million input tokens and $0.60 per million output tokens. The smaller GPT-OSS 20B reaches about 1,000 tokens per second at half that price.',
      'The API follows the OpenAI format at api.groq.com/openai/v1, so most SDKs switch with a base URL change. Whisper handles transcription from $0.04 per audio hour, and Orpheus provides text to speech.'
    ],
    features: [
      'GPT-OSS 120B at about 500 tokens per second',
      'GPT-OSS 20B at about 1,000 tokens per second',
      'OpenAI-compatible endpoint for drop-in migration',
      'Whisper large-v3 transcription at $0.111 per hour',
      'Performance, flex and batch service tiers'
    ],
  },
  'deepseek': {
    domain: 'deepseek.com',
    url: 'https://www.deepseek.com',
    cleanName: 'DeepSeek (deepseek.com)',
    tagline: 'Low-cost API for DeepSeek models with a 1M-token context window.',
    tags: ['DeepSeek V4', '1M Context', 'Thinking Mode', 'OpenAI-Compatible', 'Off-Peak Pricing'],
    paragraphs: [
      'DeepSeek (deepseek.com) is a lab that publishes open models and sells API access at low prices. Its earlier V3 and R1 models have been superseded by the V4 family.',
      'The current API serves deepseek-flash and deepseek-v4-pro, both with a 1M-token context window and up to 384K output tokens. Flash accepts images, while Pro focuses on harder reasoning and does not take image input.',
      'Pricing splits into peak and off-peak windows, and off-peak rates are half price. Flash starts at $0.15 per million input tokens off-peak, and Pro at $0.66. Both work with OpenAI-style and Anthropic-style endpoints.'
    ],
    features: [
      'deepseek-flash with vision and 1M-token context',
      'deepseek-v4-pro for harder reasoning tasks',
      'Off-peak rates at half the peak price',
      'OpenAI and Anthropic API formats',
      'Search and fetch APIs billed per request'
    ],
  },
  'notion-ai': {
    domain: 'notion.com',
    url: 'https://www.notion.com',
    cleanName: 'Notion AI (notion.com)',
    tagline: 'Workspace assistant with agents, meeting notes and enterprise search.',
    tags: ['Workspace AI', 'Notion Agent', 'AI Meeting Notes', 'Enterprise Search', 'Custom Agents'],
    paragraphs: [
      'Notion AI (notion.com) is the assistant built into Notion. It answers questions about your pages, drafts text, summarises meetings and runs multi-step tasks through agents. It is sold with Notion plans rather than as a separate product.',
      'In 2026 AI is included with Business at $20 per seat on yearly billing, or $24 month to month. That tier adds Notion Agent, custom agents, AI Meeting Notes and Enterprise Search, plus 1,500 Standard and 500 Select credits each month.',
      'Plus at $10 per seat yearly includes only a trial of Notion AI, and Free has no AI features. Because the assistant reads the workspace, its answers cite the pages it used, which makes checking a claim far easier.'
    ],
    features: [
      'Answers grounded in your own pages and databases',
      'Notion Agent for multi-step work across a workspace',
      'Custom agents for repeated jobs',
      'AI Meeting Notes with transcripts and action items',
      'Enterprise Search across connected tools, in beta'
    ],
  },
  'zapier': {
    domain: 'zapier.com',
    url: 'https://zapier.com',
    cleanName: 'Zapier (zapier.com)',
    tagline: 'No-code automation platform with AI orchestration and agents.',
    tags: ['Workflow Automation', 'AI Orchestration', 'Multi-Step Zaps', 'Zapier MCP', 'Agents'],
    paragraphs: [
      'Zapier (zapier.com) connects apps so an event in one triggers actions in another. A Zap watches for a trigger, runs steps in order and logs each run, and in 2026 the company positions the platform as an AI orchestration layer.',
      'Free includes 100 tasks per month and two-step Zaps. Professional starts at $19.99 per month for 750 tasks on yearly billing, and Team starts at $69 per month for 2,000 tasks and 25 users.',
      'Tasks are shared across Zaps, AI steps, code, MCP and the SDK. Agents and Chatbots are paid add-ons, and yearly billing saves up to 33%. Enterprise adds unlimited users, advanced permissions and observability.'
    ],
    features: [
      'Multi-step Zaps with filters, paths and webhooks',
      'One shared task pool for workflows, AI steps and MCP',
      'Zapier Agents and Chatbots as add-ons',
      'Tables for data and Forms for intake',
      'SSO and shared workspaces on Team'
    ],
  },
  'make': {
    domain: 'make.com',
    url: 'https://www.make.com',
    cleanName: 'Make (make.com)',
    tagline: 'Visual automation canvas with credit-based pricing.',
    tags: ['Visual Automation', 'Credit Pricing', 'Routers & Filters', 'Error Handlers', 'AI Provider'],
    paragraphs: [
      'Make (make.com), formerly Integromat, builds automations on a visual canvas. You place modules for apps, connect routers and filters, and watch data move before a scenario runs.',
      'Free includes 1,000 credits per month. Core starts at 10,000 credits for $16 per month, or $12 on annual billing. Pro starts at $28 monthly and Teams at $51, with annual rates of $21 and $38.',
      'Most actions cost one credit, while advanced AI steps can cost more. Routers and error handlers are free, credits expire at the end of the term, and scenarios pause when the balance reaches zero.'
    ],
    features: [
      'Visual scenario builder with routers and filters',
      'Free error handlers for rollback, resume and ignore',
      'Credit-based billing with extra bundles',
      'AI Provider modules for drafting and extraction',
      'Automatic top-ups on Core, Pro and Teams'
    ],
  },
  'runway': {
    domain: 'runway.com',
    url: 'https://runway.com',
    cleanName: 'Runway (runway.com)',
    tagline: 'Generative video platform now led by the Gen-4.5 model.',
    tags: ['Gen-4.5 Video', 'AI Video Editing', 'App Studio', 'Runway MCP', '4K Upscale'],
    paragraphs: [
      'Runway (runway.com) is a generative video platform for filmmakers and marketers. Gen-3 Alpha, the model this listing was created for, has been superseded, and the current flagship is Gen-4.5.',
      'Gen-4.5 uses 12 credits per second of video. Standard costs $15 per month or $12 yearly with 625 credits, Pro is $35 or $28 with 2,250 credits, and Max is $95 or $76 with 9,500 credits and rollover.',
      'Paid plans reach the full model set, including Aleph 2.0, Kling 4.0, Seedance 2.5 and Nano Banana Pro. App Studio builds creative apps on those models, and Runway MCP connects them to AI clients.'
    ],
    features: [
      'Gen-4.5 video generation at 12 credits per second',
      'Access to Aleph 2.0, Kling 4.0 and Seedance models',
      'App Studio for custom creative tools',
      'Runway MCP for AI client integration',
      '4K upscaling, with ProRes and HDR on Max'
    ],
  },
  'superhuman': {
    domain: 'superhuman.com',
    url: 'https://superhuman.com',
    cleanName: 'Superhuman AI (superhuman.ai)',
    tagline: 'Blazing fast AI email client engineered to save 4+ hours each week.',
    tags: ['Email Automation', 'Instant Reply', 'Split Inbox', 'Auto Labels', 'Productivity'],
    paragraphs: [
      'Superhuman AI (superhuman.ai) is an ultra-fast email client built for founders, executives, and high-volume teams. It helps professionals process their inboxes twice as fast.',
      'The platform learns your personal writing cadence to generate context-aware instant reply drafts. With built-in split inbox organization and automated auto labels, high-priority threads stand out immediately.',
      'Keyboard shortcuts, automated thread summarization, and team read statuses remove friction from daily communication across Gmail and Outlook.'
    ],
    features: [
      'Context-aware instant reply generation matching your natural tone',
      'Automated auto labels and split inbox triage for VIP threads',
      'One-click instant thread summarization for long message chains',
      'Voice dictation with automated grammar and punctuation formatting',
      'Sub-100ms keyboard navigation with full offline capability'
    ],
  },
  'devin': {
    domain: 'devin.ai',
    url: 'https://devin.ai',
    cleanName: 'Devin AI (Cognition)',
    tagline: 'Autonomous software engineering agent that plans, codes, tests and opens pull requests.',
    tags: ['Autonomous Coding', 'Pull Requests', 'Cloud Sessions', 'Model Choice', 'Workflow Integrations'],
    paragraphs: [
      'Devin AI (devin.ai) is Cognition\u2019s autonomous software engineering agent. It takes a written task, maps the repository, writes a plan, edits files, runs commands and checks the result before opening a pull request.',
      'Sessions run in Cognition\u2019s cloud or on your own machine, and Devin tests builds in its own browser. It picks up work from Slack or Teams threads, Linear and Jira tickets, and repositories on GitHub, GitLab and Bitbucket.',
      'The pricing page lists Cognition\u2019s SWE-2 model alongside models from OpenAI, Anthropic and Google. Plans are Free, Pro at $20 per month and Max at $200 per month, with daily and weekly usage allowances.'
    ],
    features: [
      'Cloud or local sessions that test builds in Devin\u2019s own browser',
      'Plan, edit, run and verify work before opening a pull request',
      'Triggers from Slack, Teams, Linear, Jira and failed CI runs',
      'Model choice across SWE-2 and models from OpenAI, Anthropic and Google',
      'Free, Pro ($20/month) and Max ($200/month) plans with usage allowances'
    ],
  },
  'github-copilot': {
    domain: 'github.com',
    url: 'https://github.com/features/copilot',
    cleanName: 'GitHub Copilot',
    tagline: 'AI pair programmer with inline completions, chat, pull request review and a cloud agent.',
    tags: ['Inline Completions', 'Copilot Chat', 'Agent Mode', 'PR Review', 'Cloud Agent'],
    paragraphs: [
      'GitHub Copilot (github.com/features/copilot) is GitHub\u2019s AI pair programmer. It suggests the next line or block as you type, including next edit suggestions, and its chat runs inside VS Code, Visual Studio, JetBrains IDEs, Eclipse and Xcode.',
      'Agent mode can edit multiple files, run commands and call MCP tools. On GitHub you can request Copilot as a pull request reviewer, and it labels comments by severity so blocking issues stand out.',
      'Assign an issue to Copilot and it works in a cloud environment before opening a pull request. The Free plan includes 2,000 completions per month, while paid plans list completions as unlimited.'
    ],
    features: [
      'Inline completions and next edit suggestions as you type',
      'Copilot Chat in VS Code, Visual Studio, JetBrains IDEs, Eclipse and Xcode',
      'Agent mode that edits files, runs commands and calls MCP tools',
      'Pull request reviews with high, medium and low severity labels',
      'Cloud agent that takes an assigned issue through to a pull request'
    ],
  },
  'gemini-advanced': {
    domain: 'gemini.google.com',
    url: 'https://gemini.google.com',
    cleanName: 'Google Gemini Advanced',
    tagline: 'Paid Gemini tiers with Gemini 4 Argon, Deep Research, Canvas and Workspace integration.',
    tags: ['Gemini 4 Argon', 'Deep Research', 'Canvas', 'Gems & Skills', 'Workspace Integration'],
    paragraphs: [
      'Google Gemini Advanced (gemini.google.com) is the paid tier of Google\u2019s Gemini app. Google AI Pro costs $19.99 per month and adds Gemini 4 Argon, the Pro and Flash models, 1,000 Flow credits and 5 TB of storage.',
      'Deep Research builds a plan, reads across Google Search and optional Workspace sources, and returns a report that Google says usually takes five to ten minutes. Canvas opens a workspace beside the chat for documents, slides, code or small apps.',
      'Skills are reusable instructions Gemini can apply automatically or you can call with a slash. Google is moving Gems to skills for personal accounts starting in November 2026.'
    ],
    features: [
      'Gemini 4 Argon, Pro and Flash models on the AI Pro tier',
      'Deep Research reports built from Search and optional Workspace sources',
      'Canvas workspace for documents, slides, code and small apps',
      'Skills that apply reusable instructions automatically or on demand',
      'Gemini inside Gmail, Docs and Vids on paid plans'
    ],
  },
  'superhuman-ai': {
    domain: 'superhuman.com',
    url: 'https://superhuman.com',
    cleanName: 'Superhuman AI',
    tagline: 'AI email client and writing assistant from the company that rebranded from Grammarly.',
    tags: ['AI Email Client', 'Split Inbox', 'Instant Reply', 'Auto Labels', 'Writing Assistant'],
    paragraphs: [
      'Superhuman AI (superhuman.com) is the AI email and writing product from the company that rebranded from Grammarly to Superhuman in late 2025. Its mail client is built for people who work through a high volume of email.',
      'Split inbox sections group VIPs, teammates and connected tools at the top of the inbox. Instant Reply shows three draft responses at the bottom of the latest message, and Auto Labels sort incoming mail by context.',
      'Go works in the browser, on desktop and on mobile, offering inline suggestions, chat about the page on screen, and agents that prepare meetings or draft email. Superhuman Mail requires a Gmail or Outlook account.'
    ],
    features: [
      'Split inbox sections for VIPs, teammates and connected tools',
      'Instant Reply drafts three replies you can preview with Tab',
      'Auto Labels that sort mail into Marketing, News, Pitch or Social',
      'Go assistant with inline suggestions, page chat and meeting prep',
      'Writing assistance carried over from Grammarly'
    ],
  },
  'topaz-labs': {
    domain: 'topazlabs.com',
    url: 'https://www.topazlabs.com',
    cleanName: 'Topaz Labs (topazlabs.com)',
    tagline: 'Image and video enhancement suite with local rendering and optional cloud processing.',
    tags: ['Photo Denoise', 'Video Upscaling', 'Gigapixel 16x', 'Cloud Credits', 'Local Rendering'],
    paragraphs: [
      'Topaz Labs (topazlabs.com) makes enhancement software for photos and video. Topaz Photo handles denoise, sharpening and upscaling, while Topaz Video restores and enlarges footage.',
      'The 2026 lineup is sold as Topaz Studio, which bundles Photo, Video and Gigapixel. Desktop apps render locally without a cap, and cloud rendering uses monthly video credits.',
      'Subscriptions run from $149 to $799 per year depending on the app or bundle. Cloud exports are capped by resolution, and commercial rights differ between tiers.'
    ],
    features: [
      'Topaz Photo tools for denoise, sharpen, upscale, face recovery, object removal and text preservation',
      'Topaz Video models including Starlight, Proteus, Rhea and Iris for upscaling and restoration',
      'Frame interpolation, stabilisation and SDR-to-HDR conversion for video workflows',
      'Gigapixel upscaling listed at up to 16 times the original pixel count',
      'Unlimited local rendering on Mac and PC, with cloud credits on Studio plans'
    ],
  },
  'arize': {
    domain: 'arize.com',
    url: 'https://arize.com',
    cleanName: 'Arize AI (arize.com)',
    tagline: 'AI observability and evaluation platform for language models and agents, plus open-source Phoenix.',
    tags: ['LLM Tracing', 'Agent Evaluation', 'OpenTelemetry', 'Cost Tracking', 'Arize Phoenix'],
    paragraphs: [
      'Arize AI (arize.com) is an observability platform for AI applications. It records traces from model and tool calls, then supports evaluation and failure analysis.',
      'Arize AX is the commercial product. Arize Phoenix is a separate open-source option for local tracing and evaluation, licensed under ELv2.',
      'AX Free includes 25,000 spans and 1 GB of ingestion a month with 15-day retention. AX Pro costs $50 per month with higher caps, and Enterprise adds self-hosting.'
    ],
    features: [
      'OpenTelemetry-compatible tracing for agents, tools and model calls',
      'Token, latency and cost tracking for each request and step',
      'Evaluations, experiments and human annotation queues',
      'Signal issue detection with the Alyx investigation agent',
      'Open-source Phoenix option for local or Docker-based tracing'
    ],
  },
  'autodraw': {
    domain: 'autodraw.com',
    url: 'https://www.autodraw.com',
    cleanName: 'AutoDraw (autodraw.com)',
    tagline: 'Free Google drawing tool that replaces rough sketches with artist-made illustrations.',
    tags: ['Free Drawing Tool', 'Sketch Recognition', 'Google Creative Lab', 'No Install', 'Browser Only'],
    paragraphs: [
      'AutoDraw (autodraw.com) is a free drawing tool from Google Creative Lab. It guesses what you are sketching and offers a cleaner illustration to replace the outline.',
      'The tool uses the same recognition technology as QuickDraw. It can suggest hundreds of drawings, covering common objects and icons rather than specialised art.',
      'There is no account, install or payment. Everything runs in the browser, and the official page does not publish export formats or commercial-use terms.'
    ],
    features: [
      'Sketch recognition that suggests matching illustrations as you draw',
      'Artist-drawn replacements for rough outlines and shapes',
      'Works on phone, tablet, laptop and desktop in a browser',
      'No download, sign-in or payment required',
      'Simple canvas for quick diagrams, worksheets and slide icons'
    ],
  },
  'girlfriendgpt': {
    domain: 'gptgirlfriend.online',
    url: 'https://www.gptgirlfriend.online/',
    cleanName: 'GIRLFRIENDGPT (gptgirlfriend.online)',
    tagline: 'Adults-only AI companion platform for character chat, custom personas, voice and images.',
    tags: ['AI Companion', '18+ Only', 'Custom Characters', 'Voice Chat', 'AI Images'],
    paragraphs: [
      'GIRLFRIENDGPT (gptgirlfriend.online) is an 18+ AI companion service operated by NextDay AI Incorporated. Users chat with characters, create their own and add voice or images.',
      'Pricing is not published. Subscription tiers named Premium, Deluxe and Elite appear after login, and the Terms describe 5,000 to 20,000 monthly credits depending on tier.',
      'Free accounts are capped at two or three characters and roughly 10 to 20 messages. The platform is strictly for adults and prohibits content involving minors.'
    ],
    features: [
      'Text roleplay with a library of community characters',
      'Custom character creation for personal personas',
      'Voice chat and in-chat calls on paid tiers',
      'AI image and selfie generation',
      'Mobile apps alongside the browser version'
    ],
  },
  'axiom': {
    domain: 'axiom.ai',
    url: 'https://axiom.ai',
    cleanName: 'Axiom (axiom.ai)',
    tagline: 'No-code browser automation with cloud runners, desktop execution and runtime pricing.',
    tags: ['Browser Automation', 'No-Code Scraping', 'Cloud Runners', 'MCP Server', 'Scheduled Bots'],
    paragraphs: [
      'Axiom (axiom.ai) builds browser bots without code. You record or describe a routine, and the service repeats it in the cloud or on a local desktop.',
      'Plans are priced by runtime hours. Starter costs $15 a month for five hours, and the top Ultimate tier costs $250 for 250 hours.',
      'Cloud concurrency and single-run time limits rise with the plan. Desktop runs have unlimited concurrency and no time limit, which suits heavy one-off jobs.'
    ],
    features: [
      'Chrome extension builder for click-and-type bot recording',
      'Bots generated from a natural-language description',
      'Cloud and desktop execution with scheduling',
      'Chrome, Step and Orchestrate APIs plus an MCP server',
      'Two-factor and TOTP login handling for restricted sites'
    ],
  },
  'appicons-ai': {
    domain: 'appicons.ai',
    url: 'https://appicons.ai',
    cleanName: 'AppIcons AI (appicons.ai)',
    tagline: 'Prompt-to-icon generator with one-time credits and store-ready export packs.',
    tags: ['App Icon Generator', 'One-Time Credits', 'Xcode Assets', 'Android Icons', 'Favicons'],
    paragraphs: [
      'AppIcons AI (appicons.ai) generates app icons from text prompts. It is aimed at indie developers who need a full icon set without commissioning a designer.',
      'Credits are sold in one-time packs rather than a subscription. Prices run from $5 for 40 credits to $45 for 600.',
      'Exports include an Xcode AppIcon set with iOS 18 dark and tinted variants, Android adaptive and themed icons, and web favicons. Commercial use is permitted.'
    ],
    features: [
      'Prompt-based icon generation with a three-option guided round',
      'AI edit and background removal for refining a concept',
      'Xcode AppIcon set with iOS 18 dark and tinted icons',
      'Android adaptive, round and themed launcher assets',
      'Web favicon pack included with the store exports'
    ],
  },
  'pika-labs': {
    domain: 'pika.art',
    url: 'https://pika.art',
    cleanName: 'Pika (pika.art)',
    tagline: 'Browser video studio with Pika 2.5, Pikaframes and hosted third-party video models.',
    tags: ['AI Video', 'Pika 2.5', 'Pikaframes', 'Motion Transfer', 'Credit Packs'],
    paragraphs: [
      'Pika (pika.art) is a browser studio for AI video. It generates clips from text or images, extends them, transfers motion and swaps objects.',
      'The first-party model is Pika 2.5, with Pikaframes for frame-based motion. The studio also hosts third-party models such as Seedance 2.5, Wan 3.0 and MiniMax H3.',
      'Plans start at $10 a month for 900 credits and rise to $95 for 8,550. Free accounts get no monthly credits or commercial licence, and plan credits do not roll over.'
    ],
    features: [
      'Text-to-video and image-to-video generation with Pika 2.5',
      'Pikaframes for motion built around supplied frames',
      'Extend Video, Motion Transfer, Swap Anything and Product Ad tools',
      'Access to third-party models including Seedance, Wan and MiniMax',
      'Image, music, speech and sound-effect studios in the same account'
    ],
  },
  'jasper-ai': {
    domain: 'jasper.ai',
    url: 'https://www.jasper.ai',
    cleanName: 'Jasper AI (jasper.ai)',
    tagline: 'Marketing AI platform built on brand and product context, Canvas and purpose-built agents.',
    tags: ['Brand IQ', 'Product IQ', 'Jasper Agents', 'Jasper Grid', 'Marketing Copy'],
    paragraphs: [
      'Jasper AI (jasper.ai) is a marketing platform rather than a general chatbot. Jasper IQ stores brand voice, product facts and audience rules for reuse across drafts.',
      'Canvas is the writing surface, and Agents handle repeatable marketing jobs such as research, translation and generative engine optimisation.',
      'Pro costs $69 a month, or $59 on yearly billing, with one seat, two Brand Voices, five Knowledge assets and three Audiences. Business is custom priced.'
    ],
    features: [
      'Brand IQ for voice, style and visual guidelines',
      'Product IQ and Knowledge assets for approved facts',
      'Canvas for on-brand long-form and campaign drafts',
      'Purpose-built marketing agents, with custom agents on Business',
      'Jasper Grid for scaled campaigns across locales, listed at 27 languages'
    ],
  },
  'descript': {
    domain: 'descript.com',
    url: 'https://www.descript.com',
    cleanName: 'Descript (descript.com)',
    tagline: 'Text-based video and podcast editor with the Underlord AI co-editor.',
    tags: ['Transcript Editing', 'Underlord AI', 'Studio Sound', 'Filler Word Removal', 'AI Dubbing'],
    paragraphs: [
      'Descript (descript.com) edits video and podcasts by editing a transcript. Deleting a sentence removes the matching audio or video from the timeline.',
      'Underlord is the AI co-editor. It removes filler words, creates clips and drafts content, drawing on the AI credit allowance for the plan.',
      'Hobbyist costs $16 per person monthly on annual billing with 10 media hours, Creator $24 with 30 hours, and Business $50 with 40 hours. Free is capped at 60 minutes.'
    ],
    features: [
      'Transcript-based editing that cuts footage when text is deleted',
      'Studio Sound cleanup for room noise and uneven levels',
      'Underlord AI for filler removal, clips and drafting',
      'Transcription in 25 languages and dubbing in more than 30',
      'AI avatars, captions and audiograms for publishing'
    ],
  },
  'replit-agent': {
    domain: 'replit.com',
    url: 'https://replit.com',
    cleanName: 'Replit Agent (replit.com)',
    tagline: 'Browser-based agent that builds, tests and deploys apps from a chat prompt.',
    tags: ['Chat-to-App', 'Browser Testing', 'Instant Deployment', 'Databases', 'Collaboration'],
    paragraphs: [
      'Replit Agent (replit.com) builds apps from a chat prompt inside the browser. It writes code, runs it, tests the result and can deploy the finished project.',
      'The agent sits inside a wider platform that adds hosting, databases and collaboration. Agent effort is metered through a credit balance.',
      'Core costs $20 a month, or $18 billed yearly, with $20 towards stronger models. Pro costs $100, or $90 yearly, with $100 of model credit and up to 15 collaborators.'
    ],
    features: [
      'Natural-language app creation inside the browser',
      'Agent testing that runs the app and checks behaviour',
      'Instant deployment from the workspace',
      'Databases and integrations managed in the platform',
      'Database rollback for 28 days on the Pro plan'
    ],
  },
  'akkio': {
    domain: 'akkio.com',
    url: 'https://www.akkio.com',
    cleanName: 'Akkio (akkio.com)',
    tagline: 'Enterprise AI analytics for media agencies and retail media networks.',
    tags: ['Media Analytics', 'Audience Agent', 'Strategy Agent', 'Forecasting', 'Embedded Analytics'],
    paragraphs: [
      'Akkio (akkio.com) is an AI analytics platform for media agencies and retail media networks. It packages data preparation, forecasting and campaign analysis into agents.',
      'The product includes Audience and Strategy agents, Chat Explore for natural-language queries, generative reports and Chat Data Prep.',
      'Akkio sells a single enterprise plan with custom pricing. It can be deployed as SaaS or embedded in another product, and no public price or usage cap is listed.'
    ],
    features: [
      'Audience Agent for segmentation and audience building',
      'Strategy Agent for campaign planning and measurement',
      'Chat Explore for natural-language data queries',
      'Forecasting, generative reports and Chat Data Prep',
      'SaaS or embedded deployment with premium support'
    ],
  },
  'bluewillow': {
    domain: 'bluewillow.ai',
    url: 'https://www.bluewillow.ai',
    cleanName: 'BlueWillow (bluewillow.ai)',
    tagline: 'Free AI image generator with a browser studio, now running on LimeWire.',
    tags: ['Free Image Generator', 'LimeWire', 'Browser Studio', 'Discord Community', 'Upscaling'],
    paragraphs: [
      'BlueWillow (bluewillow.ai) is a free AI image generator that now runs on LimeWire. It offers a browser studio and a Discord community instead of a standalone bot.',
      'The tool targets logos, characters, photoreal images, backgrounds and textures, with square output by default and wider or taller framings available.',
      'Generation is free without a card. Paid LimeWire plans add more generations, higher resolution and commercial use, but BlueWillow publishes no prices of its own.'
    ],
    features: [
      'Prompt-to-image generation in the browser without Discord',
      'Styles for logos, brand marks, characters and textures',
      'Square, wider and taller aspect ratios',
      'Upscaler for print-resolution output',
      'Multiple models available through the LimeWire studio'
    ],
  },
  'assemblyai': {
    domain: 'assemblyai.com',
    url: 'https://www.assemblyai.com',
    cleanName: 'AssemblyAI (assemblyai.com)',
    tagline: 'Speech AI API for batch and streaming transcription, understanding and text to speech.',
    tags: ['Speech-to-Text API', 'Streaming ASR', 'Speech Understanding', 'Voice Agent API', 'Text to Speech'],
    paragraphs: [
      'AssemblyAI (assemblyai.com) sells speech AI as an API. Developers send audio in and receive transcripts, speaker information and structured speech understanding.',
      'Pre-recorded transcription costs $0.21 an hour on U3.5 Pro or $0.15 on U2. Streaming is $0.45 an hour on U3.6 Pro, with other models at $0.15.',
      'New accounts get $50 in free credits without a card. There are no monthly plans, so usage after the credits is billed pay-as-you-go.'
    ],
    features: [
      'Batch speech-to-text with speaker and timestamp data',
      'Real-time streaming transcription for live audio',
      'Speech understanding and a Voice Agent API',
      'Text to speech at $15 per million characters',
      'Concurrency from five streams a minute on free up to 100 on paid'
    ],
  },
  'aleph-alpha': {
    domain: 'aleph-alpha.com',
    url: 'https://aleph-alpha.com',
    cleanName: 'Aleph Alpha (aleph-alpha.com)',
    tagline: 'German sovereign AI provider with the open Kolibri model and Adaptive Platform.',
    tags: ['Sovereign AI', 'Kolibri Model', 'On-Premises', 'Air-Gapped', 'Apache 2.0'],
    paragraphs: [
      'Aleph Alpha (aleph-alpha.com) is a German AI company focused on sovereign deployments. Its models and platform can run inside a customer environment rather than only in a public cloud.',
      'Kolibri is a 78 billion parameter mixture-of-experts model with 3 billion active parameters, a 1,048,576 token context and German and English support.',
      'The commercial Adaptive Platform supports on-premises, air-gapped and sovereign SaaS deployment. Pricing is quote-only, and Kolibri is published under Apache 2.0.'
    ],
    features: [
      'Kolibri mixture-of-experts model with 3 billion active parameters',
      'Context window of 1,048,576 tokens for large documents',
      'German and English language focus',
      'On-premises, air-gapped and sovereign SaaS deployment',
      'Open weights under the Apache 2.0 licence'
    ],
  },
  'bark': {
    domain: 'github.com',
    url: 'https://github.com/suno-ai/bark',
    cleanName: 'Bark TTS (github.com/suno-ai/bark)',
    tagline: 'Open-source expressive text-to-speech from Suno, licensed MIT for commercial use.',
    tags: ['Open-Source TTS', 'MIT Licence', 'Expressive Audio', '13 Languages', 'Local Inference'],
    paragraphs: [
      'Bark (github.com/suno-ai/bark) is an open-source text-to-speech model from Suno. It generates speech, laughter and music cues from a text prompt.',
      'The code and weights are MIT licensed, including for commercial use. There is no hosted tier, so you run it on your own hardware.',
      'Bark supports 13 languages and more than 100 speaker presets, but it does not support custom voice cloning. The repository has not been updated since August 2024.'
    ],
    features: [
      'Expressive prompts such as laughter, music and lyric markers',
      'More than 100 speaker presets plus random voices',
      '13 supported languages with automatic detection',
      'MIT licence that permits commercial use',
      'Runs locally, needing about 12 GB of VRAM for the full model'
    ],
  },
  'cast-ai': {
    domain: 'cast.ai',
    url: 'https://cast.ai',
    cleanName: 'Cast AI (cast.ai)',
    tagline: 'Kubernetes cost optimisation with automated rightsizing, Spot and GPU management.',
    tags: ['Kubernetes Cost', 'Spot Automation', 'Rightsizing', 'GPU Optimisation', 'Cluster Security'],
    paragraphs: [
      'Cast AI (cast.ai) optimises Kubernetes spending. It monitors clusters, then applies changes such as rightsizing, node scaling and Spot instance management.',
      'A free plan covers monitoring, optimisation insights and security checks. Growth and Growth PRO add automation, up to 2,000 CPUs, and Enterprise removes the limit.',
      'Prices are quote-only. Cast AI says each plan combines a fixed base with a per-CPU rate, but the amounts are not published.'
    ],
    features: [
      'Real-time Kubernetes cost monitoring and insights',
      'Automated workload rebalancing and node autoscaling',
      'Spot instance automation with interruption handling',
      'GPU optimisation through OMNI, plus database and storage tuning',
      'Security checks and insights on the free plan'
    ],
  },
  'artflow-ai': {
    domain: 'artflow.ai',
    url: 'https://artflow.ai',
    cleanName: 'Artflow AI (artflow.ai)',
    tagline: 'Image and video studio built around reusable Actor characters.',
    tags: ['Reusable Actors', 'AI Images', 'Video Generation', 'Background Removal', 'Upscaling'],
    paragraphs: [
      'Artflow AI (artflow.ai) is an image and video studio built around reusable characters called Actors. A character can be placed in new scenes without rewriting the prompt each time.',
      'Plans run from $7.50 a month for 150 credits to $99 for 5,000. Actors are a separate monthly add-on, and extra credits are discounted on higher tiers.',
      'Licensing changes by plan. Basic output is non-commercial, a middle licence requires attribution, and Pro grants commercial use without attribution.'
    ],
    features: [
      'Reusable Actors for consistent characters across images',
      'Text-to-image generation with video model access on paid plans',
      'Background removal and upscaling',
      'Bulk download and a poster/design tool',
      'Unlimited Spark Gen on Pro and Ultra'
    ],
  },
  'adobe-podcast': {
    domain: 'podcast.adobe.com',
    url: 'https://podcast.adobe.com',
    cleanName: 'Adobe Podcast (podcast.adobe.com)',
    tagline: 'Browser audio studio with Enhance Speech, remote recording and transcript editing.',
    tags: ['Enhance Speech', 'Remote Recording', 'Transcript Editing', 'Audiograms', 'Noise Removal'],
    paragraphs: [
      'Adobe Podcast (podcast.adobe.com) is a browser audio studio. Enhance Speech removes room echo and background noise, and Studio records remote guests in separate tracks.',
      'The free plan limits enhancement to 30 minutes and 500 MB per file, one hour a day and audio only. Studio downloads are capped at two a day.',
      'Firefly Pro costs $19.99 a month with up to 4,000 generative credits. It raises enhancement to four hours a day, two-hour files and 1 GB uploads, and adds video support.'
    ],
    features: [
      'Enhance Speech cleanup for dialogue and video audio',
      'Studio remote recording with separate guest tracks',
      'Transcript-based editing and captions',
      'Audiograms for social sharing, with custom styling on Pro',
      'Music removal from audio or video'
    ],
  },
};

function resolveToolData(tool: any) {
  const slug = (tool?.slug || '').toLowerCase().trim();
  const name = (tool?.name || '').toLowerCase().trim();

  // STRICT EXACT SLUG MATCHING TO PREVENT CROSS-CONTAMINATION
  if (slug === 'beautiful-ai' || slug === 'beautiful') return BRAND_METADATA['beautiful'];
  if (slug === 'bardeen') return BRAND_METADATA['bardeen'];
  if (slug === 'browse-ai' || slug === 'browse') return BRAND_METADATA['browse'];
  if (slug === 'adobe-firefly' || slug === 'firefly') return BRAND_METADATA['firefly'];
  if (slug === 'adcreative-ai' || slug === 'adcreative') return BRAND_METADATA['adcreative'];
  if (slug === 'article-forge' || slug === 'articleforge') return BRAND_METADATA['articleforge'];
  if (slug === 'bertha-ai' || slug === 'bertha') return BRAND_METADATA['bertha'];
  if (slug === 'boomy') return BRAND_METADATA['boomy'];
  if (slug === 'beyondwords') return BRAND_METADATA['beyondwords'];
  if (slug === 'anyword') return BRAND_METADATA['anyword'];
  if (slug === 'claude-3-5-sonnet' || slug === 'claude') return BRAND_METADATA['claude'];
  if (slug === 'chatgpt' || slug === 'gpt-4o' || slug === 'gpt') return BRAND_METADATA['chatgpt'];
  if (slug === 'deepl' || slug === 'deepl-translator') return BRAND_METADATA['deepl'];
  if (slug === 'hugging-face' || slug === 'huggingface') return BRAND_METADATA['huggingface'];
  if (slug === 'v0' || slug === 'v0-by-vercel' || slug === 'v0-dev') return BRAND_METADATA['v0'];
  if (slug === 'devin') return BRAND_METADATA['devin'];
  if (slug === 'github-copilot') return BRAND_METADATA['github-copilot'];
  if (slug === 'gemini-advanced') return BRAND_METADATA['gemini-advanced'];
  if (slug === 'midjourney' || slug === 'midjourney-v6') return BRAND_METADATA['midjourney'];
  if (slug === 'perplexity' || slug === 'perplexity-ai') return BRAND_METADATA['perplexity'];
  if (slug === 'audiopen') return BRAND_METADATA['audiopen'];
  if (slug === 'beatoven' || slug === 'beatoven-ai') return BRAND_METADATA['beatoven'];
  if (slug === 'audioshake') return BRAND_METADATA['audioshake'];
  if (slug === 'bito' || slug === 'bito-ai') return BRAND_METADATA['bito'];
  if (slug === 'sora' || slug === 'openai-sora') return BRAND_METADATA['sora'];
  if (slug === 'bolt' || slug === 'bolt-new') return BRAND_METADATA['bolt'];
  if (slug === 'whisper' || slug === 'openai-whisper') return BRAND_METADATA['whisper'];
  if (slug === 'agentgpt' || slug === 'agent-gpt') return BRAND_METADATA['agentgpt'];
  if (slug === 'superhuman' || slug === 'superhuman-ai') return BRAND_METADATA['superhuman-ai'];
  if (slug === 'bing' || slug === 'bing-image-creator') return BRAND_METADATA['bing'];
  if (slug === 'babyagi') return BRAND_METADATA['babyagi'];
  if (slug === 'askcodi') return BRAND_METADATA['askcodi'];
  if (slug === 'suno' || slug === 'suno-ai') return BRAND_METADATA['suno'];
  if (slug === 'windsurf' || slug === 'windsurf-codeium') return BRAND_METADATA['windsurf'];
  if (slug === 'cursor') return BRAND_METADATA['cursor'];
  if (slug === 'elevenlabs') return BRAND_METADATA['elevenlabs'];
  if (slug === 'aider' || slug === 'aider-ai') return BRAND_METADATA['aider'];
  if (slug === 'groq') return BRAND_METADATA['groq'];
  if (slug === 'deepseek' || slug === 'deepseek-r1' || slug === 'deepseek-v3') return BRAND_METADATA['deepseek'];
  if (slug === 'notion-ai' || slug === 'notion') return BRAND_METADATA['notion-ai'];
  if (slug === 'zapier') return BRAND_METADATA['zapier'];
  if (slug === 'make' || slug === 'integromat') return BRAND_METADATA['make'];
  if (slug === 'runway-gen3' || slug === 'runway') return BRAND_METADATA['runway'];
  if (slug === 'bardeen-ai') return BRAND_METADATA['bardeen'];
  if (slug === 'topaz-labs' || slug === 'topaz') return BRAND_METADATA['topaz-labs'];
  if (slug === 'arize' || slug === 'arize-ai') return BRAND_METADATA['arize'];
  if (slug === 'autodraw') return BRAND_METADATA['autodraw'];
  if (slug === 'girlfriendgpt') return BRAND_METADATA['girlfriendgpt'];
  if (slug === 'axiom' || slug === 'axiom-ai') return BRAND_METADATA['axiom'];
  if (slug === 'appicons-ai' || slug === 'appicons') return BRAND_METADATA['appicons-ai'];
  if (slug === 'pika-labs' || slug === 'pika') return BRAND_METADATA['pika-labs'];
  if (slug === 'jasper-ai' || slug === 'jasper') return BRAND_METADATA['jasper-ai'];
  if (slug === 'descript') return BRAND_METADATA['descript'];
  if (slug === 'replit-agent' || slug === 'replit') return BRAND_METADATA['replit-agent'];
  if (slug === 'akkio') return BRAND_METADATA['akkio'];
  if (slug === 'bluewillow') return BRAND_METADATA['bluewillow'];
  if (slug === 'assemblyai') return BRAND_METADATA['assemblyai'];
  if (slug === 'aleph-alpha') return BRAND_METADATA['aleph-alpha'];
  if (slug === 'bark') return BRAND_METADATA['bark'];
  if (slug === 'cast-ai' || slug === 'cast') return BRAND_METADATA['cast-ai'];
  if (slug === 'artflow-ai' || slug === 'artflow') return BRAND_METADATA['artflow-ai'];
  if (slug === 'adobe-podcast') return BRAND_METADATA['adobe-podcast'];

  if (BRAND_METADATA[slug]) {
    return BRAND_METADATA[slug];
  }

  const categoryTag = tool?.category || 'AI Innovation';
  const defaultTags = [categoryTag];
  const storedFeatures = Array.isArray(tool?.features)
    ? tool.features.filter((feature: unknown) => typeof feature === 'string' && feature.trim().length > 0)
    : [];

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
    tagline: tool?.tagline || 'AI tool listed in the Top AI Tools directory.',
    tags: defaultTags,
    paragraphs: [
      tool?.description || `${tool?.name || 'This platform'} is listed in the Top AI Tools directory. Open the official site for current pricing and availability.`,
    ],
    features: storedFeatures,
  };
}

/**
 * Turns the directory's own price string ("$20/mo", "$0", "Free") into the
 * numeric value Offer.price expects. Returns null when the row carries no
 * usable figure, so the schema stays silent rather than guessing.
 */
function parseStartingPrice(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const text = raw.trim();
  if (!text) return null;
  if (/^free$/i.test(text)) return '0';
  const match = text.replace(/,/g, '').match(/([0-9]+(?:\.[0-9]{1,2})?)/);
  return match ? match[1] : null;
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
  const h1Name = displayName.replace(/\s*\([^)]*\.[a-z]{2,}\)\s*$/i, '');
  const pricingType = tool.pricing_type || tool.pricing_model || 'Freemium';
  const guide = getToolGuide(tool.slug);
  const guideLimits = guide ? guide.limitations.slice(0, 2) : [];
  const screenshot = getToolScreenshot(tool.slug);
  // Only tools that are actually in the Top 50 list get that breadcrumb step;
  // every other tool points back to the full directory instead.
  const inTop50 = TOP_50.some((entry) => entry.slug === tool.slug);

  // Same-category tools for the internal-linking "keep exploring" block
  const { data: relatedTools } = await supabase
    .from('tools')
    .select('slug, name, category, pricing_type, starting_price, tagline')
    .eq('category', tool.category)
    .neq('slug', tool.slug)
    .order('views_count', { ascending: false })
    .limit(4);

  // Curated head-to-head comparisons that include this tool. Only pairs with
  // a live listing on the other side are linked, so no chip dead-ends.
  const toolPairs = getPairsForTool(tool.slug);
  const partnerSlugs = toolPairs.map((pair) => (pair.a === tool.slug ? pair.b : pair.a));
  let pairLinks: { href: string; name: string }[] = [];
  if (partnerSlugs.length > 0) {
    const { data: partnerRows } = await supabase
      .from('tools')
      .select('slug, name')
      .in('slug', partnerSlugs);
    pairLinks = (partnerRows || [])
      .map((partner: any) => {
        const pair = toolPairs.find((entry) => entry.a === partner.slug || entry.b === partner.slug);
        if (!pair || !partner.name) return null;
        return { href: `/compare/${pair.a}-vs-${pair.b}`, name: partner.name };
      })
      .filter((item): item is { href: string; name: string } => Boolean(item));
  }

  const categorySlug = getCategorySlugForLabel(tool.category);
  const alternativesEntry = getAlternativesEntry(tool.slug);
  const checkedDate = guide
    ? new Date(guide.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : null;

  // FAQ structured data mirrors the visible FAQ section 1:1 (no invented content)
  const faqSchema = guide && guide.faq && guide.faq.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faq.map((item: { question: string; answer: string }) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }
    : null;

  // SoftwareApplication carries only facts the page already prints: the vendor
  // URL and the starting price on the directory row.
  const startPrice = parseStartingPrice(tool.starting_price);
  // A rating is only claimed when readers actually submitted reviews. The
  // imported rating_count on the directory row is not review data, and marking
  // it up as an AggregateRating invites a review-snippet penalty.
  const userRatings = (reviews ?? [])
    .map((review: any) => Number(review.rating))
    .filter((value: number) => Number.isFinite(value) && value > 0);
  const communityAverage =
    userRatings.length > 0
      ? Math.round(
          (userRatings.reduce((total: number, value: number) => total + value, 0) /
            userRatings.length) *
            10
        ) / 10
      : null;
  const aggregateRating =
    communityAverage !== null
      ? {
          '@type': 'AggregateRating',
          ratingValue: communityAverage,
          reviewCount: userRatings.length,
        }
      : null;
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: displayName,
    description: tool.tagline || tool.description || undefined,
    url: resolved.url,
    applicationCategory:
      typeof tool.category === 'string' && tool.category ? tool.category : 'BusinessApplication',
    operatingSystem: 'Web',
    ...(startPrice !== null
      ? {
          offers: {
            '@type': 'Offer',
            price: startPrice,
            priceCurrency: 'USD',
            url: resolved.url,
          },
        }
      : {}),
    ...(aggregateRating ? { aggregateRating } : {}),
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <NavbarHeader />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 space-y-8">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          {inTop50 ? (
            <Link href="/top-50" className="hover:text-cyan-400 transition">Top 50</Link>
          ) : (
            <Link href="/tools" className="hover:text-cyan-400 transition">AI Tools</Link>
          )}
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
            <ToolVideoEmbed toolName={displayName} slug={tool.slug || ''} />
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
              {h1Name}{' '}
              <span className="font-semibold text-slate-500">({resolved.domain}) Review</span>
            </h1>

            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              {resolved.paragraphs.map((p: string, idx: number) => {
                const baseName = displayName.split(' (')[0];
                const at = idx === 0 ? p.indexOf(baseName) : -1;
                return (
                  <p key={idx}>
                    {at >= 0 ? (
                      <>
                        {p.slice(0, at)}
                        <a
                          href={resolved.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-cyan-400 hover:underline"
                        >
                          {baseName}
                        </a>
                        {p.slice(at + baseName.length)}
                      </>
                    ) : (
                      p
                    )}
                  </p>
                );
              })}
            </div>

            {screenshot && (
              <figure className="space-y-2 pt-4 border-t border-slate-800">
                <img
                  src={screenshot.file}
                  alt={`${displayName} homepage at ${resolved.domain}, captured ${screenshot.captured}`}
                  width={1280}
                  height={900}
                  className="w-full h-auto rounded-xl border border-slate-800 bg-slate-900"
                  loading="lazy"
                />
                <figcaption className="text-[11px] text-slate-500 leading-relaxed">
                  {displayName} homepage at {resolved.domain}, captured on {screenshot.captured}.
                  Live interface and offers can change after that date.
                </figcaption>
              </figure>
            )}

            {/* Verified editorial guide: sourced features, workflow and limits */}
            <ToolEditorialGuide slug={tool.slug} name={displayName} />

            {/* Embed Badge Widget to Drive Incoming Backlinks */}
            <div className="pt-6 border-t border-slate-800">
              <EmbedBadgeModal toolName={displayName} slug={tool.slug} />
            </div>
          </div>

          {/* RIGHT COLUMN: Features + Specs Matrix */}
          <div className="lg:col-span-4 space-y-6">
            {resolved.features.length > 0 && (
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
            )}

            <div className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
              <h2 className="text-base font-bold text-white tracking-tight">
                Pricing, Access &amp; Specs
              </h2>

              <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-300 leading-relaxed">
                {checkedDate ? (
                  <>
                    <strong className="text-cyan-200 font-bold">How we check pricing: </strong>
                    every figure here is read from the vendor&apos;s own pricing page and checked on{' '}
                    {checkedDate}. Where a vendor publishes no figure, we say so instead of estimating.
                  </>
                ) : (
                  <>
                    <strong className="text-cyan-200 font-bold">How we label pricing: </strong>
                    the fields below come from this listing&apos;s recorded data. Where a vendor has not
                    published a figure, the field says so instead of estimating; confirm current terms on
                    the vendor&apos;s own pricing page.
                  </>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Pricing Model</span>
                  <span className="font-semibold text-slate-200">{pricingType}</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Payment</span>
                  <span className="font-semibold text-slate-200">
                    {tool.no_cc_required === true
                      ? 'No Card Req.'
                      : tool.no_cc_required === false
                        ? 'Card Req.'
                        : 'Not stated'}
                  </span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">API Access</span>
                  <span className="font-semibold text-slate-200">
                    {tool.api_available === true
                      ? 'Available'
                      : tool.api_available === false
                        ? 'Web Only'
                        : 'Not stated'}
                  </span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Community Score</span>
                  <span className="font-semibold text-amber-400">
                    {communityAverage !== null
                      ? `★ ${communityAverage} (${userRatings.length} ${
                          userRatings.length === 1 ? 'review' : 'reviews'
                        })`
                      : 'Not yet rated'}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-500 text-[11px]">Starting Price (recorded)</span>
                <span className={`font-semibold text-right ${tool.starting_price ? 'text-slate-200' : 'text-slate-500'}`}>
                  {tool.starting_price || 'Not published'}
                </span>
              </div>

              <div className="space-y-3 pt-1">
                <div className="p-3.5 rounded-xl bg-[#09101d] border border-emerald-500/20 space-y-1.5">
                  <h3 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    ✓ Strengths & Highlights
                  </h3>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {resolved.tags.slice(0, 3).map((tag: string) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#140b10] border border-rose-500/20 space-y-1.5">
                  <h3 className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    ✕ Potential Drawbacks
                  </h3>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {guideLimits.length > 0 ? (
                      guideLimits.map((limit: string) => <li key={limit}>{limit}</li>)
                    ) : (
                      <li>Plan limits change; confirm current terms on the official pricing page.</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

          </div>

        </div>

        {relatedTools && relatedTools.length > 0 && (
          <section className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-lg space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Keep Exploring: More {tool.category} Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {relatedTools.map((alt: any) => (
                <Link
                  key={alt.slug}
                  href={`/tools/${alt.slug}`}
                  className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/40 transition space-y-1.5 block"
                >
                  <div className="text-sm font-bold text-white">{alt.name}</div>
                  <div className="text-[11px] text-slate-400 leading-snug line-clamp-2">{alt.tagline}</div>
                  <div className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wide pt-1">
                    {alt.pricing_type || 'Freemium'}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {alt.starting_price ? `From ${alt.starting_price}` : 'Starting price not published'}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(pairLinks.length > 0 || categorySlug || alternativesEntry || inTop50) && (
          <section className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-lg space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight">Compare &amp; Research {h1Name}</h2>
            <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
              Side-by-side pages use the same recorded fields as this listing, so a missing vendor
              price shows as &ldquo;Not published&rdquo; rather than a guess.
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              {pairLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200"
                >
                  {h1Name} vs {link.name}
                </Link>
              ))}
              {categorySlug && (
                <Link
                  href={`/category/${categorySlug}`}
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200"
                >
                  All {tool.category} tools
                </Link>
              )}
              {alternativesEntry && (
                <Link
                  href={`/alternatives/${alternativesEntry.slug}`}
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200"
                >
                  {alternativesEntry.name} alternatives at recorded prices
                </Link>
              )}
              <Link
                href="/compare"
                className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200"
              >
                Build your own comparison
              </Link>
              {inTop50 && (
                <Link
                  href="/top-50"
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200"
                >
                  How {h1Name} ranks in the Top 50
                </Link>
              )}
            </div>
          </section>
        )}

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