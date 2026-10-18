import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const THEMES = [
  {
    category: 'Coding Agents',
    focus: 'Multi-file codebase parsing, AST evaluation, latency under refactoring load, and automated CI/CD integration.',
  },
  {
    category: 'LLMs & Reasoning',
    focus: 'Chain-of-thought verification, instruction-following benchmarks, context retention degradation, and inference token economics.',
  },
  {
    category: 'Productivity',
    focus: 'Enterprise search retrieval latency, dynamic prompt chaining, vector index synchronization, and knowledge workflow bottlenecks.',
  },
  {
    category: 'Audio & Voice',
    focus: 'Sub-200ms latency voice synthesis, full-duplex WebRTC streaming, acoustic noise cancellation, and conversational turn-taking.',
  },
  {
    category: 'Image Generation',
    focus: 'Flow-matching vs diffusion architectures, prompt fidelity, anatomical consistency, and complex typography rendering.',
  },
];

const SENIOR_AUTHORS = [
  { name: 'Dr. Marcus Vance', role: 'Staff AI Systems Architect' },
  { name: 'Elena Rostova', role: 'Principal ML Benchmark Engineer' },
  { name: 'Julian Thorne', role: 'Senior Infrastructure & Models Reviewer' },
  { name: 'Sophia Chen', role: 'Lead Autonomous Systems Researcher' },
];

export async function GET(request: NextRequest) {
  try {
    // 1. Authorize execution
    const authHeader = request.headers.get('authorization');
    const secretParam = request.nextUrl.searchParams.get('secret');

    const isVercelCron =
      process.env.CRON_SECRET && authHeader === `Bearer ${process.env.CRON_SECRET}`;
    const isManualParam =
      secretParam === 'topai_secret_2026' ||
      (process.env.CRON_SECRET && secretParam === process.env.CRON_SECRET);

    if (!isVercelCron && !isManualParam && process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        {
          error: 'Unauthorized invocation',
          debug: {
            hasCronSecretEnv: Boolean(process.env.CRON_SECRET),
            receivedParam: secretParam || null,
          },
        },
        { status: 401 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OPENAI_API_KEY environment variable is not configured.' },
        { status: 500 }
      );
    }

    // 2. Select theme & real tools for internal contextual links
    const theme = THEMES[Math.floor(Math.random() * THEMES.length)];
    const author = SENIOR_AUTHORS[Math.floor(Math.random() * SENIOR_AUTHORS.length)];

    const { data: realTools } = await supabase
      .from('tools')
      .select('name, slug, category, rating, best_for')
      .ilike('category', `%${theme.category.split(' ')[0]}%`)
      .limit(6);

    const toolsToCite =
      realTools && realTools.length >= 2
        ? realTools
        : [
            { name: 'Superhuman AI', slug: 'superhuman-ai', category: 'Productivity' },
            { name: 'Claude 3.5 Sonnet', slug: 'claude-3-5-sonnet', category: 'LLMs & Reasoning' },
            { name: 'Devin', slug: 'devin', category: 'Coding Agents' },
          ];

    const linkReferences = toolsToCite
      .map((t) => `- Software: "${t.name}" -> Directory Slug URL: "/tools/${t.slug}"`)
      .join('\n');

    // 3. Prompts designed strictly to produce humanized, high-ranking prose
    const systemPrompt = `You are ${author.name}, ${author.role} at "Top AI Tools" (https://www.topai-tools.org).
You write rigorous, candid, and engaging technical articles for software engineers, ML researchers, and technical leaders.
You never sound like a machine. Avoid repetitive AI formulas, overly cheerful marketing buzzwords (e.g. "game changer", "testament", "delve", "tapestry"), and bland introductions.
Jump straight into the real-world engineering challenge, specific trade-offs, and empirical findings.`;

    const userPrompt = `
Write an authoritative, highly engaging technical teardown and benchmark article (1,200 to 1,600 words) in the category: "${theme.category}".
Focus Area: ${theme.focus}

Citable tools currently indexed in our live directory:
${linkReferences}

MANDATORY EDITORIAL REQUIREMENTS:
1. Return strictly a single valid JSON object matching this schema:
{
  "title": "Compelling, specific headline (e.g. Beyond the Benchmark: How Coding Agents Actually Handle 50-File Pull Requests)",
  "slug": "clean-url-friendly-slug-no-spaces",
  "meta_description": "Precise, click-worthy search description between 140 and 155 characters",
  "excerpt": "A punchy 2-sentence hook highlighting the empirical trade-off discovered during benchmarking",
  "read_time": "7 min read",
  "html_content": "Full semantic HTML body"
}

2. Inside "html_content":
  - Use <h2> and <h3> tags for a clean reading hierarchy.
  - Present concrete numbers: token latency (ms), context window degradation, memory overhead, and compute costs.
  - Include an HTML <table> comparing 3-4 architectural parameters.
  - Weave in contextual links to tools naturally using: <a href="/tools/[slug]" class="text-cyan-400 font-semibold hover:underline">[Tool Name]</a>
  - Include this exact statement inside a prominent <blockquote>:
    "(Seo Experts Says : Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)"
  - End with a sharp, unambiguous engineering recommendation explaining when to adopt and when to avoid these tools.
`;

    // 4. Request generation from OpenAI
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
        temperature: 0.72,
      }),
    });

    if (!aiRes.ok) {
      const errText = await aiRes.text();
      return NextResponse.json({ error: 'OpenAI generation failed', details: errText }, { status: 502 });
    }

    const aiJson = await aiRes.json();
    const parsed = JSON.parse(aiJson.choices[0]?.message?.content || '{}');

    if (!parsed.title || !parsed.html_content) {
      return NextResponse.json({ error: 'Incomplete content structure returned from model.' }, { status: 500 });
    }

    const cleanSlug = `${(parsed.slug || 'benchmark-report')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    // 5. Insert directly into Supabase articles table
    const { data: inserted, error: dbErr } = await supabase
      .from('articles')
      .insert([
        {
          slug: cleanSlug,
          title: parsed.title,
          excerpt: parsed.excerpt,
          meta_description: parsed.meta_description,
          content: parsed.html_content,
          category: theme.category,
          published_at: new Date().toISOString(),
        },
      ])
      .select('id, slug, title')
      .single();

    if (dbErr) {
      return NextResponse.json({ error: 'Supabase insert failed', details: dbErr.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      articleId: inserted.id,
      slug: inserted.slug,
      title: inserted.title,
      url: `/articles/${inserted.slug}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Execution failed', message: err.message }, { status: 500 });
  }
}