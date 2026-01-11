import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="max-w-2xl mx-auto px-6 py-12 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          You spoke, it's built.
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          AI-powered landing pages that optimize themselves while you sleep.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/preview"
            className="px-6 py-3 bg-gray-200 text-gray-900 rounded-lg font-medium hover:bg-gray-300 transition"
          >
            See Example
          </Link>
          <Link
            href="/demo"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Try Editor Demo
          </Link>
        </div>
        <p className="text-sm text-gray-500 mt-6">
          Note: Full AI chat interface coming next
        </p>
      </div>
    </div>
  );
}
