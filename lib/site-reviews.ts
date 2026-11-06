import { createClient } from '@supabase/supabase-js';

export interface SiteReview {
  id: string;
  author_name: string;
  goal: string;
  ease: number;
  navigation: string;
  speed: string;
  clarity: number;
  device: string;
  problems: string | null;
  liked: string | null;
  improve: string | null;
  recommend: number;
  page_path: string | null;
  created_at: string;
}

// Until the dedicated site_reviews table is created, visitor reviews are kept
// in the shared submissions table behind a reserved status/category pair.
export const REVIEW_STATUS = 'site_review';
export const REVIEW_CATEGORY = 'Site review';

export function isMissingTable(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return (
    error.code === 'PGRST205' ||
    error.code === '42P01' ||
    /could not find the table|relation .* does not exist/i.test(error.message || '')
  );
}

interface StoredAnswers {
  goal: string;
  ease: number;
  navigation: string;
  speed: string;
  clarity: number;
  device: string;
  problems: string | null;
  liked: string | null;
  improve: string | null;
  recommend: number;
  page_path: string | null;
}

export interface SiteReviewStats {
  count: number;
  averageRecommend: number;
  promoterShare: number;
  averageEase: number;
  averageClarity: number;
}

function reviewsClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

function fromFallback(row: {
  id: string;
  name: string | null;
  description: string | null;
  submitted_at: string | null;
}): SiteReview | null {
  try {
    const parsed = JSON.parse(row.description || '') as StoredAnswers;
    if (!parsed || typeof parsed.goal !== 'string' || typeof parsed.recommend !== 'number') {
      return null;
    }
    return {
      id: row.id,
      author_name: row.name || 'Anonymous',
      goal: parsed.goal,
      ease: parsed.ease,
      navigation: parsed.navigation,
      speed: parsed.speed,
      clarity: parsed.clarity,
      device: parsed.device,
      problems: parsed.problems ?? null,
      liked: parsed.liked ?? null,
      improve: parsed.improve ?? null,
      recommend: parsed.recommend,
      page_path: parsed.page_path ?? null,
      created_at: row.submitted_at || new Date(0).toISOString(),
    };
  } catch {
    return null;
  }
}

export async function getSiteReviews(limit = 100): Promise<SiteReview[]> {
  const client = reviewsClient();

  const [dedicated, fallback] = await Promise.all([
    client
      .from('site_reviews')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(limit),
    client
      .from('tool_submissions')
      .select('id,name,description,submitted_at')
      .eq('status', REVIEW_STATUS)
      .eq('category', REVIEW_CATEGORY)
      .order('submitted_at', { ascending: false })
      .limit(limit),
  ]);

  const dedicatedRows = (dedicated.data as SiteReview[] | null) ?? [];
  const fallbackRows = ((fallback.data as Parameters<typeof fromFallback>[0][] | null) ?? [])
    .map(fromFallback)
    .filter((row): row is SiteReview => row !== null);

  return [...dedicatedRows, ...fallbackRows]
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    .slice(0, limit);
}

export function summariseReviews(reviews: SiteReview[]): SiteReviewStats {
  if (reviews.length === 0) {
    return { count: 0, averageRecommend: 0, promoterShare: 0, averageEase: 0, averageClarity: 0 };
  }

  const mean = (values: number[]) => values.reduce((total, value) => total + value, 0) / values.length;

  return {
    count: reviews.length,
    averageRecommend: Math.round(mean(reviews.map((r) => r.recommend)) * 10) / 10,
    promoterShare: Math.round(
      (reviews.filter((r) => r.recommend >= 9).length / reviews.length) * 100
    ),
    averageEase: Math.round(mean(reviews.map((r) => r.ease)) * 10) / 10,
    averageClarity: Math.round(mean(reviews.map((r) => r.clarity)) * 10) / 10,
  };
}

export async function getSiteReviewStats(): Promise<SiteReviewStats> {
  const reviews = await getSiteReviews(200);
  return summariseReviews(reviews);
}
