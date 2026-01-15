/**
 * Individual thinking text detail page
 * Clean reading experience
 */

import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getAllThinkingTexts, getThinkingTextBySlug } from '@/lib/storage';
import { marked } from 'marked';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const texts = await getAllThinkingTexts();
  return texts.map((text) => ({
    slug: text.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const text = await getThinkingTextBySlug(slug);

  if (!text) {
    return {
      title: 'Not Found',
    };
  }

  return {
    title: text.seoTitle || `${text.title} - MH Forrest`,
    description: text.seoDescription || text.summary,
  };
}

export default async function ThinkingTextPage({ params }: PageProps) {
  const { slug } = await params;
  const text = await getThinkingTextBySlug(slug);

  if (!text) {
    notFound();
  }

  const htmlContent = await marked(text.body);

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <Link
          href="/thinking"
          className="inline-flex items-center text-sm text-neutral-600 hover:text-neutral-900 transition-colors mb-8"
        >
          ← Back to Thinking
        </Link>

        <header className="space-y-4 border-b border-neutral-200 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full">
                {text.lens}
              </span>
              <span className="text-xs text-neutral-400">
                {new Date(text.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
            </div>

            <h1 className="text-4xl font-medium tracking-tight leading-tight">
              {text.title}
            </h1>

            {text.summary && (
              <p className="text-lg text-neutral-600 leading-relaxed">
                {text.summary}
              </p>
            )}
          </div>
        </header>

        {text.image && (
          <div className="relative w-full aspect-[2/1] overflow-hidden rounded-lg border border-neutral-200 shadow-sm">
            <Image
              src={text.image}
              alt={text.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div
          className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-a:text-neutral-900 prose-a:no-underline hover:prose-a:text-neutral-600 break-words"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>
    </article>
  );
}
