/**
 * BLOCACOP Storage Layer
 * All database operations for BLOCACOP Phase 1
 * Audit log is insert-only — never updated or deleted
 */

import { eq, desc } from 'drizzle-orm';
import { db } from './db/connection';
import {
  blacocapAssets,
  blocacopAuditLog,
  blocacopShares,
  blocacopNdas,
} from './db/schema';
import type {
  BlocacopAsset,
  BlocacopAuditEvent,
  BlocacopShare,
  BlocacopNda,
  AssetType,
  NdaType,
} from './types';

// ─── ASSETS ───────────────────────────────────────────────────

export async function createAsset(data: {
  filename: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  filePath: string;
  sha256Hash: string;
  assetType: AssetType;
  title: string;
  description?: string;
  authorName: string;
  previousVersionId?: string;
}): Promise<BlocacopAsset> {
  const id = crypto.randomUUID();
  const now = new Date();

  await db.insert(blacocapAssets).values({
    id,
    filename: data.filename,
    originalName: data.originalName,
    mimeType: data.mimeType,
    fileSize: data.fileSize,
    filePath: data.filePath,
    sha256Hash: data.sha256Hash,
    assetType: data.assetType,
    title: data.title,
    description: data.description || null,
    authorName: data.authorName,
    sealed: true,
    previousVersionId: data.previousVersionId || null,
    sealedAt: now,
  });

  const asset = await getAssetById(id);
  if (!asset) throw new Error('Failed to create asset');
  return asset;
}

export async function getAssetById(id: string): Promise<BlocacopAsset | null> {
  try {
    const rows = await db
      .select()
      .from(blacocapAssets)
      .where(eq(blacocapAssets.id, id))
      .limit(1);

    if (rows.length === 0) return null;
    return mapAsset(rows[0]);
  } catch (error) {
    console.error('Error fetching asset:', error);
    return null;
  }
}

export async function getAllAssets(): Promise<BlocacopAsset[]> {
  try {
    const rows = await db
      .select()
      .from(blacocapAssets)
      .orderBy(desc(blacocapAssets.createdAt));

    return rows.map(mapAsset);
  } catch (error) {
    console.error('Error fetching assets:', error);
    return [];
  }
}

function mapAsset(row: typeof blacocapAssets.$inferSelect): BlocacopAsset {
  return {
    id: row.id,
    filename: row.filename,
    originalName: row.originalName,
    mimeType: row.mimeType,
    fileSize: row.fileSize,
    filePath: row.filePath,
    sha256Hash: row.sha256Hash,
    assetType: row.assetType as AssetType,
    title: row.title,
    description: row.description || undefined,
    authorName: row.authorName,
    sealed: row.sealed,
    previousVersionId: row.previousVersionId || undefined,
    sealedAt: row.sealedAt.toISOString(),
    createdAt: row.createdAt.toISOString(),
  };
}

// ─── AUDIT LOG (insert only) ──────────────────────────────────

