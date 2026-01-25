/**
 * Contact page - Premium Design
 */

import { getPageContent } from '@/lib/storage';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with MH Forrest for inquiries about strategic consulting, AI development, and collaboration opportunities.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact - MH Forrest',
    description: 'Get in touch with MH Forrest.',
  },
};

export default async function ContactPage() {
  const content = await getPageContent('contact');
  const email = content?.sections.email || 'contact@mhforrest.com';

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <div className="space-y-6">
            <div className="inline-flex px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 font-semibold text-sm border border-indigo-200">
              Let's Connect
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900">
              Get in Touch
            </h1>
            {content?.sections.intro ? (
              <div className="prose prose-lg prose-neutral max-w-none prose-p:text-xl prose-p:md:text-2xl prose-p:text-neutral-600 prose-p:leading-relaxed">
                <div dangerouslySetInnerHTML={{ __html: content.sections.intro }} />
              </div>
            ) : (
              <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed max-w-3xl">
                Interested in collaboration, consulting, or just want to say hello?
                Drop me a line.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Contact Card */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-sm p-8 md:p-12 text-center space-y-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-neutral-900">Email</h2>
            <a
              href={`mailto:${email}`}
              className="inline-block text-2xl font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              {email}
            </a>
            <p className="text-neutral-600 text-lg">
              I typically respond within 24-48 hours
            </p>
          </div>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Message
          </a>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Link
            href="/thinking"
            className="group relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-3xl mb-3 text-indigo-600 group-hover:scale-110 transition-transform">✦</div>
            <h3 className="font-semibold text-lg text-neutral-900 mb-2 group-hover:text-indigo-600 transition-colors">
              Read My Thinking
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Long-form insights on systems and strategy
            </p>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            href="/domains"
            className="group relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-3xl mb-3 text-purple-600 group-hover:scale-110 transition-transform">◇</div>
            <h3 className="font-semibold text-lg text-neutral-900 mb-2 group-hover:text-purple-600 transition-colors">
              Explore Domains
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Five lenses through which I operate
            </p>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link
            href="/about"
            className="group relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-3xl mb-3 text-indigo-600 group-hover:scale-110 transition-transform">○</div>
            <h3 className="font-semibold text-lg text-neutral-900 mb-2 group-hover:text-indigo-600 transition-colors">
              About Me
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Background and approach
            </p>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>
        </div>
      </div>
    </div>
  );
}
