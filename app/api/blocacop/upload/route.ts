/**
 * BLOCACOP Upload API
 * Accepts any file type, computes SHA-256 hash, timestamps, and seals the record.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createAsset, logAuditEvent } from '@/lib/blocacop-storage';
import type { AssetType } from '@/lib/types';

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

function sanitizeFilename(filename: string): string {
  return filename
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const title = formData.get('title') as string;
    const authorName = formData.get('authorName') as string;
    const assetType = formData.get('assetType') as AssetType;
    const description = formData.get('description') as string | null;
    const previousVersionId = formData.get('previousVersionId') as string | null;

    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    if (!title) return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    if (!authorName) return NextResponse.json({ error: 'Author name is required' }, { status: 400 });
    if (!assetType) return NextResponse.json({ error: 'Asset type is required' }, { status: 400 });

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File too large. Maximum size is 100MB.' }, { status: 400 });
    }

    // Read file bytes
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Compute SHA-256 hash
    const sha256Hash = crypto.createHash('sha256').update(buffer).digest('hex');

    // Build unique filename
    const timestamp = Date.now();
    const extension = path.extname(file.name);
    const baseName = path.basename(file.name, extension);
    const sanitized = sanitizeFilename(baseName);
    const filename = `${timestamp}-${sanitized}${extension}`;

    // Write to disk
    const uploadDir = path.join(process.cwd(), 'public', 'blocacop-assets');
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }
    const filePath = path.join(uploadDir, filename);
    await writeFile(filePath, buffer);

    const publicPath = `/blocacop-assets/${filename}`;

    // Create sealed asset record
    const asset = await createAsset({
      filename,
      originalName: file.name,
      mimeType: file.type || 'application/octet-stream',
      fileSize: file.size,
      filePath: publicPath,
      sha256Hash,
      assetType,
      title,
      description: description || undefined,
      authorName,
      previousVersionId: previousVersionId || undefined,
    });

    // Write audit event
    await logAuditEvent({
      assetId: asset.id,
      eventType: 'upload',
      actorEmail: session.user?.email || undefined,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined,
      userAgent: request.headers.get('user-agent') || undefined,
      metadata: {
        filename: file.name,
        sha256Hash,
        fileSize: file.size,
        assetType,
        sealedAt: asset.sealedAt,
      },
    });

    return NextResponse.json({ asset });
  } catch (error) {
    console.error('BLOCACOP upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
