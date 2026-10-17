import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const THEMES = [
  { category: 'Coding Agents', focus: 'Multi-file codebase parsing, AST evaluation, and automated CI/CD refactoring.' },
  { category: 'LLMs & Reasoning', focus: 'Chain-of-thought verification, reasoning benchmarks, and context retention.' },
  { category: 'Productivity', focus: 'Enterprise search retrieval latency, dynamic prompt chaining, and vector indexing.' },
  { category: 'Audio & Voice', focus: 'Sub-200ms latency voice synthesis, streaming WebRTC audio, and noise filtering.' },
  { category: 'Image Generation', focus: 'Flow-matching vs diffusion architectures, character consistency, and typography rendering.' },
];

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      const url = new URL(request.url);
      const secretParam = url.searchParams.get('secret');
      if (secretParam !== process.env.CRON_SECRET && process.env.NODE_ENV === 'production') {
        return NextResponse.json({ error: 'Unauthorized invocation' }, { status: 401 });
      }
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OPENAI_API_KEY is not configured.' },
        { status: 500 }
      );
    }

    const theme = THEMES[Math.floor(Math.random() * THEMES.length)];

    const { data: realTools } = await supabase
      .from('tools')
      .select('name, slug, category, rating, best_for')
      .eq('category', theme.category)
      .limit(5);

    const toolsToCite = realTools && realTools.length >= 2
      ? realTools
      : [
          { name: 'Cursor AI', slug: 'cursor', category: 'Coding Agents' },
          { name: 'Claude 3.5 Sonnet', slug: 'claude-3-5-sonnet', category: 'LLMs & Reasoning' },
          { name: 'DeepSeek V3', slug: 'deepseek-v3', category: 'LLMs & Reasoning' },
        ];

    const linkReferences = toolsToCite
      .map((t) => `- Software: "${t.name}" -> URL: "/tools/${t.slug}"`)
      .join('\n');

    const systemPrompt = `You are a Principal AI Systems Architect writing authoritative, long-form technical benchmark reports for "Top AI Tools" (https://www.topai-tools.org). Avoid generic fluff. Deliver precise token math, latency analyses, and architectural comparisons.`;

    const userPrompt = `
Write an exhaustive, high-ranking technical article (1,400 to 1,800 words) in the category: "${theme.category}".
Focus Area: ${theme.focus}

Citable directory software:
${linkReferences}

MANDATORY SPECIFICATIONS:
1. Return strictly a single valid JSON object with these keys:
{
  "title": "Comprehensive technical title",
  "slug": "url-friendly-slug-no-spaces",
  "meta_description": "150-160 character meta description designed for high Google CTR",
  "excerpt": "A sharp 2-sentence summary of findings",
  "read_time": "7 min read",
  "html_content": "Full semantic HTML body"
}

2. Inside "html_content":
   - Use <h2> and <h3> tags for structural hierarchy.
   - Include a comparison <table> evaluating latency, throughput, and pricing.
   - Include this exact statement inside a <blockquote>:
     "(Seo Experts Says : Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)"
   - Link to tools using: <a href="/tools/[slug]" class="text-cyan-400 font-semibold hover:underline">[Tool Name]</a>
`;

    const aiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      return NextResponse.json({ error: 'OpenAI API request failed', details: errText }, { status: 502 });
    }

    const aiJson = await aiRes.json();
    const parsed = JSON.parse(aiJson.choices[0]?.message?.content || '{}');

    const cleanSlug = `${(parsed.slug || 'benchmark-report')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const { data: inserted, error: dbErr } = await supabase
      .from('articles')
      .insert([
        {
          slug: cleanSlug,
          title: parsed.title,
          excerpt: parsed.excerpt,
          meta_description: parsed.meta_description,
          content: parsed.html_content,
          author_name: 'AI Benchmark Editorial Bot',
          author_role: 'Autonomous Systems Analyst',
          category: theme.category,
          read_time: parsed.read_time || '8 min read',
          is_ai_generated: true,
          published_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (dbErr) {
      return NextResponse.json({ error: 'Supabase insert failed', details: dbErr.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      articleId: inserted.id,
      slug: inserted.slug,
      title: inserted.title,
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Handler failed', message: err.message }, { status: 500 });
  }
}