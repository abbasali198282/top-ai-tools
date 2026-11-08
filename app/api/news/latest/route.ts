import { NextResponse } from 'next/server';
import { getCachedLiveNewsFeed } from '@/lib/news-engine';

export const dynamic = 'force-dynamic';

/**
 * Headline feed for the ticker. The desk sync itself is cached for five
 * minutes, and this response is cached at the CDN for the same window, so a
 * burst of page views does not re-run the news engine.
 */
export async function GET() {
  try {
    const stories = await getCachedLiveNewsFeed();
    return NextResponse.json(
      {
        ok: true,
        refreshedAt: new Date().toISOString(),
        refreshIntervalSeconds: 300,
        count: stories.length,
        stories: stories.map((s) => ({
          id: s.id,
          title: s.title,
          category: s.category,
          sourceName: s.sourceName,
          sourceUrl: s.sourceUrl,
          publishedAt: s.publishedAt,
          image: s.image,
          summary: s.summary,
        })),
      },
      {
        headers: {
          'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=3600',
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: String(error) },
      {
        status: 500,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }
}
