/**
 * Home page - Portal
 */

import Link from 'next/link';
import Image from 'next/image';
import { getPageContent, getFeaturedThinkingTexts } from '@/lib/storage';

export default async function HomePage() {
  const content = await getPageContent('home');
  const featuredTexts = await getFeaturedThinkingTexts();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="space-y-16">
        {/* Hero Section */}
        <div className="max-w-3xl">
          <div className="space-y-8">
            <h1 className="text-5xl font-medium tracking-tight">
              MH Forrest
            </h1>

            <div className="prose prose-neutral prose-lg max-w-none">
              {content?.sections.intro ? (
                <div dangerouslySetInnerHTML={{ __html: content.sections.intro }} />
              ) : (
                <div className="space-y-4 text-neutral-600 leading-relaxed">
                  <p>
                    This is a personal portal representing one mind operating across many execution layers.
                  </p>
                  <p>
                    A structured map of domains. A growing library of long-form thinking.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Orientation Anchor */}
        <div className="max-w-3xl">
          <Link
            href="/domains"
            className="block text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <h3 className="text-base font-normal leading-relaxed">
              Viewed through five lenses: Off-Grid Entrepreneurship • Mr AI • Intelligent Idealism • The Meaning of Life • ITZA
            </h3>
          </Link>
        </div>

        {/* Blocacop Notice */}
        <div className="max-w-3xl">
          <p className="text-sm text-neutral-600 leading-relaxed">
            <Link href="/itza#blocacop" className="hover:text-neutral-900 transition-colors">
              Blocacop — On-chain IP timestamping & proof-of-priority infrastructure — now live
            </Link>
          </p>
        </div>

        {/* Curated Featured Items */}
        {featuredTexts.length > 0 && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTexts.map((text) => (
                <Link
                  key={text.id}
                  href={`/thinking/${text.slug}`}
                  className="group block"
                >
                  <article className="h-full border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-400 hover:shadow-md transition-all duration-200">
                    {/* Image - only shown if exists */}
                    {text.image && (
                      <div className="relative w-full h-16 bg-neutral-100 overflow-hidden">
                        <Image
                          src={text.image}
                          alt=""
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded-full">
                          {text.lens}
                        </span>
                      </div>

                      <h3 className="font-medium text-lg leading-snug group-hover:text-neutral-600 transition-colors line-clamp-2">
                        {text.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed line-clamp-2">
                        {text.summary}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Featured Lenses */}
        <div className="space-y-8">
          <h2 className="text-2xl font-medium tracking-tight">Explore by Lens</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['Off-Grid Entrepreneur', 'Mr AI', 'Intelligent Idealism', 'The Meaning of Life', 'ITZA'].map((lens) => (
              <Link
                key={lens}
                href={`/thinking?lens=${encodeURIComponent(lens)}`}
                className="group p-4 border border-neutral-200 rounded-lg hover:border-neutral-400 hover:bg-neutral-50 transition-all text-center"
              >
                <div className="text-sm font-medium text-neutral-700 group-hover:text-neutral-900">
                  {lens}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
