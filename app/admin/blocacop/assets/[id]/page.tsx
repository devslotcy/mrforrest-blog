/**
 * BLOCACOP Asset Detail Page
 * Shows hash, audit trail, and share/NDA controls.
 */

import { getAssetById, getAuditLogForAsset, getSharesByAsset } from '@/lib/blocacop-storage';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon, LockClosedIcon } from '@heroicons/react/24/outline';
import ShareAssetButton from './ShareAssetButton';
import SendNdaButton from './SendNdaButton';

export const dynamic = 'force-dynamic';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function AssetDetailPage({ params }: { params: { id: string } }) {
  const [asset, auditEvents, shares] = await Promise.all([
    getAssetById(params.id),
    getAuditLogForAsset(params.id),
    getSharesByAsset(params.id),
  ]);

  if (!asset) notFound();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/blocacop" className="p-2 rounded-lg hover:bg-neutral-100 transition">
          <ArrowLeftIcon className="w-5 h-5 text-neutral-600" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-neutral-900 truncate">{asset.title}</h1>
            {asset.sealed && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                <LockClosedIcon className="w-3 h-3" /> Sealed
              </span>
            )}
          </div>
          <p className="text-sm text-neutral-500 mt-1">{asset.assetType.replace('_', ' ')} · {asset.authorName}</p>
        </div>
      </div>

      {/* Certificate Block */}
      <div className="bg-neutral-900 text-white rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-neutral-400 uppercase tracking-wide">Proof of Creation</h2>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-neutral-500">SHA-256 Hash</p>
            <p className="font-mono text-sm break-all text-green-400">{asset.sha256Hash}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-neutral-500">Sealed At (UTC)</p>
              <p className="text-sm text-white">{new Date(asset.sealedAt).toUTCString()}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">File Size</p>
              <p className="text-sm text-white">{formatBytes(asset.fileSize)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Original Filename</p>
              <p className="text-sm text-white">{asset.originalName}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">MIME Type</p>
              <p className="text-sm text-white">{asset.mimeType}</p>
            </div>
          </div>
          {asset.previousVersionId && (
            <div>
              <p className="text-xs text-neutral-500">Previous Version</p>
              <Link href={`/admin/blocacop/assets/${asset.previousVersionId}`} className="text-sm text-blue-400 hover:underline">
                {asset.previousVersionId}
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ShareAssetButton assetId={asset.id} assetTitle={asset.title} />
        <SendNdaButton assetId={asset.id} assetTitle={asset.title} />
      </div>

      {/* Share History */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Share Links ({shares.length})</h2>
        </div>
        <div className="divide-y divide-neutral-200">
          {shares.length === 0 ? (
            <p className="px-6 py-8 text-sm text-neutral-500 text-center">No share links created yet.</p>
          ) : (
            shares.map(share => (
              <div key={share.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-neutral-900">{share.recipientEmail}</p>
                    {share.recipientName && (
                      <p className="text-xs text-neutral-500">{share.recipientName}</p>
                    )}
                    <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500">
                      <span>Accessed {share.accessCount}×</span>
                      {share.lastAccessedAt && <span>Last: {new Date(share.lastAccessedAt).toLocaleDateString()}</span>}
                      {share.expiresAt && <span>Expires: {new Date(share.expiresAt).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <span className={`shrink-0 px-2 py-1 rounded text-xs font-medium ${share.active ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-500'}`}>
                    {share.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Audit Trail */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Audit Trail</h2>
        </div>
        <div className="divide-y divide-neutral-200">
          {auditEvents.length === 0 ? (
            <p className="px-6 py-8 text-sm text-neutral-500 text-center">No events recorded.</p>
          ) : (
            auditEvents.map(event => (
              <div key={event.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-neutral-100 text-neutral-700">
                      {event.eventType}
                    </span>
                    <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500">
                      {event.actorEmail && <span>{event.actorEmail}</span>}
                      {event.ipAddress && <span>IP: {event.ipAddress}</span>}
                    </div>
                  </div>
                  <p className="shrink-0 text-xs text-neutral-400">
                    {new Date(event.createdAt).toUTCString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
