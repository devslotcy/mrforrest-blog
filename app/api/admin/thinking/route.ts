/**
 * API routes for managing thinking texts
 */

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { createThinkingText } from '@/lib/storage';
import { slugify } from '@/lib/utils';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    const { title, lens, summary, body, slug, image, published, seoTitle, seoDescription, order } = data;

    if (!title || !lens || !summary || !body) {
      return NextResponse.json(
        { error: 'Missing required fields (title, lens, summary, body)' },
        { status: 400 }
      );
    }

    const finalSlug = slug || slugify(title);

    const text = await createThinkingText({
      title,
      lens,
      summary,
      body,
      slug: finalSlug,
      image: image || undefined,
      published: published !== undefined ? published : false,
      seoTitle: seoTitle || undefined,
      seoDescription: seoDescription || undefined,
      order: order || 0,
    });

    return NextResponse.json(text);
  } catch (error) {
    console.error('Error creating text:', error);
    return NextResponse.json(
      { error: 'Failed to create text' },
      { status: 500 }
    );
  }
}
