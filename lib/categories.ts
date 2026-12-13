export interface CategoryDefinition {
  slug: string;
  /** Label used by the homepage chips. Must stay in sync with the chip text. */
  label: string;
  /** <title> without the site suffix; the root layout appends " | Top AI Tools". */
  title: string;
  /** On-page H1. */
  heading: string;
  /** Meta description used for the description tag and social cards. */
  description: string;
  /** Introductory paragraphs. Plain facts about what the list contains. */
  intro: string[];
  /** Raw category values stored in the tools table. */
  members: string[];
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'writing-marketing-seo',
    label: 'Writing, Marketing & SEO',
    title: 'Best AI Writing, Marketing & SEO Tools (2026)',
    heading: 'AI Writing, Marketing & SEO Tools',
    description:
      'AI writing assistants, copywriting platforms, marketing tools and SEO software listed in the Top AI Tools 2026 directory, with pricing models and vendor links.',
    intro: [
      'This page collects every writing, copywriting, marketing and SEO tool listed in the directory. Each card links to a full review page that records the pricing model, the core features and the vendor site, so you can check the current terms yourself.',
      'The list is sorted by the reader rating where one exists; tools without a rating appear after the rated ones. No category score is calculated or invented.',
    ],
    members: ['Writing', 'Marketing & Copywriting', 'Marketing', 'SEO'],
  },
  {
    slug: 'coding-agents',
    label: 'Coding Agents',
    title: 'Best AI Coding Tools & Agents (2026)',
    heading: 'AI Coding Tools & Agents',
    description:
      'AI coding assistants, autonomous coding agents and developer tools in the Top AI Tools 2026 directory, with pricing and links to the vendor pages.',
    intro: [
      'Assistants and agents that write, complete, review or refactor code. The category covers IDE extensions, terminal agents and cloud development platforms.',
      'Every listing links to a review page with the recorded pricing model and features. Check the vendor page for current plan limits, because they change more often than any directory can track.',
    ],
    members: ['Coding Agents'],
  },
  {
    slug: 'llms-chat',
    label: 'LLMs & Chat Assistant',
    title: 'Best AI Chat Assistants & AI Models (2026)',
    heading: 'AI Chat Assistants & Language Models',
    description:
      'AI chat assistants, reasoning models and general-purpose language models listed in the Top AI Tools 2026 directory, with free and paid plan details.',
    intro: [
      'General-purpose assistants and the model families behind them: chat products, reasoning models and hosted APIs. This is the largest category in the directory.',
      'Plan names, model versions and limits change frequently. Each tool page records what was checked and links to the vendor so you can confirm the current offer.',
    ],
    members: ['LLMs & Reasoning', 'LLMs', 'Entertainment & Chat'],
  },
  {
    slug: 'image-design',
    label: 'Image & Design',
    title: 'Best AI Image Generators & Design Tools (2026)',
    heading: 'AI Image Generators & Design Tools',
    description:
      'AI image generators, design assistants and upscaling tools in the Top AI Tools 2026 directory, with pricing and vendor links.',
    intro: [
      'Text-to-image generators, editing and upscaling tools, and design platforms that use AI for layout and asset creation.',
      'Entries are listed with the pricing model recorded from the vendor page. Free credits and trial allowances are labelled as such rather than as permanently free access.',
    ],
    members: ['Image Generation', 'Design'],
  },
  {
    slug: 'video-generation',
    label: 'Video Generation',
    title: 'Best AI Video Generators (2026)',
    heading: 'AI Video Generators',
    description:
      'AI video generation and editing tools in the Top AI Tools 2026 directory, with pricing models, credit costs and vendor links.',
    intro: [
      'Text-to-video and image-to-video generators, plus editing platforms that add AI features to an existing video workflow.',
      'Video tools usually price per second or per credit, so the recorded pricing model notes the unit where the vendor publishes one. Confirm current rates on the vendor site.',
    ],
    members: ['Video Generation', 'Video', 'Photo & Video'],
  },
  {
    slug: 'script-to-video',
    label: 'Script to Video',
    title: 'Best AI Script-to-Video Tools (2026)',
    heading: 'AI Script-to-Video Tools',
    description:
      'Tools that turn a written script into a narrated, edited video, listed in the Top AI Tools 2026 directory with pricing and vendor links.',
    intro: [
      'Tools aimed at turning a script or prompt into a finished video with generated scenes, voice-over or avatars. They sit between text generation and video production.',
      'Each entry links to a review page with the pricing model and features recorded from the vendor.',
    ],
    members: ['Script to Video'],
  },
  {
    slug: 'audio-voice',
    label: 'Audio & Voice',
    title: 'Best AI Audio & Voice Tools (2026)',
    heading: 'AI Audio & Voice Tools',
    description:
      'Text-to-speech, voice cloning, music generation and transcription tools in the Top AI Tools 2026 directory, with pricing and vendor links.',
    intro: [
      'Speech synthesis, voice cloning, music generation, transcription and audio editing tools.',
      'Voice and audio products are typically sold per character, per minute or per credit. The recorded pricing model notes the unit where the vendor publishes one.',
    ],
    members: ['Audio & Voice', 'Audio'],
  },
  {
    slug: 'agents-automations',
    label: 'Agents & Automations',
    title: 'Best AI Agents & Workflow Automation Tools (2026)',
    heading: 'AI Agents & Workflow Automation',
    description:
      'AI agent frameworks and workflow automation platforms in the Top AI Tools 2026 directory, with pricing and vendor links.',
    intro: [
      'Platforms for building autonomous agents and for wiring AI steps into existing business workflows, from visual automation builders to agent SDKs.',
      'Entries list the pricing model recorded from the vendor; usage-based automation tools often charge per task or per credit, which the review page notes.',
    ],
    members: ['Agents', 'Workflow Automation', 'Automation'],
  },
  {
    slug: 'search-data',
    label: 'Search & Data',
    title: 'Best AI Search, Research & Data Tools (2026)',
    heading: 'AI Search, Research & Data Tools',
    description:
      'AI search engines, research assistants, web scraping and vector database tools in the Top AI Tools 2026 directory.',
    intro: [
      'Search and retrieval products built for people and for agents: answer engines, research assistants, crawling and extraction APIs, and vector databases.',
      'Many of these are sold as developer APIs with free tiers measured in requests or credits. The review page records the model and links to the vendor pricing table.',
    ],
    members: ['Search', 'Data Extraction', 'Vector Databases'],
  },
  {
    slug: 'productivity',
    label: 'Productivity',
    title: 'Best AI Productivity & Presentation Tools (2026)',
    heading: 'AI Productivity & Presentation Tools',
    description:
      'AI note-taking, meeting, document and presentation tools in the Top AI Tools 2026 directory, with pricing and vendor links.',
    intro: [
      'Tools that remove routine work: meeting notes and transcription, document drafting, email assistance, scheduling and presentation generation.',
      'Seats and workspace limits usually decide the price here, so the review page records the plan structure as published by the vendor.',
    ],
    members: ['Productivity', 'Presentations'],
  },
  {
    slug: 'infrastructure',
    label: 'Infrastructure',
    title: 'Best AI Infrastructure & Developer Platforms (2026)',
    heading: 'AI Infrastructure & Developer Platforms',
    description:
      'LLM hosting, inference, orchestration and MLOps platforms in the Top AI Tools 2026 directory, with pricing models and vendor links.',
    intro: [
      'The layer under the products: model hosting and inference providers, orchestration frameworks, vector and cloud infrastructure, and MLOps tooling.',
      'Pricing is usually usage-based, per token, per hour of compute or per request. Recorded rates are a snapshot; the vendor page is authoritative.',
    ],
    members: ['LLM Infrastructure', 'Cloud', 'MLOps', 'LLM Frameworks'],
  },
  {
    slug: 'analytics',
    label: 'Analytics',
    title: 'Best AI Analytics Tools (2026)',
    heading: 'AI Analytics Tools',
    description:
      'AI analytics and business intelligence tools in the Top AI Tools 2026 directory, with pricing and vendor links.',
    intro: [
      'Analytics products that use AI for querying, forecasting, anomaly detection or reporting on business data.',
      'Each listing links to a review page with the pricing model and features recorded from the vendor site.',
    ],
    members: ['Analytics'],
  },
];

export function getCategory(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getCategorySlugForLabel(label: string): string | undefined {
  return CATEGORIES.find((category) => category.label === label)?.slug;
}
