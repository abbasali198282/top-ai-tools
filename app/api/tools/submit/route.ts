import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, website_url, category, description } = body;

    if (!name || !website_url || !category || !description) {
      return NextResponse.json(
        { error: 'Missing required submission fields.' },
        { status: 400 }
      );
    }

    const trimmedName = name.trim();
    const trimmedUrl = website_url.trim();
    const trimmedCategory = category.trim();
    const trimmedDescription = description.trim();

    // 1. Generate unique slug
    let baseSlug = slugify(trimmedName);
    let finalSlug = baseSlug;

    // Check if slug already exists
    const { data: existing } = await supabase
      .from('tools')
      .select('slug')
      .eq('slug', finalSlug)
      .maybeSingle();

    if (existing) {
      finalSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }

    // 2. Create sensible defaults for non-nullable columns
    const tagline = trimmedDescription.length > 90 
      ? trimmedDescription.slice(0, 87) + '...' 
      : trimmedDescription;

    const bestFor = `Professionals & teams using ${trimmedCategory.toLowerCase()}`;

    // 3. Direct insert into live `tools` table
    const { data: tool, error: toolError } = await supabase
      .from('tools')
      .insert([
        {
          name: trimmedName,
          slug: finalSlug,
          website_url: trimmedUrl,
          category: trimmedCategory,
          description: trimmedDescription,
          tagline: tagline,
          pricing_type: 'Freemium',
          starting_price: 'Free',
          best_for: bestFor,
          rating: 4.8,
          review_count: 1,
          no_cc_required: true,
          api_available: false,
          pros: ['Instant setup', 'Intuitive interface', 'Reliable performance'],
          cons: ['Active roadmap in development'],
          faqs: [],
          is_top_50: false,
          views_count: 1,
        },
      ])
      .select('slug')
      .single();

    if (toolError) {
      console.error('Supabase error inserting into tools:', toolError);
      return NextResponse.json(
        { error: 'Failed to publish tool to live directory: ' + toolError.message },
        { status: 500 }
      );
    }

    // 4. Also store in tool_submissions for audit logs
    await supabase.from('tool_submissions').insert([
      {
        name: trimmedName,
        website_url: trimmedUrl,
        category: trimmedCategory,
        description: trimmedDescription,
        status: 'published',
      },
    ]);

    return NextResponse.json({
      success: true,
      slug: tool.slug,
      url: `/tools/${tool.slug}`,
    });
  } catch (err: any) {
    console.error('Submission processing error:', err);
    return NextResponse.json(
      { error: 'Internal server error processing live tool submission.' },
      { status: 500 }
    );
  }
}