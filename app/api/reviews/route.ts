import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { isMissingTable, REVIEW_CATEGORY, REVIEW_STATUS } from '@/lib/site-reviews';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const GOALS = ['Find a tool', 'Compare tools', 'Read reviews', 'Read news or articles', 'Something else'];
const THREE_WAY = ['Yes', 'Partly', 'No'];

function cleanText(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, max);
}

function boundedInt(value: unknown, min: number, max: number): number | null {
  const parsed = typeof value === 'number' ? value : parseInt(String(value ?? ''), 10);
  if (!Number.isFinite(parsed)) return null;
  const rounded = Math.round(parsed);
  return rounded >= min && rounded <= max ? rounded : null;
}

function choice(value: unknown, allowed: string[]): string | null {
  return typeof value === 'string' && allowed.includes(value) ? value : null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (cleanText(body.website, 100)) {
    return NextResponse.json({ ok: true });
  }

  const goal = choice(body.goal, GOALS);
  const navigation = choice(body.navigation, THREE_WAY);
  const speed = choice(body.speed, THREE_WAY);
  const device = choice(body.device, THREE_WAY);
  const ease = boundedInt(body.ease, 1, 5);
  const clarity = boundedInt(body.clarity, 1, 5);
  const recommend = boundedInt(body.recommend, 0, 10);

  if (!goal || !navigation || !speed || !device || ease === null || clarity === null || recommend === null) {
    return NextResponse.json({ error: 'Please answer all required questions.' }, { status: 400 });
  }

  const review = {
    author_name: cleanText(body.name, 60) || 'Anonymous',
    goal,
    ease,
    navigation,
    speed,
    clarity,
    device,
    problems: cleanText(body.problems, 500) || null,
    liked: cleanText(body.liked, 500) || null,
    improve: cleanText(body.improve, 500) || null,
    recommend,
    page_path: cleanText(body.page_path, 200) || null,
  };

  const { error } = await supabase.from('site_reviews').insert([review]);

  if (error && isMissingTable(error)) {
    const path = review.page_path?.startsWith('/') ? review.page_path : `/${review.page_path || ''}`;
    const { error: fallbackError } = await supabase.from('tool_submissions').insert([
      {
        name: review.author_name,
        website_url: `https://www.topai-tools.org${path}`,
        category: REVIEW_CATEGORY,
        description: JSON.stringify({
          goal: review.goal,
          ease: review.ease,
          navigation: review.navigation,
          speed: review.speed,
          clarity: review.clarity,
          device: review.device,
          problems: review.problems,
          liked: review.liked,
          improve: review.improve,
          recommend: review.recommend,
          page_path: review.page_path,
        }),
        status: REVIEW_STATUS,
      },
    ]);

    if (fallbackError) {
      console.error('site review fallback insert failed:', fallbackError.message);
      return NextResponse.json({ error: 'Could not publish the review right now.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  }

  if (error) {
    console.error('site review insert failed:', error.message);
    return NextResponse.json({ error: 'Could not publish the review right now.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
