/**
 * Home page - Modern Black & White Design
 */

import Link from 'next/link';
import Image from 'next/image';
import { getPageContent, getFeaturedThinkingTexts, getPublishedThinkingTexts } from '@/lib/storage';
import { WebsiteJsonLd, PersonJsonLd } from '@/components/JsonLd';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MH Forrest | Strategic Thinking & Systems Design',
  description: 'Personal portal of MH Forrest. A structured map of domains and a growing library of long-form thinking on systems, strategy, AI, and execution.',
  alternates: {
    canonical: '/',
  },
};

export default async function HomePage() {
  const content = await getPageContent('home');
  const featuredTexts = await getFeaturedThinkingTexts();
  const allTexts = await getPublishedThinkingTexts();

  // Get latest 6 articles if no featured
  const articlesToShow = featuredTexts.length > 0 ? featuredTexts : allTexts.slice(0, 6);

  return (
    <>
      <WebsiteJsonLd />
      <PersonJsonLd />

      {/* Hero Section - Clean & Professional */}
      <div className="relative overflow-hidden bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-black">
              MH Forrest
            </h1>

            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed">
              Strategic systems • Long-form insights • AI development
            </p>
          </div>
        </div>
      </div>

      {/* Latest Articles */}
      {articlesToShow.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-2">
                  Latest Thinking
                </h2>
                <p className="text-xl text-neutral-600">
                  Recent insights and analysis
                </p>
              </div>
              <Link
                href="/thinking"
                className="hidden md:inline-flex items-center gap-2 px-6 py-3 border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-all rounded-lg"
              >
                View All
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articlesToShow.slice(0, 6).map((text, index) => (
                <Link
                  key={text.id}
                  href={`/thinking/${text.slug}`}
                  className="group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <article className="h-full border-2 border-[#888] hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white rounded-lg">
                    {text.image ? (
                      <div className="relative w-full h-56 bg-neutral-100 overflow-hidden">
                        <Image
                          src={text.image}
                          alt={text.title}
                          fill
                          className="object-cover transition-all duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="relative w-full h-56 bg-black flex items-center justify-center">
                        <div className="text-8xl text-white font-bold opacity-20">◇</div>
                      </div>
                    )}

                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="px-3 py-1 bg-black text-white font-semibold rounded-lg">
                          {text.lens}
                        </span>
                        <span className="text-neutral-500">5 min read</span>
                      </div>

                      <h3 className="font-bold text-xl leading-tight text-black line-clamp-2 group-hover:underline">
                        {text.title}
                      </h3>

                      <p className="text-neutral-600 leading-relaxed line-clamp-3">
                        {text.summary}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            <div className="mt-12 text-center md:hidden">
              <Link
                href="/thinking"
                className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-semibold hover:bg-neutral-800 transition-all rounded-lg"
              >
                View All Articles
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Domain Cards - AI Quality Black & White */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Five Execution Layers
            </h2>
            <p className="text-xl text-neutral-600">
              Structured thinking across interconnected domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { name: 'Off-Grid Entrepreneur', icon: '○', glowColor: 'rgba(16, 185, 129, 0.075)', desc: 'Autonomous systems' },
              { name: 'Mr AI', icon: '◇', glowColor: 'rgba(59, 130, 246, 0.075)', desc: 'Intelligence design' },
              { name: 'Intelligent Idealism', icon: '△', glowColor: 'rgba(168, 85, 247, 0.075)', desc: 'Pragmatic vision' },
              { name: 'The Meaning of Life', icon: '□', glowColor: 'rgba(245, 158, 11, 0.075)', desc: 'Philosophical execution' },
              { name: 'ITZA', icon: '◎', glowColor: 'rgba(244, 63, 94, 0.075)', desc: 'Infrastructure layer' },
            ].map((domain, index) => (
              <Link
                key={domain.name}
                href={`/thinking?lens=${encodeURIComponent(domain.name)}`}
                className="group relative"
              >
                <div
                  className="h-40 bg-white overflow-hidden transition-all duration-300 hover:shadow-lg relative border border-neutral-300"
                  style={{
                    borderRadius: '12px',
                    boxShadow: `0 0 20px ${domain.glowColor}`,
                    animation: `glow-pulse-${index} 4s ease-in-out infinite`
                  }}
                >
                  <div className="relative h-full flex flex-col items-center justify-center p-4 text-center">
                    {/* Icon - Outline style without circle */}
                    <div className="mb-3 group-hover:scale-110 transition-transform duration-300">
                      <div className="text-5xl font-bold text-black" style={{ WebkitTextStroke: '1px black', color: 'transparent' } as React.CSSProperties}>
                        {domain.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-sm mb-1 text-black">
                      {domain.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-neutral-600">
                      {domain.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold">
            Stay Updated
          </h2>
          <p className="text-xl text-neutral-300">
            New insights on systems, strategy, and execution published regularly
          </p>
          <Link
            href="/thinking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold hover:bg-neutral-200 transition-all"
          >
            Browse All Articles
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
