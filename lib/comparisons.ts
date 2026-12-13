// Curated head-to-head pairs. Every slug points at a tool that already has a
// listing, and every page renders only fields recorded in this directory.
export interface ComparisonPair {
  a: string;
  b: string;
  categorySlug: string;
}

export const COMPARISON_PAIRS: ComparisonPair[] = [
  // Assistants
  { a: 'chatgpt', b: 'claude-3-5-sonnet', categorySlug: 'llms-chat' },
  { a: 'chatgpt', b: 'gemini-advanced', categorySlug: 'llms-chat' },
  { a: 'claude-3-5-sonnet', b: 'gemini-advanced', categorySlug: 'llms-chat' },
  { a: 'chatgpt', b: 'perplexity', categorySlug: 'llms-chat' },
  // Search and retrieval
  { a: 'perplexity', b: 'microsoft-copilot', categorySlug: 'search-data' },
  { a: 'exa', b: 'tavily', categorySlug: 'search-data' },
  { a: 'apify', b: 'firecrawl', categorySlug: 'search-data' },
  // Coding agents
  { a: 'cursor', b: 'github-copilot', categorySlug: 'coding-agents' },
  { a: 'cursor', b: 'claude-code', categorySlug: 'coding-agents' },
  { a: 'cursor', b: 'devin', categorySlug: 'coding-agents' },
  { a: 'github-copilot', b: 'claude-code', categorySlug: 'coding-agents' },
  // Image generation
  { a: 'midjourney', b: 'adobe-firefly', categorySlug: 'image-design' },
  { a: 'ideogram', b: 'midjourney', categorySlug: 'image-design' },
  { a: 'recraft', b: 'adobe-firefly', categorySlug: 'image-design' },
  { a: 'leonardo-ai', b: 'midjourney', categorySlug: 'image-design' },
  // Video generation
  { a: 'runway-gen3', b: 'sora', categorySlug: 'video-generation' },
  { a: 'kling-ai', b: 'runway-gen3', categorySlug: 'video-generation' },
  { a: 'pika-labs', b: 'kling-ai', categorySlug: 'video-generation' },
  { a: 'luma-ai', b: 'runway-gen3', categorySlug: 'video-generation' },
  // Audio and voice
  { a: 'suno', b: 'udio', categorySlug: 'audio-voice' },
  { a: 'elevenlabs', b: 'descript', categorySlug: 'audio-voice' },
  // Writing
  { a: 'jasper-ai', b: 'copy-ai', categorySlug: 'writing-marketing-seo' },
  { a: 'writesonic', b: 'jasper-ai', categorySlug: 'writing-marketing-seo' },
  { a: 'grammarly', b: 'notion-ai', categorySlug: 'writing-marketing-seo' },
  // Agents and automation
  { a: 'n8n', b: 'zapier', categorySlug: 'agents-automations' },
  { a: 'make', b: 'zapier', categorySlug: 'agents-automations' },
  { a: 'langchain', b: 'crewai', categorySlug: 'agents-automations' },
  // Infrastructure
  { a: 'groq', b: 'together-ai', categorySlug: 'infrastructure' },
  { a: 'huggingface', b: 'replicate', categorySlug: 'infrastructure' },
  { a: 'weaviate', b: 'pinecone', categorySlug: 'infrastructure' },
];

export function pairSlug(a: string, b: string): string | null {
  const pair = COMPARISON_PAIRS.find(
    (entry) => (entry.a === a && entry.b === b) || (entry.a === b && entry.b === a)
  );
  return pair ? `${pair.a}-vs-${pair.b}` : null;
}

export function getPairBySlug(slug: string): ComparisonPair | null {
  return COMPARISON_PAIRS.find((entry) => `${entry.a}-vs-${entry.b}` === slug) ?? null;
}

export function getPairsForTool(slug: string): ComparisonPair[] {
  return COMPARISON_PAIRS.filter((entry) => entry.a === slug || entry.b === slug);
}