export async function logAuditEvent(data: {
  assetId?: string;
  shareId?: string;
  ndaId?: string;
  eventType: string;
  actorEmail?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  try {
    await db.insert(blocacopAuditLog).values({
      assetId: data.assetId || null,
      shareId: data.shareId || null,
      ndaId: data.ndaId || null,
      eventType: data.eventType,
      actorEmail: data.actorEmail || null,
      ipAddress: data.ipAddress || null,
      userAgent: data.userAgent || null,
      metadata: data.metadata ? JSON.stringify(data.metadata) : null,
    });
  } catch (error) {
    console.error('Error writing audit log:', error);
  }
}

export async function getAuditLogForAsset(assetId: string): Promise<BlocacopAuditEvent[]> {
  try {
    const rows = await db
      .select()
      .from(blocacopAuditLog)
      .where(eq(blocacopAuditLog.assetId, assetId))
      .orderBy(desc(blocacopAuditLog.createdAt));

    return rows.map(mapAuditEvent);
  } catch (error) {
    console.error('Error fetching audit log:', error);
    return [];
  }
}

export async function getAllAuditEvents(): Promise<BlocacopAuditEvent[]> {
  try {
    const rows = await db
      .select()
      .from(blocacopAuditLog)
      .orderBy(desc(blocacopAuditLog.createdAt));

    return rows.map(mapAuditEvent);
  } catch (error) {
    console.error('Error fetching audit events:', error);
    return [];
  }
}

function mapAuditEvent(row: typeof blocacopAuditLog.$inferSelect): BlocacopAuditEvent {
  return {
    id: row.id,
    assetId: row.assetId || undefined,
    shareId: row.shareId || undefined,
    ndaId: row.ndaId || undefined,
    eventType: row.eventType,
    actorEmail: row.actorEmail || undefined,
    ipAddress: row.ipAddress || undefined,
    userAgent: row.userAgent || undefined,
    metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
    createdAt: row.createdAt.toISOString(),
  };
}

// ─── SHARES ───────────────────────────────────────────────────

export async function createShare(data: {
  assetId: string;
  recipientEmail: string;
  recipientName?: string;
  message?: string;
  expiresAt?: Date;
}): Promise<BlocacopShare> {
  const id = crypto.randomUUID();
  const token = generateToken();

  await db.insert(blocacopShares).values({
    id,
    assetId: data.assetId,
    token,
    recipientEmail: data.recipientEmail,
    recipientName: data.recipientName || null,
    message: data.message || null,
    expiresAt: data.expiresAt || null,
    active: true,
    accessCount: 0,
  });

  const share = await getShareByToken(token);
  if (!share) throw new Error('Failed to create share');
  return share;
}

export async function getShareByToken(token: string): Promise<BlocacopShare | null> {
  try {
    const rows = await db
      .select()
      .from(blocacopShares)
      .where(eq(blocacopShares.token, token))
      .limit(1);

    if (rows.length === 0) return null;
    return mapShare(rows[0]);
  } catch (error) {
    console.error('Error fetching share:', error);
    return null;
  }
}

export async function getSharesByAsset(assetId: string): Promise<BlocacopShare[]> {
  try {
    const rows = await db
      .select()
      .from(blocacopShares)
      .where(eq(blocacopShares.assetId, assetId))
      .orderBy(desc(blocacopShares.createdAt));

    return rows.map(mapShare);
  } catch (error) {
    console.error('Error fetching shares:', error);
    return [];
  }
}

export async function getAllShares(): Promise<BlocacopShare[]> {
  try {
    const rows = await db
      .select()
      .from(blocacopShares)
      .orderBy(desc(blocacopShares.createdAt));

    return rows.map(mapShare);
  } catch (error) {
    console.error('Error fetching all shares:', error);
    return [];
  }
}

export async function recordShareAccess(token: string, ipAddress?: string): Promise<void> {
  try {
    const rows = await db
      .select()
      .from(blocacopShares)
      .where(eq(blocacopShares.token, token))
      .limit(1);

    if (rows.length === 0) return;

    await db
      .update(blocacopShares)
      .set({
        accessCount: rows[0].accessCount + 1,
        lastAccessedAt: new Date(),
      })
      .where(eq(blocacopShares.token, token));
  } catch (error) {
    console.error('Error recording share access:', error);
  }
}

function mapShare(row: typeof blocacopShares.$inferSelect): BlocacopShare {
  return {
    id: row.id,
    assetId: row.assetId,
    token: row.token,
    recipientEmail: row.recipientEmail,
    recipientName: row.recipientName || undefined,
    message: row.message || undefined,
    expiresAt: row.expiresAt?.toISOString(),
    active: row.active,
    accessCount: row.accessCount,
    lastAccessedAt: row.lastAccessedAt?.toISOString(),
    createdAt: row.createdAt.toISOString(),
  };
}

// ─── NDAS ─────────────────────────────────────────────────────

export async function createNda(data: {
  assetId?: string;
  ndaType: NdaType;
  jurisdiction: string;
  disclosingParty: string;
  receivingParty: string;
  receivingEmail: string;
  purpose: string;
  ndaContent: string;
}): Promise<BlocacopNda> {
  const id = crypto.randomUUID();
  const token = generateToken();

  await db.insert(blocacopNdas).values({
    id,
    assetId: data.assetId || null,
    token,
    ndaType: data.ndaType,
    jurisdiction: data.jurisdiction,
    disclosingParty: data.disclosingParty,
    receivingParty: data.receivingParty,
    receivingEmail: data.receivingEmail,
    purpose: data.purpose,
    ndaContent: data.ndaContent,
  });

  const nda = await getNdaByToken(token);
  if (!nda) throw new Error('Failed to create NDA');
  return nda;
}

export async function getNdaByToken(token: string): Promise<BlocacopNda | null> {
  try {
    const rows = await db
      .select()
      .from(blocacopNdas)
      .where(eq(blocacopNdas.token, token))
      .limit(1);

    if (rows.length === 0) return null;
    return mapNda(rows[0]);
  } catch (error) {
    console.error('Error fetching NDA:', error);
    return null;
  }
}

export async function getAllNdas(): Promise<BlocacopNda[]> {
  try {
    const rows = await db
      .select()
      .from(blocacopNdas)
      .orderBy(desc(blocacopNdas.createdAt));

    return rows.map(mapNda);
  } catch (error) {
    console.error('Error fetching NDAs:', error);
    return [];
  }
}

export async function markNdaSent(token: string): Promise<void> {
  await db
    .update(blocacopNdas)
    .set({ sentAt: new Date() })
    .where(eq(blocacopNdas.token, token));
}

export async function markNdaOpened(token: string, ipAddress?: string): Promise<void> {
  const rows = await db
    .select()
    .from(blocacopNdas)
    .where(eq(blocacopNdas.token, token))
    .limit(1);

  if (rows.length === 0) return;
  if (rows[0].openedAt) return; // only record first open

  await db
    .update(blocacopNdas)
    .set({
      openedAt: new Date(),
      ipAtOpen: ipAddress || null,
    })
    .where(eq(blocacopNdas.token, token));
}

export async function markNdaSigned(token: string, signatureData: string, ipAddress?: string): Promise<void> {
  await db
    .update(blocacopNdas)
    .set({
      signedAt: new Date(),
      signatureData,
      ipAtSign: ipAddress || null,
    })
    .where(eq(blocacopNdas.token, token));
}

export async function markNdaDownloaded(token: string): Promise<void> {
  const rows = await db
    .select()
    .from(blocacopNdas)
    .where(eq(blocacopNdas.token, token))
    .limit(1);

  if (rows.length === 0) return;
  if (rows[0].downloadedAt) return; // only record first download

  await db
    .update(blocacopNdas)
    .set({ downloadedAt: new Date() })
    .where(eq(blocacopNdas.token, token));
}

function mapNda(row: typeof blocacopNdas.$inferSelect): BlocacopNda {
  return {
    id: row.id,
    assetId: row.assetId || undefined,
    token: row.token,
    ndaType: row.ndaType as NdaType,
    jurisdiction: row.jurisdiction,
    disclosingParty: row.disclosingParty,
    receivingParty: row.receivingParty,
    receivingEmail: row.receivingEmail,
    purpose: row.purpose,
    ndaContent: row.ndaContent,
    sentAt: row.sentAt?.toISOString(),
    openedAt: row.openedAt?.toISOString(),
    signedAt: row.signedAt?.toISOString(),
    downloadedAt: row.downloadedAt?.toISOString(),
    signatureData: row.signatureData || undefined,
    ipAtOpen: row.ipAtOpen || undefined,
    ipAtSign: row.ipAtSign || undefined,
    createdAt: row.createdAt.toISOString(),
  };
}

// ─── UTILS ────────────────────────────────────────────────────

function generateToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}
