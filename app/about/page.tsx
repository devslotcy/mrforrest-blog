/**
 * About page - Premium Design
 */

import { getPageContent } from '@/lib/storage';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about MH Forrest - operating across multiple domains, bringing structured thinking and systematic execution to complex problems.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About MH Forrest',
    description: 'Learn about MH Forrest - operating across multiple domains, bringing structured thinking and systematic execution to complex problems.',
  },
};

export default async function AboutPage() {
  const content = await getPageContent('about');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <div className="space-y-6">
            <div className="inline-flex px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 font-semibold text-sm border border-indigo-200">
              About
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900">
              MH Forrest
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed max-w-3xl">
              Operating across multiple domains, bringing structured thinking
              and systematic execution to complex problems
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <div className="prose prose-lg prose-neutral max-w-none
                         prose-headings:font-bold prose-headings:tracking-tight
                         prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl
                         prose-p:leading-relaxed prose-p:text-neutral-700
                         prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
                         prose-strong:text-neutral-900 prose-strong:font-semibold">
            {content?.sections.main ? (
              <div dangerouslySetInnerHTML={{ __html: content.sections.main }} />
            ) : (
              <div className="space-y-6 text-neutral-700 leading-relaxed">
                <p>
                  MH Forrest operates across multiple domains, bringing structured thinking
                  and systematic execution to complex problems.
                </p>
                <p>
                  This portal serves as a map of ongoing work and a library of developed ideas.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <Link
            href="/thinking"
            className="group relative overflow-hidden bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl text-indigo-600 group-hover:scale-110 transition-transform">✦</div>
              <div>
                <h3 className="font-bold text-xl text-neutral-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  Thinking Library
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  Explore long-form insights on systems, strategy, and execution
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            href="/domains"
            className="group relative overflow-hidden bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl text-purple-600 group-hover:scale-110 transition-transform">◇</div>
              <div>
                <h3 className="font-bold text-xl text-neutral-900 mb-2 group-hover:text-purple-600 transition-colors">
                  Domains
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  Five recurring lenses through which work is expressed
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            href="/itza"
            className="group relative overflow-hidden bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl text-indigo-600 group-hover:scale-110 transition-transform">◎</div>
              <div>
                <h3 className="font-bold text-xl text-neutral-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  ITZA
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  Execution layer with Blocacop infrastructure
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            href="/contact"
            className="group relative overflow-hidden bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl text-purple-600 group-hover:scale-110 transition-transform">✉</div>
              <div>
                <h3 className="font-bold text-xl text-neutral-900 mb-2 group-hover:text-purple-600 transition-colors">
                  Get in Touch
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  Connect for collaboration and consulting opportunities
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>
        </div>
      </div>
    </div>
  );
}
