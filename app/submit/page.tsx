import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Submit an AI Tool or API for Empirical Benchmark Review",
  description: "Submit your artificial intelligence software, reasoning model, or API endpoint for empirical testing and indexing on Top AI Tools.",
  alternates: {
    canonical: '/submit',
  },
};

export default function SubmitPage() {
  return (
    <div className="max-w-2xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold text-white mb-4">Submit Your AI Tool</h1>
      <p className="text-gray-400 mb-8">
        Get your AI software or API benchmarked and listed in the Top AI Tools directory.
      </p>
      <div className="p-6 rounded-xl border border-white/10 bg-white/5">
        <p className="text-gray-300">
          Submissions are currently curated directly by our editorial desk. To submit a tool for review, please contact us at:
        </p>
        <a 
          href="mailto:editorial@topai-tools.org" 
          className="inline-block mt-4 text-emerald-400 hover:underline font-medium"
        >
          editorial@topai-tools.org
        </a>
      </div>
    </div>
  );
}