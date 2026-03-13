/**
 * Home page - Modern Black & White Design
 */

import Link from 'next/link';
import Image from 'next/image';
import { getPageContent, getFeaturedThinkingTexts, getPublishedThinkingTexts } from '@/lib/storage';
import { WebsiteJsonLd, PersonJsonLd } from '@/components/JsonLd';
import WorldSelector from '@/components/WorldSelector';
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

            <WorldSelector />
          </div>
        </div>
      </div>

      {/* Latest Blog + Sidebar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-12">

            {/* Left: Article List */}
            <div className="flex-1 min-w-0">
              {/* Section heading */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-7 bg-black rounded-full" />
                <h2 className="text-2xl font-bold text-black">Latest Blog</h2>
              </div>

              <div className="space-y-0">
                {articlesToShow.slice(0, 5).map((text, index) => (
                  <Link
                    key={text.id}
                    href={`/thinking/${text.slug}`}
                    className="group block"
                  >
                    <article className={`flex gap-5 py-6 ${index < articlesToShow.slice(0, 5).length - 1 ? 'border-b border-neutral-200' : ''}`}>
                      {/* Thumbnail */}
                      <div className="flex-shrink-0 w-36 h-24 rounded-lg overflow-hidden bg-neutral-100 relative">
                        {text.image ? (
                          <Image
                            src={text.image}
                            alt={text.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
                            <span className="text-3xl text-white opacity-20 font-bold">◇</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <span className="inline-block text-xs font-semibold px-2.5 py-0.5 border border-neutral-300 rounded text-neutral-600">
                          {text.lens}
                        </span>
                        <h3 className="font-bold text-base leading-snug text-black line-clamp-2 group-hover:underline">
                          {text.title}
                        </h3>
                        <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2">
                          {text.summary}
                        </p>
                        <p className="text-xs text-neutral-400">
                          {new Date(text.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>

              {articlesToShow.length === 0 && (
                <p className="text-neutral-500 py-12 text-center">No articles published yet.</p>
              )}

              <div className="mt-8">
                <Link
                  href="/thinking"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-all rounded-lg text-sm"
                >
                  Load more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right: Sidebar */}
            <aside className="hidden lg:flex flex-col gap-8 w-72 flex-shrink-0">

              {/* Topics */}
              <div>
                <h3 className="text-lg font-bold text-black mb-4">Topics</h3>
                <div className="space-y-1">
                  {[
                    { name: 'Off-Grid Entrepreneur', icon: '○' },
                    { name: 'Mr AI', icon: '◇' },
                    { name: 'Intelligent Idealism', icon: '△' },
                    { name: 'The Meaning of Life', icon: '□' },
                    { name: 'ITZA', icon: '◎' },
                  ].map((topic) => (
                    <Link
                      key={topic.name}
                      href={`/thinking?lens=${encodeURIComponent(topic.name)}`}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-50 transition-colors group"
                    >
                      <span className="text-lg text-neutral-400 group-hover:text-black transition-colors">{topic.icon}</span>
                      <span className="text-sm font-medium text-neutral-700 group-hover:text-black transition-colors">{topic.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-neutral-200" />

              {/* Tags */}
              <div>
                <h3 className="text-lg font-bold text-black mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {['Systems', 'Strategy', 'AI', 'Autonomy', 'Execution', 'Philosophy', 'Off-Grid', 'Music', 'Idealism'].map((tag) => (
                    <Link
                      key={tag}
                      href={`/thinking?q=${encodeURIComponent(tag)}`}
                      className="px-3 py-1.5 text-xs font-medium border border-neutral-300 rounded-full text-neutral-600 hover:bg-black hover:text-white hover:border-black transition-all"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-neutral-200" />

              {/* Newsletter */}
              <div>
                <h3 className="text-lg font-bold text-black mb-1">Newsletter</h3>
                <p className="text-sm text-neutral-500 mb-4 leading-relaxed">
                  Subscribe to be among the first to receive new insights and updates.
                </p>
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-black text-white text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors"
                >
                  Get in touch
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </Link>
              </div>

            </aside>
          </div>
        </div>
      </section>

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
