/**
 * BLOCACOP Secure Access API
 * Logs access event and serves the file for a given share token.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getShareByToken, getAssetById, recordShareAccess, logAuditEvent } from '@/lib/blocacop-storage';
import { readFile } from 'fs/promises';
import path from 'path';

export async function HEAD(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  const { token } = params;
  const share = await getShareByToken(token);
  if (!share || !share.active) return new NextResponse(null, { status: 404 });

  const ipAddress =
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    undefined;
  const userAgent = request.headers.get('user-agent') || undefined;

  await recordShareAccess(token, ipAddress);
  await logAuditEvent({
    assetId: share.assetId,
    shareId: share.id,
    eventType: 'share_viewed',
    ipAddress,
    userAgent,
    metadata: { recipientEmail: share.recipientEmail },
  });

  return new NextResponse(null, { status: 200 });
}

export async function GET(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  const { token } = params;

  const share = await getShareByToken(token);

  if (!share) {
    return NextResponse.json({ error: 'Link not found' }, { status: 404 });
  }

  if (!share.active) {
    return NextResponse.json({ error: 'This link has been deactivated' }, { status: 403 });
  }

  if (share.expiresAt && new Date(share.expiresAt) < new Date()) {
    return NextResponse.json({ error: 'This link has expired' }, { status: 410 });
  }

  const asset = await getAssetById(share.assetId);
  if (!asset) {
    return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
  }

  const ipAddress =
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    undefined;
  const userAgent = request.headers.get('user-agent') || undefined;

  // Log the access event
  await recordShareAccess(token, ipAddress);
  await logAuditEvent({
    assetId: share.assetId,
    shareId: share.id,
    eventType: 'share_accessed',
    ipAddress,
    userAgent,
    metadata: {
      recipientEmail: share.recipientEmail,
      accessCount: share.accessCount + 1,
      filename: asset.originalName,
    },
  });

  // Serve the file
  try {
    const absolutePath = path.join(process.cwd(), 'public', asset.filePath);
    const fileBuffer = await readFile(absolutePath);

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': asset.mimeType,
        'Content-Disposition': `inline; filename="${asset.originalName}"`,
        'X-Asset-Hash': asset.sha256Hash,
        'X-Sealed-At': asset.sealedAt,
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'File could not be read' }, { status: 500 });
  }
}
