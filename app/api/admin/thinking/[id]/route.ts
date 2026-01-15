/**
 * API routes for individual thinking text operations
 */

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { updateThinkingText, deleteThinkingText } from '@/lib/storage';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const data = await request.json();

    const text = await updateThinkingText(id, data);

    if (!text) {
      return NextResponse.json({ error: 'Text not found' }, { status: 404 });
    }

    return NextResponse.json(text);
  } catch (error) {
    console.error('Error updating text:', error);
    return NextResponse.json(
      { error: 'Failed to update text' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const success = await deleteThinkingText(id);

    if (!success) {
      return NextResponse.json({ error: 'Text not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting text:', error);
    return NextResponse.json(
      { error: 'Failed to delete text' },
      { status: 500 }
    );
  }
}
