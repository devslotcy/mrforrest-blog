/**
 * BLOCACOP Share API
 * Creates a controlled disclosure link for an asset.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { createShare, getAssetById, logAuditEvent } from '@/lib/blocacop-storage';

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { assetId, recipientEmail, recipientName, message, expiresInDays } = body;

    if (!assetId) return NextResponse.json({ error: 'assetId is required' }, { status: 400 });
    if (!recipientEmail) return NextResponse.json({ error: 'recipientEmail is required' }, { status: 400 });

    const asset = await getAssetById(assetId);
    if (!asset) return NextResponse.json({ error: 'Asset not found' }, { status: 404 });

    const expiresAt = expiresInDays
      ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
      : undefined;

    const share = await createShare({
      assetId,
      recipientEmail,
      recipientName: recipientName || undefined,
      message: message || undefined,
      expiresAt,
    });

    await logAuditEvent({
      assetId,
      shareId: share.id,
      eventType: 'share_created',
      actorEmail: session.user?.email || undefined,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined,
      metadata: {
        recipientEmail,
        recipientName,
        expiresAt: expiresAt?.toISOString(),
      },
    });

    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const shareUrl = `${baseUrl}/s/${share.token}`;

    return NextResponse.json({ share, shareUrl });
  } catch (error) {
    console.error('BLOCACOP share error:', error);
    return NextResponse.json({ error: 'Failed to create share link' }, { status: 500 });
  }
}
