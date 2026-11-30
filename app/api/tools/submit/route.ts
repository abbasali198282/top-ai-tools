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

function cleanString(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  return text ? text.slice(0, max) : null;
}

function cleanList(value: unknown, max: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, max);
}

function cleanFlag(value: unknown): boolean | null {
  return typeof value === 'boolean' ? value : null;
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
    const taglineInput = cleanString(body.tagline, 140);
    const tagline = taglineInput
      ? taglineInput
      : trimmedDescription.length > 90
        ? trimmedDescription.slice(0, 87) + '...'
        : trimmedDescription;

    const bestFor = cleanString(body.best_for, 160);
    const features = cleanList(body.features, 8);
    const pricingType = cleanString(body.pricing_type, 40) || 'Freemium';
    const startingPrice = cleanString(body.starting_price, 40);
    const apiAvailable = cleanFlag(body.api_available);
    const noCardRequired = cleanFlag(body.no_cc_required);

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
          pricing_type: pricingType,
          starting_price: startingPrice,
          best_for: bestFor,
          // Ratings come from reader reviews only; a submission cannot carry one.
          rating: null,
          review_count: 0,
          no_cc_required: noCardRequired,
          api_available: apiAvailable,
          features: features.length > 0 ? features : undefined,
          pros: [],
          cons: [],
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