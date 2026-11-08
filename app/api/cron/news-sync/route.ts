import { NextResponse } from 'next/server';
import { getCachedLiveNewsFeed } from '@/lib/news-engine';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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
          'Cache-Control': 'no-store, max-age=0, must-revalidate',
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: String(error) },
      { status: 500 }
    );
  }
}