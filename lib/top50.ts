// Editorial capability ranking for /top-50.
// Selection criteria: breadth of use cases, platform/API depth, and adoption.
// This is a curated ranking by the research desk, not a benchmark of measured output.

export interface Top50Entry {
  slug: string;
  name: string;
  category: string;
  note: string;
}

export const TOP_50: Top50Entry[] = [
  // Frontier assistants
  { slug: 'chatgpt', name: 'ChatGPT', category: 'LLMs & Reasoning', note: 'OpenAI\u2019s assistant and API platform, used across writing, analysis, coding and image generation.' },
  { slug: 'claude-3-5-sonnet', name: 'Claude', category: 'LLMs & Reasoning', note: 'Anthropic\u2019s assistant family, known for long-document reasoning and strong coding performance.' },
  { slug: 'gemini-advanced', name: 'Gemini', category: 'LLMs & Reasoning', note: 'Google\u2019s multimodal assistant, wired into Workspace apps with very long context windows.' },
  { slug: 'grok', name: 'Grok', category: 'LLMs & Reasoning', note: 'xAI\u2019s assistant with real-time access to X posts and a developer API.' },
  { slug: 'deepseek-v3', name: 'DeepSeek', category: 'LLMs & Reasoning', note: 'Open-weight reasoning models with low-cost API access.' },

  // Search and retrieval
  { slug: 'perplexity', name: 'Perplexity', category: 'Search', note: 'Answer engine with inline citations, plus a developer search API.' },
  { slug: 'exa', name: 'Exa', category: 'Search', note: 'Neural search API built for AI apps and embedding-based retrieval.' },
  { slug: 'tavily', name: 'Tavily', category: 'Search', note: 'Search API designed for LLM agents and RAG pipelines.' },
  { slug: 'kimi', name: 'Kimi', category: 'Search', note: 'Moonshot AI\u2019s long-context assistant, used for document and web research.' },
  { slug: 'microsoft-copilot', name: 'Microsoft Copilot', category: 'Search', note: 'Microsoft\u2019s assistant across Windows, Microsoft 365 and Bing.' },

  // Coding agents
  { slug: 'cursor', name: 'Cursor', category: 'Coding Agents', note: 'AI-first code editor with multi-file editing and an agent mode.' },
  { slug: 'github-copilot', name: 'GitHub Copilot', category: 'Coding Agents', note: 'Code completion and chat embedded across IDEs and GitHub.' },
  { slug: 'claude-code', name: 'Claude Code', category: 'Coding Agents', note: 'Anthropic\u2019s terminal-based coding agent for large repositories.' },
  { slug: 'v0-dev', name: 'v0', category: 'Coding Agents', note: 'Vercel\u2019s generative UI builder that turns prompts into React interfaces.' },
  { slug: 'devin', name: 'Devin', category: 'Coding Agents', note: 'Cognition\u2019s autonomous software engineering agent.' },

  // Image generation
  { slug: 'midjourney', name: 'Midjourney', category: 'Image Generation', note: 'Stylised text-to-image generation with one of the most distinctive aesthetic models.' },
  { slug: 'adobe-firefly', name: 'Adobe Firefly', category: 'Image Generation', note: 'Adobe\u2019s commercially safe image models, built into Creative Cloud apps.' },
  { slug: 'ideogram', name: 'Ideogram', category: 'Image Generation', note: 'Image generation tuned for legible text inside posters and graphics.' },
  { slug: 'recraft', name: 'Recraft', category: 'Image Generation', note: 'Vector-native generation for design assets and brand systems.' },
  { slug: 'leonardo-ai', name: 'Leonardo AI', category: 'Image Generation', note: 'Game-asset and concept-art generation with custom trained models.' },

  // Video generation
  { slug: 'runway-gen3', name: 'Runway', category: 'Video Generation', note: 'AI video generation and editing suite used in film and advertising pipelines.' },
  { slug: 'kling-ai', name: 'Kling AI', category: 'Video Generation', note: 'Video models with image-to-video and motion control.' },
  { slug: 'sora', name: 'Sora', category: 'Video Generation', note: 'OpenAI\u2019s text-to-video model.' },
  { slug: 'pika-labs', name: 'Pika', category: 'Video Generation', note: 'Short-form video generation with effects and restyling.' },
  { slug: 'luma-ai', name: 'Luma AI', category: 'Video Generation', note: 'Dream Machine video generation plus 3D capture tooling.' },

  // Audio and voice
  { slug: 'elevenlabs', name: 'ElevenLabs', category: 'Audio & Voice', note: 'Text-to-speech, voice cloning and dubbing API.' },
  { slug: 'suno', name: 'Suno', category: 'Audio & Voice', note: 'Text-to-song generation with vocals and full arrangements.' },
  { slug: 'udio', name: 'Udio', category: 'Audio & Voice', note: 'AI music generation with extendable tracks and stem export.' },
  { slug: 'descript', name: 'Descript', category: 'Audio & Voice', note: 'Audio and video editor where the transcript is the timeline, plus voice cloning.' },
  { slug: 'heygen', name: 'HeyGen', category: 'Audio & Voice', note: 'AI avatar videos and automated video translation.' },

  // Writing and content
  { slug: 'jasper-ai', name: 'Jasper', category: 'Writing', note: 'Enterprise marketing copy platform with brand voice controls.' },
  { slug: 'grammarly', name: 'Grammarly', category: 'Writing', note: 'Writing assistant for grammar, tone and generation across apps.' },
  { slug: 'writesonic', name: 'Writesonic', category: 'Writing', note: 'AI writing suite with SEO research and paraphrasing tools.' },
  { slug: 'copy-ai', name: 'Copy.ai', category: 'Writing', note: 'Template-driven marketing copy generation.' },
  { slug: 'notion-ai', name: 'Notion AI', category: 'Writing', note: 'AI writing, summarising and Q&A inside Notion workspaces.' },

  // Agents and automation
  { slug: 'langchain', name: 'LangChain', category: 'Agents', note: 'Open-source framework for LLM apps, RAG pipelines and agents.' },
  { slug: 'crewai', name: 'CrewAI', category: 'Agents', note: 'Multi-agent orchestration framework for role-based agent crews.' },
  { slug: 'n8n', name: 'n8n', category: 'Workflow Automation', note: 'Source-available workflow automation with AI and agent nodes.' },
  { slug: 'zapier', name: 'Zapier', category: 'Workflow Automation', note: 'No-code automation across thousands of apps, with AI steps.' },
  { slug: 'make', name: 'Make', category: 'Workflow Automation', note: 'Visual automation builder with AI modules and scenario logic.' },

  // Model and retrieval infrastructure
  { slug: 'huggingface', name: 'Hugging Face', category: 'LLM Infrastructure', note: 'Model hub, datasets and inference endpoints for open models.' },
  { slug: 'groq', name: 'Groq', category: 'LLM Infrastructure', note: 'Low-latency inference API running open models on custom hardware.' },
  { slug: 'together-ai', name: 'Together AI', category: 'LLM Infrastructure', note: 'Open-model inference, fine-tuning and GPU platform.' },
  { slug: 'replicate', name: 'Replicate', category: 'LLM Infrastructure', note: 'Run and fine-tune open-source models through one API.' },
  { slug: 'weaviate', name: 'Weaviate', category: 'LLM Infrastructure', note: 'Open-source vector database for hybrid search and RAG.' },

  // Web data
  { slug: 'apify', name: 'Apify', category: 'Data Extraction', note: 'Web scraping and automation platform with a large actor library.' },
  { slug: 'firecrawl', name: 'Firecrawl', category: 'Data Extraction', note: 'Crawls websites and converts them into LLM-ready markdown.' },
  { slug: 'serpapi', name: 'SerpApi', category: 'Data Extraction', note: 'Real-time search engine results as structured JSON.' },
  { slug: 'scrapegraph-ai', name: 'ScrapeGraphAI', category: 'Data Extraction', note: 'Prompt-driven scraping that returns structured data from pages.' },
  { slug: 'bright-data', name: 'Bright Data', category: 'Data Extraction', note: 'Large-scale web data collection with proxy and scraping APIs.' },
];
