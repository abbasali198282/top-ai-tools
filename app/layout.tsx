import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { getIndexedToolCount } from "@/lib/site-stats";
import ExitReviewGuard from "@/components/ExitReviewGuard";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const indexedCount = await getIndexedToolCount();
  const description = `Independent reviews of ${indexedCount} AI tools, with verified pricing, features, limitations and cited sources. Compare AI software for coding, writing, images, audio and research.`;

  return {
    metadataBase: new URL('https://www.topai-tools.org'),
    title: {
      default: "Top AI Tools 2026 | AI Tool Reviews, Pricing & Comparisons",
      template: "%s | Top AI Tools"
    },
    description,
    alternates: {
      canonical: './',
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Top AI Tools',
      title: 'Top AI Tools 2026 | AI Tool Reviews, Pricing & Comparisons',
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Top AI Tools 2026 | AI Tool Reviews, Pricing & Comparisons',
      description,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-R4MBWPH3C0"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-R4MBWPH3C0');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-[#07090e] text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://www.topai-tools.org/#organization',
                  name: 'Top AI Tools',
                  url: 'https://www.topai-tools.org',
                  description:
                    'Independent directory of AI tools, with recorded pricing, features and links to each vendor.',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.topai-tools.org/#website',
                  name: 'Top AI Tools',
                  url: 'https://www.topai-tools.org',
                  inLanguage: 'en',
                  publisher: { '@id': 'https://www.topai-tools.org/#organization' },
                },
              ],
            }),
          }}
        />
        <div className="flex-1 w-full">{children}</div>
        <ExitReviewGuard />

        <footer className="border-t border-slate-800 bg-[#05070a] text-slate-400 py-12 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
            <div className="space-y-1 text-center md:text-left">
              <Link href="/" className="font-bold text-white tracking-tight hover:text-cyan-400 transition">
                Top AI Tools
              </Link>
              <p className="text-xs text-slate-500">
                Independent AI tool directory: recorded pricing, features and vendor links.
              </p>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm">
              <Link href="/articles" className="hover:text-cyan-400 transition">
                Articles
              </Link>
              <Link href="/alternatives" className="hover:text-cyan-400 transition">
                Alternatives
              </Link>
              <Link href="/reviews" className="hover:text-cyan-400 transition">
                User Reviews
              </Link>
              <Link href="/about" className="hover:text-cyan-400 transition">
                About Us
              </Link>
              <Link href="/privacy-policy" className="hover:text-cyan-400 transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-cyan-400 transition">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-cyan-400 transition">
                Contact
              </Link>
            </nav>
          </div>

          <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-800/60 text-center text-xs text-slate-600">
            &copy; 2026 Top AI Tools. All rights reserved. Google AdSense and third-party advertising compliant.
          </div>
        </footer>
      </body>
    </html>
  );
}