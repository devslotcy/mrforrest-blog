/**
 * API routes for managing static page content
 */

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { getPageContent, updatePageContent } from '@/lib/storage';
import { StaticPageContent } from '@/lib/types';

interface RouteContext {
  params: Promise<{ pageId: string }>;
}

const validPageIds: StaticPageContent['pageId'][] = ['home', 'about', 'domains', 'itza', 'contact'];

export async function GET(request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { pageId } = await context.params;

    if (!validPageIds.includes(pageId as StaticPageContent['pageId'])) {
      return NextResponse.json({ error: 'Invalid page ID' }, { status: 400 });
    }

    const content = await getPageContent(pageId as StaticPageContent['pageId']);

    return NextResponse.json(content || { pageId, sections: {}, updatedAt: new Date().toISOString() });
  } catch (error) {
    console.error('Error fetching page content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch page content' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { pageId } = await context.params;

    if (!validPageIds.includes(pageId as StaticPageContent['pageId'])) {
      return NextResponse.json({ error: 'Invalid page ID' }, { status: 400 });
    }

    const data = await request.json();
    const { sections } = data;

    if (!sections || typeof sections !== 'object') {
      return NextResponse.json({ error: 'Invalid sections data' }, { status: 400 });
    }

    const content = await updatePageContent(pageId as StaticPageContent['pageId'], sections);

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error updating page content:', error);
    return NextResponse.json(
      { error: 'Failed to update page content' },
      { status: 500 }
    );
  }
}
