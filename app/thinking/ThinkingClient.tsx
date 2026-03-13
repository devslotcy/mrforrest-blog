/**
 * Thinking Library - Advanced Search & Filter
 */

'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Lens, ThinkingText } from '@/lib/types';

const LENSES: Lens[] = [
  'Off-Grid Entrepreneur',
  'Mr AI',
  'Intelligent Idealism',
  'The Meaning of Life',
  'ITZA',
];

interface ThinkingPageClientProps {
  texts: ThinkingText[];
  initialLens?: string;
}

export default function ThinkingPageClient({ texts, initialLens }: ThinkingPageClientProps) {
  const [selectedLens, setSelectedLens] = useState<Lens | 'all'>(
    (initialLens as Lens) || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter and search logic
  const filteredTexts = useMemo(() => {
    let result = texts;

    // Filter by lens
    if (selectedLens !== 'all') {
      result = result.filter((text) => text.lens === selectedLens);
    }

    // Search in title and summary
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (text) =>
          text.title.toLowerCase().includes(query) ||
          text.summary.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'recent') {
      result = [...result].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return result;
  }, [texts, selectedLens, searchQuery, sortBy]);

  // Calculate reading time (rough estimate: 200 words per minute)
  const getReadingTime = (text: ThinkingText) => {
    const words = text.body.split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return minutes;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-black text-white border-b-2 border-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Thinking Library
            </h1>
            <p className="text-xl text-neutral-300">
              Long-form insights on systems, strategy, AI, and execution
            </p>
            <div className="mt-6 flex items-center gap-2 text-neutral-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>{texts.length} articles published</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Search & Filter Bar */}
        <div className="mb-12 space-y-6">
          {/* Search Input */}
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-[#222] focus:border-black focus:ring-4 focus:ring-neutral-200 transition-all outline-none text-lg"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Lens Filter Pills */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedLens('all')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                selectedLens === 'all'
                  ? 'bg-black text-white shadow-lg'
                  : 'bg-white text-neutral-700 hover:bg-neutral-50 border-2 border-neutral-200'
              }`}
            >
              All
            </button>
            {LENSES.map((lens) => (
              <button
                key={lens}
                onClick={() => setSelectedLens(lens)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  selectedLens === lens
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-white text-neutral-700 hover:bg-neutral-50 border-2 border-neutral-200'
                }`}
              >
                {lens}
              </button>
            ))}
          </div>

          {/* Controls Row */}
          <div className="flex flex-wrap gap-4 items-center justify-between bg-white p-4 rounded-xl border border-neutral-200">
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="font-medium">{filteredTexts.length} articles</span>
            </div>

            <div className="flex items-center gap-4">
              {/* Sort Toggle */}
              <div className="flex gap-2">
                <button
                  onClick={() => setSortBy('recent')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    sortBy === 'recent'
                      ? 'bg-black text-white'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  Recent
                </button>
                <button
                  onClick={() => setSortBy('popular')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    sortBy === 'popular'
                      ? 'bg-black text-white'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  Popular
                </button>
              </div>

              {/* View Mode Toggle */}
              <div className="flex gap-2 border-l border-neutral-200 pl-4">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-black text-white'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                  title="Grid view"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-black text-white'
                      : 'text-neutral-600 hover:bg-neutral-100'
                  }`}
                  title="List view"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredTexts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-2">No articles found</h3>
            <p className="text-neutral-600">
              {searchQuery
                ? `Try adjusting your search "${searchQuery}"`
                : selectedLens !== 'all'
                ? `No articles in "${selectedLens}" yet`
                : 'No articles available'}
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTexts.map((text, index) => (
              <Link
                key={text.id}
                href={`/thinking/${text.slug}`}
                className="group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <article className="h-full bg-white border-2 border-[#222] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {text.image ? (
                    <div className="relative w-full h-48 bg-gradient-to-br from-indigo-100 to-purple-100 overflow-hidden">
                      <Image
                        src={text.image}
                        alt={text.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-48 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex items-center justify-center">
                      <div className="text-5xl opacity-20">✦</div>
                    </div>
                  )}

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-xl bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-200">
                        {text.lens}
                      </span>
                      <span className="text-xs text-neutral-500 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {getReadingTime(text)} min read
                      </span>
                    </div>

                    <h3 className="font-bold text-xl leading-tight text-neutral-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {text.title}
                    </h3>

                    <p className="text-neutral-600 leading-relaxed line-clamp-3">
                      {text.summary}
                    </p>

                    <div className="pt-2 flex items-center text-indigo-600 font-medium text-sm">
                      Read article
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTexts.map((text, index) => (
              <Link
                key={text.id}
                href={`/thinking/${text.slug}`}
                className="group block"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <article className="bg-white border-2 border-[#222] rounded-xl p-6 hover:shadow-lg transition-all duration-200 hover:border-neutral-800">
                  <div className="flex gap-6">
                    {text.image && (
                      <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                        <Image
                          src={text.image}
                          alt={text.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-xl bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700">
                          {text.lens}
                        </span>
                        <span className="text-sm text-neutral-500">{getReadingTime(text)} min read</span>
                      </div>

                      <h3 className="font-bold text-2xl text-neutral-900 group-hover:text-indigo-600 transition-colors">
                        {text.title}
                      </h3>

                      <p className="text-neutral-600 leading-relaxed line-clamp-2">
                        {text.summary}
                      </p>
                    </div>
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
