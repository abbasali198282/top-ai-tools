import type { Metadata } from 'next';

const SITE_URL = 'https://www.topai-tools.org';

/**
 * Google truncates titles near 60 characters. Article and news titles are
 * editorial, so the <title> is clamped here instead of rewriting the content:
 * drop a trailing brand suffix, prefer the clause before a colon, then cut on
 * a word boundary.
 */
export function stripTitleSuffix(title: string): string {
  return title.replace(/\s*\|\s*Top AI Tools\s*$/, '').trim();
}

export function clampSeoTitle(title: string, max = 60): string {
  const clean = stripTitleSuffix(title);
  if (clean.length <= max) return clean;

  for (const separator of [': ', ' — ', ' - ']) {
    const index = clean.indexOf(separator);
    if (index >= 20 && index <= max) return clean.slice(0, index).trim();
  }

  const cut = clean.slice(0, max - 1);
  const wordEnd = cut.lastIndexOf(' ');
  return `${(wordEnd > 20 ? cut.slice(0, wordEnd) : cut).trim()}…`;
}

/**
 * Per-route Open Graph and Twitter metadata.
 *
 * Next.js does not deep-merge `openGraph` / `twitter`: a route that defines
 * one replaces the layout's object, and a route that defines none inherits the
 * layout's. Routes therefore spread this helper so the URL, title and
 * description always describe the page being shared, not the homepage.
 */
export function socialMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  /** Path beginning with "/", or "" for the homepage. */
  path: string;
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Top AI Tools',
      url: `${SITE_URL}${path}`,
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
