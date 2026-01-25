/**
 * Domains / Roles page - Premium Design
 */

import { getPageContent } from '@/lib/storage';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Domains',
  description: 'Five recurring lenses through which MH Forrest\'s body of work is expressed: Off-Grid Entrepreneurship, Mr AI, Intelligent Idealism, The Meaning of Life, and ITZA.',
  alternates: {
    canonical: '/domains',
  },
  openGraph: {
    title: 'Domains - MH Forrest',
    description: 'Five recurring lenses through which a single body of work is expressed.',
  },
};

const domains = [
  {
    name: 'Off-Grid Entrepreneur',
    icon: '◎',
    description: 'Building sustainable systems outside traditional structures',
    gradient: 'from-emerald-100 to-teal-100',
    hoverGradient: 'from-emerald-500 to-teal-500',
    textColor: 'text-emerald-600',
  },
  {
    name: 'Mr AI',
    icon: '◇',
    description: 'Applied AI development and intelligent system design',
    gradient: 'from-indigo-100 to-purple-100',
    hoverGradient: 'from-indigo-500 to-purple-500',
    textColor: 'text-indigo-600',
  },
  {
    name: 'Intelligent Idealism',
    icon: '✦',
    description: 'Pragmatic idealism with systematic implementation',
    gradient: 'from-purple-100 to-pink-100',
    hoverGradient: 'from-purple-500 to-pink-500',
    textColor: 'text-purple-600',
  },
  {
    name: 'The Meaning of Life',
    icon: '○',
    description: 'Philosophical inquiry meets practical execution',
    gradient: 'from-blue-100 to-cyan-100',
    hoverGradient: 'from-blue-500 to-cyan-500',
    textColor: 'text-blue-600',
  },
  {
    name: 'ITZA',
    icon: '◈',
    description: 'Infrastructure and tools for systematic work',
    gradient: 'from-orange-100 to-amber-100',
    hoverGradient: 'from-orange-500 to-amber-500',
    textColor: 'text-orange-600',
  },
];

export default async function DomainsPage() {
  const content = await getPageContent('domains');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 font-semibold text-sm border border-indigo-200">
              Five Lenses
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900">
              Domains
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed">
              Five recurring lenses through which a single body of work is expressed
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Introduction */}
          {content?.sections.main && (
            <div className="max-w-3xl mx-auto mb-16">
              <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
                <div className="prose prose-lg prose-neutral max-w-none
                               prose-headings:font-bold prose-headings:tracking-tight
                               prose-p:leading-relaxed prose-p:text-neutral-700
                               prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline">
                  <div dangerouslySetInnerHTML={{ __html: content.sections.main }} />
                </div>
              </div>
            </div>
          )}

          {/* Domains Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {domains.map((domain, index) => (
              <Link
                key={domain.name}
                href={`/thinking?lens=${encodeURIComponent(domain.name)}`}
                className="group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <article className="relative h-80 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${domain.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-300`} />

                  {/* Hover Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${domain.hoverGradient} opacity-0 group-hover:opacity-90 transition-all duration-500`} />

                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
                    {/* Icon */}
                    <div className={`text-7xl font-bold mb-6 ${domain.textColor} group-hover:text-white transition-colors duration-300 group-hover:scale-110 transition-transform`}>
                      {domain.icon}
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-2xl mb-3 text-neutral-900 group-hover:text-white transition-colors duration-300">
                      {domain.name}
                    </h3>

                    {/* Description */}
                    <p className="text-neutral-600 group-hover:text-neutral-100 transition-colors duration-300 leading-relaxed">
                      {domain.description}
                    </p>

                    {/* Arrow */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-y-0 translate-y-2">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-sm p-8 md:p-12 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Explore the Thinking Library
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                Browse all articles across domains or dive deep into a specific lens
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/thinking"
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 shadow-lg"
                >
                  View All Articles
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-4 bg-white border-2 border-[#222] text-neutral-900 font-semibold rounded-xl hover:bg-neutral-50 transition-all hover:scale-105"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
