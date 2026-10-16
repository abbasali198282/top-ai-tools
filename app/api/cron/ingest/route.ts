import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import Parser from 'rss-parser';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  // Optional: Check authorization header for Vercel Cron Secret
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const parser = new Parser({
    headers: { 'User-Agent': 'Mozilla/5.0 TopAITools/1.0' }
  });

  try {
    const feed = await parser.parseURL('https://techcrunch.com/category/artificial-intelligence/feed/');
    for (const item of feed.items.slice(0, 5)) {
      const slug = (item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await supabase.from('news_articles').upsert({
        title: item.title,
        slug,
        summary: item.contentSnippet?.slice(0, 220) || item.title,
        body: item.content || item.title,
        source_name: 'TechCrunch AI',
        source_url: item.link || '',
        published_at: new Date(item.pubDate || Date.now()).toISOString()
      }, { onConflict: 'slug' });
    }
    return NextResponse.json({ success: true, count: feed.items.length });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}