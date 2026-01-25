/**
 * ITZA page - Premium Design
 */

import { getPageContent } from '@/lib/storage';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ITZA',
  description: 'ITZA - A specific execution layer within the MH Forrest operational framework. Home of Blocacop: on-chain IP timestamping and proof-of-priority infrastructure.',
  alternates: {
    canonical: '/itza',
  },
  openGraph: {
    title: 'ITZA - MH Forrest',
    description: 'ITZA execution layer and Blocacop on-chain IP timestamping infrastructure.',
  },
};

export default async function ItzaPage() {
  const content = await getPageContent('itza');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold text-sm border border-orange-200">
              Execution Layer
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900">
              ITZA
            </h1>
            <div className="prose prose-lg prose-neutral max-w-none
                           prose-p:text-xl prose-p:md:text-2xl prose-p:text-neutral-600 prose-p:leading-relaxed">
              {content?.sections.main ? (
                <div dangerouslySetInnerHTML={{ __html: content.sections.main }} />
              ) : (
                <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed">
                  ITZA represents a specific execution layer within the broader
                  MH Forrest operational framework. Focused on systematic capability
                  development and strategic implementation.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Blocacop Section */}
      <div id="blocacop" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-sm p-8 md:p-12">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  Now Live
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
                  Blocacop
                </h2>
                <p className="text-xl text-neutral-600 leading-relaxed">
                  On-chain IP timestamping & proof-of-priority infrastructure
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 w-0 group-hover:w-full transition-all duration-300" />
                  <div className="text-3xl mb-3 text-indigo-600 group-hover:scale-110 transition-transform">◇</div>
                  <h3 className="font-semibold text-lg mb-2 text-neutral-900 group-hover:text-indigo-600 transition-colors">
                    Immutable Timestamps
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Cryptographically secure proof of creation time
                  </p>
                </div>

                <div className="relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 w-0 group-hover:w-full transition-all duration-300" />
                  <div className="text-3xl mb-3 text-purple-600 group-hover:scale-110 transition-transform">○</div>
                  <h3 className="font-semibold text-lg mb-2 text-neutral-900 group-hover:text-purple-600 transition-colors">
                    On-Chain Proof
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Verifiable priority claims on the blockchain
                  </p>
                </div>

                <div className="relative overflow-hidden bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 w-0 group-hover:w-full transition-all duration-300" />
                  <div className="text-3xl mb-3 text-indigo-600 group-hover:scale-110 transition-transform">✦</div>
                  <h3 className="font-semibold text-lg mb-2 text-neutral-900 group-hover:text-indigo-600 transition-colors">
                    IP Protection
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Establish priority for intellectual property
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center pt-8 space-y-6">
                <p className="text-neutral-600 text-lg">
                  Full documentation and access details coming soon
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 shadow-lg"
                >
                  Get Early Access
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Additional Info Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/thinking?lens=ITZA"
              className="group relative overflow-hidden bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl text-orange-600 group-hover:scale-110 transition-transform">◎</div>
                <div>
                  <h3 className="font-bold text-xl text-neutral-900 mb-2 group-hover:text-orange-600 transition-colors">
                    ITZA Thinking
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Read articles and insights about the ITZA framework
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 w-0 group-hover:w-full transition-all duration-300" />
            </Link>

            <Link
              href="/about"
              className="group relative overflow-hidden bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl text-indigo-600 group-hover:scale-110 transition-transform">✦</div>
                <div>
                  <h3 className="font-bold text-xl text-neutral-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    Learn More
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Discover how ITZA fits into the broader framework
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 w-0 group-hover:w-full transition-all duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
