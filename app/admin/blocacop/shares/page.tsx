/**
 * BLOCACOP Shares Admin Page
 * Lists all share links with access tracking.
 */

import { getAllShares, getAllAssets } from '@/lib/blocacop-storage';
import Link from 'next/link';
import { ArrowLeftIcon, ShareIcon } from '@heroicons/react/24/outline';

export const dynamic = 'force-dynamic';

export default async function SharesPage() {
  const [shares, assets] = await Promise.all([getAllShares(), getAllAssets()]);
  const assetMap = Object.fromEntries(assets.map(a => [a.id, a]));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/blocacop" className="p-2 rounded-lg hover:bg-neutral-100 transition">
          <ArrowLeftIcon className="w-5 h-5 text-neutral-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Share Tracking</h1>
          <p className="mt-1 text-neutral-600">{shares.length} share link{shares.length !== 1 ? 's' : ''} total</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="divide-y divide-neutral-200">
          {shares.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <ShareIcon className="mx-auto h-12 w-12 text-neutral-400" />
              <p className="mt-4 text-sm text-neutral-600">No share links created yet.</p>
              <p className="mt-1 text-sm text-neutral-500">Go to an asset to create a share link.</p>
            </div>
          ) : (
            shares.map(share => {
              const asset = assetMap[share.assetId];
              return (
                <div key={share.id} className="px-6 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-neutral-900">{share.recipientEmail}</p>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${share.active ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-500'}`}>
                          {share.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      {share.recipientName && (
                        <p className="text-xs text-neutral-500">{share.recipientName}</p>
                      )}
                      {asset && (
                        <p className="mt-1 text-xs text-neutral-500">
                          Asset: <Link href={`/admin/blocacop/assets/${asset.id}`} className="text-blue-600 hover:underline">{asset.title}</Link>
                        </p>
                      )}
                      <div className="mt-1 flex items-center gap-3 text-xs text-neutral-400">
                        <span>Accessed <strong className="text-neutral-700">{share.accessCount}×</strong></span>
                        {share.lastAccessedAt && <span>Last: {new Date(share.lastAccessedAt).toLocaleString()}</span>}
                        {share.expiresAt && <span>Expires: {new Date(share.expiresAt).toLocaleDateString()}</span>}
                        <span>Created: {new Date(share.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
