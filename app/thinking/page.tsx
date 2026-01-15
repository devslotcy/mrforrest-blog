/**
 * Thinking / Writing index page
 * Library view - NOT a blog
 */

import Link from 'next/link';
import Image from 'next/image';
import { getPublishedThinkingTexts } from '@/lib/storage';
import type { Lens } from '@/lib/types';

interface SearchParams {
  lens?: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

const LENSES: Lens[] = [
  'Off-Grid Entrepreneur',
  'Mr AI',
  'Intelligent Idealism',
  'The Meaning of Life',
  'ITZA',
];

export default async function ThinkingPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const selectedLens = params.lens as Lens | undefined;

  const allTexts = await getPublishedThinkingTexts();
  const texts = selectedLens
    ? allTexts.filter((text) => text.lens === selectedLens)
    : allTexts;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="space-y-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-medium tracking-tight">
            Thinking
          </h1>
          <p className="text-neutral-600 leading-relaxed">
            A growing library of long-form thinking on systems, strategy, and execution.
          </p>
        </div>

        {/* Lens Filter */}
        <div className="flex flex-wrap gap-2">
          <Link
            href="/thinking"
            className={`px-4 py-2 text-sm rounded-full border transition-all ${
              !selectedLens
                ? 'bg-neutral-900 text-white border-neutral-900'
                : 'border-neutral-200 hover:border-neutral-400'
            }`}
          >
            All
          </Link>
          {LENSES.map((lens) => (
            <Link
              key={lens}
              href={`/thinking?lens=${encodeURIComponent(lens)}`}
              className={`px-4 py-2 text-sm rounded-full border transition-all ${
                selectedLens === lens
                  ? 'bg-neutral-900 text-white border-neutral-900'
                  : 'border-neutral-200 hover:border-neutral-400'
              }`}
            >
              {lens}
            </Link>
          ))}
        </div>

        {texts.length === 0 ? (
          <p className="text-neutral-500 italic">
            {selectedLens ? `No texts in "${selectedLens}" yet.` : 'No texts yet.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {texts.map((text) => (
              <Link
                key={text.id}
                href={`/thinking/${text.slug}`}
                className="group block"
              >
                <article className="h-full border border-neutral-200 rounded-lg overflow-hidden hover:border-neutral-400 hover:shadow-md transition-all duration-200">
                  {/* Image */}
                  {text.image ? (
                    <div className="relative w-full aspect-[16/9] bg-neutral-100 overflow-hidden">
                      <Image
                        src={text.image}
                        alt={text.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-neutral-50 to-neutral-100 flex items-center justify-center">
                      <span className="text-4xl text-neutral-300">✦</span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded-full">
                        {text.lens}
                      </span>
                    </div>

                    <h2 className="font-medium text-lg leading-snug group-hover:text-neutral-600 transition-colors line-clamp-2">
                      {text.title}
                    </h2>

                    <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
                      {text.summary}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
