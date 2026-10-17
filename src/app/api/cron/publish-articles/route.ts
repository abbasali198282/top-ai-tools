import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const maxDuration = 60;

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const ARTICLE_THEMES = [
  {
    category: 'Coding Agents',
    focus: 'Multi-file code generation, AST parsing, context retention, and automated CI/CD refactoring',
  },
  {
    category: 'LLMs & Reasoning',
    focus: 'Chain-of-thought verification, hallucination drop rates in complex datasets, and multi-step logic',
  },
  {
    category: 'Productivity',
    focus: 'Enterprise search retrieval latency, dynamic prompt chaining, and real-time document indexing',
  },
  {
    category: 'Audio & Voice',
    focus: 'Sub-200ms latency neural synthesis, bidirectional WebRTC audio streams, and ambient noise cancelation',
  },
  {
    category: 'Image Generation',
    focus: 'Diffusion vs Flow-matching architectures, text-rendering coherence, and parameter-efficient scaling',
  },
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
        { error: 'OPENAI_API_KEY is missing. Halting execution to prevent placeholder publishing.' },
        { status: 500 }
      );
    }

    const theme = ARTICLE_THEMES[Math.floor(Math.random() * ARTICLE_THEMES.length)];

    const { data: realTools } = await supabase
      .from('tools')
      .select('name, slug, category, rating, best_for, pricing_type, starting_price')
      .eq('category', theme.category)
      .limit(6);

    const toolsToCite = realTools && realTools.length >= 2
      ? realTools
      : [
          { name: 'Cursor AI', slug: 'cursor', category: 'Coding Agents' },
          { name: 'Claude 3.5 Sonnet', slug: 'claude-3-5-sonnet', category: 'LLMs & Reasoning' },
          { name: 'DeepSeek V3', slug: 'deepseek-v3', category: 'LLMs & Reasoning' },
        ];

    const internalLinksReference = toolsToCite
      .map((t) => `- Tool: "${t.name}" -> URL: "/tools/${t.slug}"`)
      .join('\n');

    const systemPrompt = `You are a Principal AI Systems Engineer and lead benchmark researcher for "Top AI Tools" (https://www.topai-tools.org). You write deep, authoritative, long-form technical guides designed to rank #1 on Google. Avoid superficial marketing buzzwords; provide technical depth, architecture teardowns, token math, latency comparisons, and concrete production trade-offs.`;

    const userPrompt = `
Write an exhaustive, high-ranking technical article (1,400 to 1,800 words) in the category: "${theme.category}".
Focus Area: ${theme.focus}.

Target Real Tools to analyze and cite:
${internalLinksReference}

MANDATORY SEO & CONTENT REQUIREMENTS:
1. Return your entire response as clean, valid JSON with this exact schema:
{
  "title": "Comprehensive headline targeting technical search queries",
  "slug": "url-friendly-slug-with-no-spaces",
  "meta_description": "Precise, 150-160 character meta description designed for high CTR on Google",
  "excerpt": "A sharp 2-sentence summary highlighting core technical benchmarks and findings",
  "read_time": "Estimated reading time (e.g. 7 min read)",
  "html_content": "Full article body formatted in valid semantic HTML"
}

2. Inside "html_content":
   - Use <h2> and <h3> for structured headings.
   - Use <p> with substantial, analytical depth.
   - Use <ul>, <li>, and <code> where discussing technical terms.
   - Include a comparison <table> contrasting metrics such as latency, context window, and pricing.
   - You MUST embed this exact quote verbatim inside a <blockquote>:
     "(Seo Experts Says : Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)"
   - You MUST include actual internal links to the analyzed tools using:
     <a href="/tools/[slug]" class="text-cyan-400 font-semibold hover:underline">[Tool Name]</a>
`;

    const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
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

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      return NextResponse.json({ error: 'OpenAI API call failed', details: errorText }, { status: 502 });
    }

    const aiData = await aiResponse.json();
    const rawContent = aiData.choices[0]?.message?.content;
    const parsedArticle = JSON.parse(rawContent);

    const cleanSlug = `${parsedArticle.slug
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const { data: insertedArticle, error: dbError } = await supabase
      .from('articles')
      .insert([
        {
          slug: cleanSlug,
          title: parsedArticle.title,
          excerpt: parsedArticle.excerpt,
          meta_description: parsedArticle.meta_description,
          content: parsedArticle.html_content,
          author_name: 'AI Benchmark Editorial Bot',
          author_role: 'Autonomous Systems Analyst',
          category: theme.category,
          read_time: parsedArticle.read_time || '8 min read',
          is_ai_generated: true,
          published_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ error: 'Database insertion error', details: dbError.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      articleId: insertedArticle.id,
      slug: insertedArticle.slug,
      title: insertedArticle.title,
      published_at: insertedArticle.published_at,
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Fatal cron execution failure', message: error.message }, { status: 500 });
  }
}