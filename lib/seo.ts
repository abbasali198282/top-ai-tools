import type { Metadata } from 'next';

const SITE_URL = 'https://www.topai-tools.org';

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
