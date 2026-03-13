/**
 * BLOCACOP Secure Share Page
 * Logs access and shows asset info to the recipient.
 */

import { getShareByToken, getAssetById } from '@/lib/blocacop-storage';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import { LockClosedIcon, DocumentIcon } from '@heroicons/react/24/outline';
import ShareAccessLogger from './ShareAccessLogger';

export const dynamic = 'force-dynamic';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function SecureSharePage({ params }: { params: { token: string } }) {
  const share = await getShareByToken(params.token);

  if (!share) notFound();

  if (!share.active) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-8 max-w-md w-full text-center">
          <p className="text-lg font-semibold text-neutral-900">Link Deactivated</p>
          <p className="mt-2 text-sm text-neutral-500">This share link has been deactivated by the owner.</p>
        </div>
      </div>
    );
  }

  if (share.expiresAt && new Date(share.expiresAt) < new Date()) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-8 max-w-md w-full text-center">
          <p className="text-lg font-semibold text-neutral-900">Link Expired</p>
          <p className="mt-2 text-sm text-neutral-500">This share link expired on {new Date(share.expiresAt).toLocaleDateString()}.</p>
        </div>
      </div>
    );
  }

  const asset = await getAssetById(share.assetId);
  if (!asset) notFound();

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      {/* Client component logs access silently on mount */}
      <ShareAccessLogger token={params.token} />

      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm max-w-lg w-full">
        {/* Header */}
        <div className="px-8 py-6 border-b border-neutral-200">
          <div className="flex items-center gap-2 mb-1">
            <LockClosedIcon className="w-4 h-4 text-green-600" />
            <span className="text-xs font-medium text-green-600 uppercase tracking-wide">Secure Share</span>
          </div>
          <h1 className="text-xl font-bold text-neutral-900">{asset.title}</h1>
          {share.message && (
            <p className="mt-2 text-sm text-neutral-600 italic">&ldquo;{share.message}&rdquo;</p>
          )}
        </div>

        {/* Asset Info */}
        <div className="px-8 py-6 space-y-4">
          <div className="flex items-start gap-3">
            <DocumentIcon className="w-8 h-8 text-neutral-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-900">{asset.originalName}</p>
              <p className="text-xs text-neutral-500">{asset.assetType.replace('_', ' ')} · {formatBytes(asset.fileSize)}</p>
              <p className="text-xs text-neutral-500">By {asset.authorName}</p>
            </div>
          </div>

          {/* Proof block */}
          <div className="bg-neutral-50 rounded-lg border border-neutral-200 p-4 space-y-2">
            <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">Proof of Creation</p>
            <div>
              <p className="text-xs text-neutral-400">SHA-256</p>
              <p className="text-xs font-mono text-neutral-700 break-all">{asset.sha256Hash}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Sealed At</p>
              <p className="text-xs text-neutral-700">{new Date(asset.sealedAt).toUTCString()}</p>
            </div>
          </div>

          {/* Download button */}
          <a
            href={`/api/s/${params.token}`}
            download={asset.originalName}
            className="flex items-center justify-center gap-2 w-full py-3 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition"
          >
            Download File
          </a>

          <p className="text-xs text-neutral-400 text-center">
            Your access to this file is being logged including time and IP address.
          </p>

          {share.expiresAt && (
            <p className="text-xs text-neutral-400 text-center">
              This link expires on {new Date(share.expiresAt).toLocaleDateString()}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
