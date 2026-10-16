import { createClient } from '@supabase/supabase-js';
import Parser from 'rss-parser';
import fs from 'fs';
import path from 'path';

// 1. Manually parse .env.local
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf-8');
  envConfig.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...values] = trimmed.split('=');
      const val = values.join('=').trim().replace(/^["']|["']$/g, '');
      if (key && !process.env[key.trim()]) {
        process.env[key.trim()] = val;
      }
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE credentials. Check that .env.local exists in your project root.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// 2. Add realistic browser headers so Cloudflare does not block with 429
const parser = new Parser({
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
    'Accept': 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
  },
  timeout: 10000,
});

// 3. Reliable AI news feeds with automatic fallback
const FEEDS = [
  { name: 'TechCrunch AI', url: 'https://techcrunch.com/category/artificial-intelligence/feed/' },
  { name: 'VentureBeat AI', url: 'https://venturebeat.com/category/ai/feed/' },
  { name: 'Ars Technica AI', url: 'https://feeds.arstechnica.com/arstechnica/technology-lab' }
];

async function syncLatestNews() {
  console.log('Fetching AI news feeds...');

  for (const feedConfig of FEEDS) {
    try {
      console.log(`Checking ${feedConfig.name}...`);
      const feed = await parser.parseURL(feedConfig.url);

      for (const item of feed.items.slice(0, 5)) {
        const title = item.title || 'Breaking AI Update';
        const slug = title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');

        if (!slug) continue;

        const { error } = await supabase.from('news_articles').upsert({
          title: title,
          slug: slug,
          summary: item.contentSnippet?.slice(0, 220) || title,
          body: item.content || item.contentSnippet || title,
          source_name: feedConfig.name,
          source_url: item.link || '',
          author: item.creator || 'Staff Reporter',
          published_at: new Date(item.pubDate || Date.now()).toISOString()
        }, { onConflict: 'slug' });

        if (error) {
          console.error(`Error adding "${title}":`, error.message);
        } else {
          console.log(`✓ Added: ${title}`);
        }
      }
    } catch (err) {
      console.warn(`Could not fetch ${feedConfig.name} (${err.message}). Trying next source...`);
    }
  }

  console.log('Sync process completed! Refresh your site to view the live ticker.');
}

syncLatestNews()