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

  if (slug === 'beautiful-ai' || slug === 'beautiful') {
    pageTitle = 'Beautiful.ai (beautiful.ai) Review, Smart Slides & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Beautiful.ai (beautiful.ai). Explore Smart Slide automatic formatting, DesignerBot presentation creation, Brand Kit controls, and presentation analytics.';
  } else if (slug === 'bardeen') {
    pageTitle = 'Bardeen (bardeen.ai) Review, Browser Automation & Scraping (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bardeen (bardeen.ai). Explore in-browser no-code automation playbooks, point-and-click web scraping, Magic Box AI, and Google Sheets sync.';
  } else if (slug === 'browse-ai' || slug === 'browse') {
    pageTitle = 'Browse AI (browse.ai) Review, Web Scraping & Monitoring (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Browse AI (browse.ai). Explore 2-minute point-and-click robot training, scheduled website monitoring, pagination scraping, and live REST APIs.';
  } else if (slug === 'adobe-firefly' || slug === 'firefly') {
    pageTitle = 'Adobe Firefly (firefly.adobe.com) Review, Generative Fill & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Adobe Firefly (firefly.adobe.com). Explore commercially safe generative AI, Photoshop Generative Fill, vector generation, and Content Credentials.';
  } else if (slug === 'adcreative-ai' || slug === 'adcreative') {
    pageTitle = 'AdCreative.ai (adcreative.ai) Review, Conversion Scores & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AdCreative.ai (adcreative.ai). Explore automated performance ad banner generation, predictive conversion scoring, and Meta Ads sync.';
  } else if (slug === 'article-forge' || slug === 'articleforge') {
    pageTitle = 'Article Forge (articleforge.com) Review, Long-Form AI Content & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Article Forge (articleforge.com). Explore 1,500+ word automated research articles, WordPress auto-publishing, and SEO content tools.';
  } else if (slug === 'bertha-ai' || slug === 'bertha') {
    pageTitle = 'Bertha AI (bertha.ai) Review, WordPress AI Assistant & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bertha AI (bertha.ai). Explore native WordPress plugin copywriting, Elementor and Gutenberg integrations, and in-dashboard AI art.';
  } else if (slug === 'boomy') {
    pageTitle = 'Boomy (boomy.com) Review, AI Music Generation & Streaming (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Boomy (boomy.com). Explore instant song generation, vocal recording, direct Spotify distribution, and automated streaming royalties.';
  } else if (slug === 'beyondwords') {
    pageTitle = 'BeyondWords (beyondwords.io) Review, Audio Publishing & CMS (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of BeyondWords (beyondwords.io). Explore automated text-to-speech article conversion, WordPress plugins, custom voice cloning, and audio ads.';
  } else if (slug === 'anyword') {
    pageTitle = 'Anyword (anyword.com) Review, Performance Copywriting & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Anyword (anyword.com). Explore Predictive Performance Scores, demographic audience modeling, and enterprise Brand Voice enforcement.';
  } else if (slug === 'claude-3-5-sonnet' || slug === 'claude') {
    pageTitle = 'Claude 3.5 Sonnet (claude.ai) Review, Artifacts & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Claude 3.5 Sonnet (claude.ai). Explore 200K context window benchmarks, Claude Artifacts workspace, and Computer Use API coding capabilities.';
  } else if (slug === 'chatgpt' || slug === 'gpt-4o') {
    pageTitle = 'ChatGPT (GPT-4o) (chatgpt.com) Review, Features & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of ChatGPT (GPT-4o) (chatgpt.com). Explore Advanced Voice Mode, ChatGPT Canvas, Code Interpreter data analysis, and GPT-4o benchmarks.';
  } else if (slug === 'deepl' || slug === 'deepl-translator') {
    pageTitle = 'DeepL Translator (deepl.com) Review, Accuracy & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of DeepL Translator (deepl.com). Explore neural machine translation accuracy, document translation formatting, custom glossaries, and API speed.';
  } else if (slug === 'hugging-face' || slug === 'huggingface') {
    pageTitle = 'Hugging Face Hub (huggingface.co) Review, Models & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Hugging Face Hub (huggingface.co). Explore open-source models, safetensors storage, inference endpoints, and spaces demo hosting.';
  } else if (slug === 'v0' || slug === 'v0-by-vercel') {
    pageTitle = 'v0 by Vercel (v0.dev) Review, UI Components & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of v0 by Vercel (v0.dev). Generate production React components with shadcn/ui, Tailwind CSS, live previews, and 1-click deployments.';
  } else if (slug === 'midjourney' || slug === 'midjourney-v6') {
    pageTitle = 'Midjourney V8.2 (midjourney.com) Review, Pricing & Video Specs (2026) | Top AI Tools';
    pageDesc = 'Midjourney V8.2 review with verified plans from $10 to $120, fast GPU hours, video limits, style and character references, and who needs Pro for commercial use.';
  } else if (slug === 'perplexity' || slug === 'perplexity-ai') {
    pageTitle = 'Perplexity AI (perplexity.ai) Review, Pro Search & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Perplexity AI (perplexity.ai). Explore conversational search synthesis, Pro Search mode, inline citations, Sonar API, and academic research filters.';
  } else if (slug === 'audiopen') {
    pageTitle = 'AudioPen (audiopen.ai) Review, Voice Notes & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AudioPen (audiopen.ai). Explore voice note transcription, filler word removal, custom rewrite styles, and Whisper AI integration.';
  } else if (slug === 'beatoven' || slug === 'beatoven-ai') {
    pageTitle = 'Beatoven.ai (beatoven.ai) Review, Royalty-Free AI Music & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Beatoven.ai (beatoven.ai). Explore adaptive background music generation, mood-based chapter editing, and commercial monetization.';
  } else if (slug === 'audioshake') {
    pageTitle = 'AudioShake (audioshake.ai) Review, AI Stem Separation & Specs (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AudioShake (audioshake.ai). Explore studio-quality stem separation, clean acapellas, Dolby Atmos mixing, and sync licensing.';
  } else if (slug === 'bito' || slug === 'bito-ai') {
    pageTitle = 'Bito AI (bito.ai) Review, AI Code Review & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bito AI (bito.ai). Explore automated pull request reviews, unit test generation, IDE integrations, and zero code retention security.';
  } else if (slug === 'sora' || slug === 'openai-sora') {
    pageTitle = 'OpenAI Sora (sora.com) Review, Video Generation & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of OpenAI Sora (sora.com). Explore 60-second video diffusion transformer architecture, spacetime latent patches, and C2PA credentials.';
  } else if (slug === 'bolt' || slug === 'bolt-new') {
    pageTitle = 'Bolt.new by StackBlitz (bolt.new) Review, WebContainers & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bolt.new by StackBlitz (bolt.new). Explore in-browser WebContainer development, fullstack prompt execution, and Netlify deployment.';
  } else if (slug === 'agentgpt' || slug === 'agent-gpt') {
    pageTitle = 'AgentGPT (agentgpt.reworkd.ai) Review, Autonomous Agent & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AgentGPT (agentgpt.reworkd.ai). Explore browser-based AutoGPT execution, recursive goal decomposition, and BYOK model orchestration.';
  } else if (slug === 'whisper' || slug === 'openai-whisper') {
    pageTitle = 'OpenAI Whisper (openai.com) Review, Speech-to-Text & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of OpenAI Whisper (openai.com). Explore Automatic Speech Recognition (ASR), word-level timestamps, offline Python setup, and WER benchmarks.';
  } else if (slug === 'bing' || slug === 'bing-image-creator') {
    pageTitle = 'Bing Image Creator (bing.com) Review, DALL-E 3 & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Bing Image Creator (bing.com). Explore OpenAI DALL-E 3 image generation, Microsoft Designer integration, daily boosts, and C2PA credentials.';
  } else if (slug === 'babyagi') {
    pageTitle = 'BabyAGI (babyagi.org) Review, Autonomous Agent & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of BabyAGI (babyagi.org). Explore autonomous AI agent loops, vector task planning, LangChain integrations, and recursive execution.';
  } else if (slug === 'askcodi') {
    pageTitle = 'AskCodi (askcodi.com) Review, AI Code Assistant & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of AskCodi (askcodi.com). Explore AI pair programming, Codi Workbooks, unit test generation, SQL synthesis, and VS Code integration.';
  } else if (slug === 'suno' || slug === 'suno-ai') {
    pageTitle = 'Suno v6 (suno.com) Review, Pricing & AI Music Specs (2026) | Top AI Tools';
    pageDesc = 'Suno v6 review with verified plans, monthly credits and downloads, commercial rights, stem separation, Studio editing and the v6-mini, v6 and v6-wild models.';
  } else if (slug === 'windsurf' || slug === 'windsurf-codeium') {
    pageTitle = 'Windsurf by Codeium (codeium.com) Review, Cascade IDE & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Windsurf by Codeium (codeium.com). Explore agentic Cascade workflows, Supercomplete multi-line autocomplete, and real-time codebase awareness.';
  } else if (slug === 'cursor') {
    pageTitle = 'Cursor (cursor.com) Review, AI Code Editor & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Cursor (cursor.com). Explore AI code editing, multi-file Composer, codebase indexing, speculative autocomplete, and VS Code migration.';
  } else if (slug === 'elevenlabs') {
    pageTitle = 'ElevenLabs (elevenlabs.io) Review, Voice Cloning & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of ElevenLabs (elevenlabs.io). Explore AI voice cloning, text-to-speech synthesis, multilingual dubbing, and real-time voice agent streaming.';
  } else if (slug === 'aider' || slug === 'aider-ai') {
    pageTitle = 'Aider AI (aider.chat) Review, Pair Programming & Git Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Aider AI (aider.chat). Explore terminal pair programming, tree-sitter repo maps, automatic git commits, and multi-file code editing.';
  } else if (slug === 'groq') {
    pageTitle = 'Groq LPU Inference Engine (groq.com) Review & Speed Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Groq LPU Inference Engine (groq.com). Explore 750 tokens/sec throughput, SRAM memory architecture, and sub-90ms time-to-first-token benchmarks.';
  } else if (slug === 'deepseek' || slug === 'deepseek-r1' || slug === 'deepseek-v3') {
    pageTitle = 'DeepSeek V3 & R1 (deepseek.com) Review, API Pricing & V4 Specs (2026) | Top AI Tools';
    pageDesc = 'DeepSeek review with verified API prices for deepseek-flash and deepseek-v4-pro, 1M-token context, off-peak discounts, and what replaced the V3 and R1 models.';
  } else if (slug === 'superhuman' || slug === 'superhuman-ai') {
    pageTitle = 'Superhuman AI (superhuman.com) Review, AI Email Client & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Superhuman AI (superhuman.com). Explore the AI email client from the company formerly known as Grammarly, including split inbox, Instant Reply and Auto Labels.';
  } else if (slug === 'devin') {
    pageTitle = 'Devin AI (devin.ai) Review, Autonomous Coding Agent & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Devin AI (devin.ai) by Cognition. Explore autonomous software engineering, parallel cloud agents, pull request reviews, and enterprise deployment.';
  } else if (slug === 'github-copilot') {
    pageTitle = 'GitHub Copilot (github.com) Review, AI Pair Programming & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of GitHub Copilot (github.com). Explore inline completions, Copilot Chat, multi-model routing, agent mode, and enterprise code security.';
  } else if (slug === 'gemini-advanced') {
    pageTitle = 'Google Gemini Advanced (gemini.google.com) Review, Multimodal AI & Benchmarks (2026) | Top AI Tools';
    pageDesc = 'Comprehensive review of Google Gemini Advanced (gemini.google.com). Explore multimodal reasoning, 1M-token context, Deep Research, Canvas, and Workspace integration.';
  } else if (slug === 'v0-dev') {
    pageTitle = 'v0 by Vercel (v0.dev) Review, AI UI Generation & Benchmarks (2026) | Top AI Tools';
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
    pageTitle = 'Runway Gen-3 & Gen-4.5 (runway.com) Review, Pricing & Specs (2026) | Top AI Tools';
    pageDesc = 'Runway review with verified plan prices and credits, Gen-4.5 video costs, Gen-3 Alpha status, App Studio, Runway MCP and export limits.';
  }

  return {
    title: pageTitle.replace(/\s*\|\s*Top AI Tools\s*$/, ''),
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
  'beautiful': {
    domain: 'beautiful.ai',
    url: 'https://www.beautiful.ai',
    cleanName: 'Beautiful.ai (beautiful.ai)',
    tagline: 'Generative presentation software with Smart Slides that design and format layouts automatically.',
    tags: ['Smart Slides Engine', 'DesignerBot AI', 'Brand Kit Control', 'Dynamic Charts', 'Presentation Analytics'],
    paragraphs: [
      'Beautiful.ai (beautiful.ai) is an artificial intelligence presentation platform that eliminates manual formatting and alignment. Its Smart Slide engine applies graphic design principles in real time as you add text and images.',
      'With DesignerBot, users generate full presentation drafts from simple text prompts or uploaded documents. The tool selects appropriate layouts, creates custom charts, and structures content without manual adjustments.',
      'Enterprise teams enforce visual branding using centralized Brand Kit controls. All slides automatically adopt corporate color schemes, fonts, and logos, while interactive presentation analytics measure slide-by-slide viewer engagement.'
    ],
    features: [
      'Smart Slides engine that dynamically recalculates margins, font sizes, and layout spacing as you type',
      'DesignerBot AI that turns text prompts and document outlines into editable multi-slide presentations',
      'Centralized Brand Kit control locking approved brand colors, corporate typography, and logo watermarks',
      'Interactive data charts that render clean bar graphs, timelines, and funnels from spreadsheet data',
      'Viewer analytics dashboard reporting completion rates and total time spent on shared presentation links'
    ],
  },
  'bardeen': {
    domain: 'bardeen.ai',
    url: 'https://www.bardeen.ai',
    cleanName: 'Bardeen (bardeen.ai)',
    tagline: 'Browser-native workflow automation and web scraper running directly inside Google Chrome.',
    tags: ['No-Code Automation', 'Browser Web Scraper', 'Magic Box AI', 'Google Sheets Sync', 'Lead Generation'],
    paragraphs: [
      'Bardeen (bardeen.ai) is a workflow automation platform that executes repetitive browser tasks with one-click playbooks. It runs locally inside Google Chrome, keeping credentials and sensitive session tokens secure.',
      'The platform features a visual point-and-click web scraper that extracts tables, product catalogs, and social profiles. Data synchronizes directly to Google Sheets, Notion, Airtable, and CRM platforms without writing code.',
      'Using Magic Box AI, users create complex multi-step automations by entering plain-English prompts. Bardeen connects with more than 100 web apps to automate meeting follow-ups, lead prospecting, and competitor research.'
    ],
    features: [
      'Local in-browser automation executing tasks inside Google Chrome without sending session cookies to cloud servers',
      'Point-and-click web scraper that handles pagination, dynamic tables, and profile extraction into Google Sheets',
      'Magic Box AI workflow generator translating plain-English instructions into multi-step automation playbooks',
      'Seamless direct integrations with Google Workspace, Notion, Airtable, HubSpot, and Slack',
      'Pre-built template library containing hundreds of community playbooks for sales, recruiting, and research'
    ],
  },
  'browse': {
    domain: 'browse.ai',
    url: 'https://www.browse.ai',
    cleanName: 'Browse AI (browse.ai)',
    tagline: 'Point-and-click web scraper and cloud monitoring platform turning any website into structured APIs.',
    tags: ['No-Code Web Scraping', 'Website Monitoring', 'Cloud Extraction Robots', 'Live REST APIs', 'Pagination Handling'],
    paragraphs: [
      'Browse AI (browse.ai) is a cloud data extraction platform that converts any website into a live spreadsheet or REST API. Users train extraction robots in two minutes by clicking on items in their browser.',
      'The cloud robots handle complex web technologies including multi-page pagination, infinite scrolls, location switching, and CAPTCHA solving. Extracted data updates automatically on custom schedules.',
      'Businesses use Browse AI for competitor price tracking, real estate listing aggregation, and lead sourcing. Robots send instant webhook alerts when web content changes and sync data directly to Google Sheets and Zapier.'
    ],
    features: [
      'Two-minute point-and-click robot training with zero programming or XPath configuration required',
      'Automated pagination and infinite scroll extraction running reliably on headless cloud browser clusters',
      'Scheduled website change monitoring alerting teams when prices, inventory, or listings change',
      'Instant conversion of any website into a structured REST API endpoint returning clean JSON data',
      'Direct synchronization with Google Sheets, Airtable, Zapier, and custom webhook destinations'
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
    tagline: 'AI performance creative platform generating conversion-optimized ad banners and scores in seconds.',
    tags: ['Performance Ad Creatives', 'Conversion Scoring', 'Ad Banner Generator', 'Meta & Google Ads Sync', 'E-Commerce Marketing'],
    paragraphs: [
      'AdCreative.ai (adcreative.ai) is an artificial intelligence platform designed to generate high-converting ad visuals and banners in seconds. It allows performance marketers and e-commerce brands to produce hundreds of ad variations effortlessly.',
      'The platform pairs machine learning layout engines with a database of top-performing ad creatives. Marketers upload product photos and copy to receive dozens of multi-ratio banners optimized for Instagram, Facebook, Google Display, and TikTok.',
      'Using its Creative Conversion Score, the tool grades each layout based on historical conversion probabilities. It connects directly to Meta Ads and Google Ads to push top-ranked creative assets directly into active campaigns.'
    ],
    features: [
      'Generates hundreds of conversion-optimized ad creatives across all social and display formats',
      'Creative Conversion Score predicts top-performing designs before spending marketing budget',
      'Automated background removal and photorealistic lifestyle staging for e-commerce products',
      'Seamless one-click integration to publish ad assets directly to Meta Ads, Google Ads, and TikTok',
      'Custom brand kit enforcement applying corporate color palettes, fonts, and logo rules automatically'
    ],
  },
  'articleforge': {
    domain: 'articleforge.com',
    url: 'https://www.articleforge.com',
    cleanName: 'Article Forge (articleforge.com)',
    tagline: 'Deep research long-form AI content generator writing 1,500+ word SEO articles in one click.',
    tags: ['Long-Form AI Writer', 'SEO Article Generator', 'Automated Research', 'WordPress Publishing', 'Content Automation'],
    paragraphs: [
      'Article Forge (articleforge.com) is an AI content generation platform engineered to write comprehensive, SEO-optimized long-form blog posts. It researches, structures, and writes complete 1,500+ word articles with zero manual drafting.',
      'The platform uses real-time search engine research pipelines to understand topical intent. It gathers current factual context across web sources, plans logical headings, and writes cohesive articles that satisfy search algorithms naturally.',
      'Publishers automate blog workflows by connecting Article Forge directly to WordPress. The system embeds relevant royalty-free images, YouTube videos, and contextual links to increase dwell time and reduce bounce rates.'
    ],
    features: [
      'Generates fully researched, structured 1,500+ word long-form articles in a single automated click',
      'Real-time web research pipeline ensuring factual accuracy, relevant headings, and current context',
      'Native WordPress integration supporting completely automated scheduling and publishing calendars',
      'Automatically sources and embeds royalty-free stock imagery, YouTube videos, and relevant links',
      'Bulk article generation tool designed to scale content publishing across niche affiliate websites'
    ],
  },
  'bertha': {
    domain: 'bertha.ai',
    url: 'https://bertha.ai',
    cleanName: 'Bertha AI (bertha.ai)',
    tagline: 'Native WordPress AI writing assistant and image generator built for Elementor and Gutenberg.',
    tags: ['WordPress AI Plugin', 'Elementor AI Copywriting', 'WooCommerce Product Copy', 'In-Dashboard AI Art', 'SEO Metadata'],
    paragraphs: [
      'Bertha AI (bertha.ai) is an artificial intelligence writing assistant built specifically for WordPress website owners, agencies, and web designers. It operates directly inside your page builders without copying and pasting between tabs.',
      'The plugin works natively with Gutenberg, Elementor, Divi, Beaver Builder, and WooCommerce. Designers can draft page headers, value propositions, product descriptions, and blog posts directly on the visual design canvas.',
      'Bertha AI includes more than 30 specialized copywriting templates. These models are fine-tuned for high-converting website copy, helping creators write compelling value propositions, meta descriptions, and call-to-action buttons in seconds.',
      'In addition to text writing, Bertha includes built-in AI image generation. Users can create custom blog post featured images, vector-style icons, and marketing graphics directly inside their WordPress Media Library.'
    ],
    features: [
      'Works natively inside WordPress with full support for Gutenberg, Elementor, and Divi page builders',
      'Over 30 specialized copywriting models fine-tuned for high-converting website copy and value props',
      'Dedicated WooCommerce integration for bulk-generating compelling e-commerce product descriptions',
      'Built-in AI image generation creating featured images and graphics directly in the WordPress Media Library',
      'Chrome browser extension providing AI writing assistance across external web forms and email apps'
    ],
  },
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
    url: 'https://www.deepl.com',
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
    url: 'https://audioshake.ai',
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
    url: 'https://openai.com/sora',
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
    tagline: 'Terminal pair programming agent editing code directly in your local git repository.',
    tags: ['Terminal Pair Programming', 'Git Integration', 'Repo Map', 'Multi-File Editing', 'AST Code Search'],
    paragraphs: [
      'Aider AI (aider.chat) is an open-source command line tool that pairs with you to write code in your local repository. It edits files directly on your disk rather than requiring you to copy code snippets manually.',
      'The engine builds a specialized tree-sitter repo map to understand classes, method signatures, and project dependencies. It automatically creates git commits with clear semantic messages after each edit, allowing you to review or revert changes effortlessly.',
      'Developers connect Aider to frontier reasoning models like Claude 3.5 Sonnet, OpenAI o1, or local models via Ollama. It automatically tests your code, fixes compiler errors, and refactors complex multi-file features directly inside your terminal.'
    ],
    features: [
      'Terminal pair programming that applies multi-file code diffs directly to your local workspace',
      'Tree-sitter repo map providing deep codebase context while strictly conserving token usage',
      'Automatic atomic git commits with descriptive messages created for every completed task',
      'Automated test runner loops that inspect error logs and fix failing unit tests autonomously',
      'Compatible with leading AI models including Claude 3.5 Sonnet, OpenAI o1, DeepSeek, and Ollama'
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
    cleanName: 'DeepSeek V3 & R1 (deepseek.com)',
    tagline: 'Low-cost API for DeepSeek models with a 1M-token context window.',
    tags: ['DeepSeek V4', '1M Context', 'Thinking Mode', 'OpenAI-Compatible', 'Off-Peak Pricing'],
    paragraphs: [
      'DeepSeek V3 & R1 (deepseek.com) is the listing name for DeepSeek, a lab that publishes open models and sells API access at low prices. The V3 and R1 models have since been superseded by the V4 family.',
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
    cleanName: 'Runway Gen-3 Alpha (runway.com)',
    tagline: 'Generative video platform now led by the Gen-4.5 model.',
    tags: ['Gen-4.5 Video', 'AI Video Editing', 'App Studio', 'Runway MCP', '4K Upscale'],
    paragraphs: [
      'Runway Gen-3 Alpha (runway.com) is the listing name for Runway, a generative video platform for filmmakers and marketers. Gen-3 Alpha has been superseded, and the current flagship model is Gen-4.5.',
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

  if (BRAND_METADATA[slug]) {
    return BRAND_METADATA[slug];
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
    tagline: tool?.tagline || 'AI tool listed in the Top AI Tools directory.',
    tags: defaultTags,
    paragraphs: [
      tool?.description || `${tool?.name || 'This platform'} is listed in the Top AI Tools directory. Open the official site for current pricing and availability.`,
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
  const guide = getToolGuide(tool.slug);
  const guideLimits = guide ? guide.limitations.slice(0, 2) : [];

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
              {displayName}{' '}
              <span className="font-semibold text-slate-500">Review</span>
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

            {/* Verified editorial guide: sourced features, workflow and limits */}
            <ToolEditorialGuide slug={tool.slug} name={displayName} />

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
                Pricing, Access &amp; Specs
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