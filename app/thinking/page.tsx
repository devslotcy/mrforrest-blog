/**
 * Server Component Wrapper for Thinking Page
 */

import { getPublishedThinkingTexts } from '@/lib/storage';
import ThinkingPageClient from './ThinkingClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thinking Library',
  description: 'Long-form insights on systems, strategy, AI, entrepreneurship, and execution',
  alternates: {
    canonical: '/thinking',
  },
};

interface PageProps {
  searchParams: Promise<{ lens?: string }>;
}

export default async function ThinkingPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const texts = await getPublishedThinkingTexts();

  return <ThinkingPageClient texts={texts} initialLens={params.lens} />;
}
