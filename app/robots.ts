import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        // ?page= is the only query string worth crawling: it serves the
        // directory, free-tools and articles pagination. Every other
        // parameter (search queries, legacy filters) stays blocked.
        allow: ['/', '/*?page='],
        disallow: [
          '/api/',
          '/*?*',
        ],
      },
    ],
    sitemap: 'https://www.topai-tools.org/sitemap.xml',
  };
}