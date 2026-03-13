/**
 * Individual thinking text detail page
 * Premium reading experience with modern design
 */

import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getAllThinkingTexts, getThinkingTextBySlug } from '@/lib/storage';
import { marked } from 'marked';
import type { Metadata } from 'next';
import ReadingProgress from '@/components/ReadingProgress';
import ShareButton from "@/components/ShareButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mhforrest.com';

export async function generateStaticParams() {
  const texts = await getAllThinkingTexts();
  return texts.map((text) => ({
    slug: text.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const text = await getThinkingTextBySlug(slug);

  if (!text) {
    return {
      title: 'Not Found',
    };
  }

  const title = text.seoTitle || text.title;
  const description = text.seoDescription || text.summary;
  const url = `${siteUrl}/thinking/${text.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/thinking/${text.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      publishedTime: text.createdAt,
      modifiedTime: text.updatedAt || text.createdAt,
      authors: ['MH Forrest'],
      tags: [text.lens],
      images: text.image
        ? [
            {
              url: text.image.startsWith('http') ? text.image : `${siteUrl}${text.image}`,
              width: 1200,
              height: 630,
              alt: text.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: text.image
        ? [text.image.startsWith('http') ? text.image : `${siteUrl}${text.image}`]
        : undefined,
    },
  };
}

export default async function ThinkingTextPage({ params }: PageProps) {
  const { slug } = await params;
  const text = await getThinkingTextBySlug(slug);

  if (!text) {
    notFound();
  }

  const htmlContent = await marked(text.body);

  // Calculate reading time
  const words = text.body.split(/\s+/).length;
  const readingTime = Math.ceil(words / 200);

  // Format date
  const publishDate = new Date(text.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: text.title,
    description: text.summary,
    image: text.image ? (text.image.startsWith('http') ? text.image : `${siteUrl}${text.image}`) : undefined,
    datePublished: text.createdAt,
    dateModified: text.updatedAt || text.createdAt,
    author: {
      '@type': 'Person',
      name: 'MH Forrest',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Person',
      name: 'MH Forrest',
      url: siteUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/thinking/${text.slug}`,
    },
    keywords: text.lens,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ReadingProgress />

      {/* Hero Image Section */}
      {text.image && (
        <div className="relative w-full h-[60vh] bg-gradient-to-br from-indigo-100 to-purple-100">
          <Image
            src={text.image}
            alt={text.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Floating Back Button */}
          <Link
            href="/thinking"
            className="absolute top-8 left-8 inline-flex items-center gap-2 px-6 py-3 bg-white/90 backdrop-blur-sm text-neutral-900 rounded-full font-medium shadow-lg hover:bg-white transition-all hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Library
          </Link>
        </div>
      )}

      <article className="relative">
        {/* Article Header */}
        <div className="relative bg-white">
          <div className="max-w-4xl mx-auto px-6 py-16">
            {/* Back button if no image */}
            {!text.image && (
              <Link
                href="/thinking"
                className="inline-flex items-center gap-2 text-neutral-600 hover:text-neutral-900 font-medium mb-8 group"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Library
              </Link>
            )}

            <header className="space-y-6">
              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="inline-flex px-4 py-2 rounded-full font-semibold bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-200">
                  {text.lens}
                </span>
                <div className="flex items-center gap-2 text-neutral-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <time dateTime={text.createdAt}>{publishDate}</time>
                </div>
                <div className="flex items-center gap-2 text-neutral-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{readingTime} min read</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-tight">
                {text.title}
              </h1>

              {/* Summary */}
              {text.summary && (
                <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed">
                  {text.summary}
                </p>
              )}

              {/* Divider */}
              <div className="pt-8 border-t border-neutral-200" />
            </header>
          </div>
        </div>

        {/* Article Content */}
        <div className="bg-white">
          <div className="max-w-4xl mx-auto px-6 pb-20">
            <div
              className="prose prose-lg prose-neutral max-w-none
                         prose-headings:font-bold prose-headings:tracking-tight
                         prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl
                         prose-p:leading-relaxed prose-p:text-neutral-700
                         prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
                         prose-strong:text-neutral-900 prose-strong:font-semibold
                         prose-code:text-indigo-600 prose-code:bg-indigo-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-sm
                         prose-pre:bg-neutral-900 prose-pre:text-neutral-100
                         prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-indigo-50 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg
                         prose-img:rounded-xl prose-img:shadow-lg
                         prose-hr:border-neutral-200"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>
        </div>

        {/* Share & Actions */}
        <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 border-t border-neutral-200">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div>
                <h3 className="font-bold text-xl text-neutral-900 mb-2">Share this article</h3>
                <p className="text-neutral-600">Help others discover this thinking</p>
              </div>
              <div className="flex gap-3">
                              <ShareButton title={text.title} summary={text.summary} />
                
                <Link
                  href="/thinking"
                  className="px-6 py-3 bg-white border-2 border-neutral-300 text-neutral-900 rounded-xl font-semibold hover:border-neutral-400 hover:scale-105 transition-all"
                >
                  More Articles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
