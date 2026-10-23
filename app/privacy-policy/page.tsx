import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Privacy Policy | Top AI Tools Compliance & Data Standards",
  description: "Review our privacy practices, cookie handling, telemetry collection, and AdSense compliance standards at Top AI Tools.",
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: "Privacy Policy | Top AI Tools Compliance & Data Standards",
    description: "Review our privacy practices, cookie handling, telemetry collection, and AdSense compliance standards at Top AI Tools.",
    url: 'https://www.topai-tools.org/privacy-policy',
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-16 text-slate-300">
      <h1 className="text-3xl font-bold text-white mb-6">Privacy Policy</h1>
      <div className="space-y-4 text-sm leading-relaxed">
        <p className="text-slate-500 text-xs">Last updated: October 2026</p>
        <p>
          At Top AI Tools, we respect your personal privacy. This Privacy Policy details our data collection policies and practices across our directory and benchmark resources.
        </p>
        <h2 className="text-xl font-semibold text-white mt-6">Cookies and Web Beacons</h2>
        <p>
          We use cookies to store information about visitor preferences and record user-specific telemetry on which pages users access or visit to improve site performance and search responsiveness.
        </p>
        <h2 className="text-xl font-semibold text-white mt-6">Google DoubleClick DART Cookie</h2>
        <p>
          Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. Visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy.
        </p>
        <h2 className="text-xl font-semibold text-white mt-6">Editorial & Affiliate Disclosure</h2>
        <p>
          Some outbound links on this directory are referral or affiliate links. If you navigate through and purchase a subscription, we may receive a commission at no additional cost to you. All empirical benchmarks, latency tests, and editorial evaluations remain strictly objective and independent.
        </p>
      </div>
    </main>
  );
}