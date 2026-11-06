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

export async function getSiteReviews(limit = 100): Promise<SiteReview[]> {
  const { data, error } = await reviewsClient()
    .from('site_reviews')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data as SiteReview[];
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
