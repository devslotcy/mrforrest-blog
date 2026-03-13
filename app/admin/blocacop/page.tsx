/**
 * BLOCACOP Admin Dashboard
 * Overview of assets, shares, and NDAs.
 */

import { getAllAssets, getAllShares, getAllNdas } from '@/lib/blocacop-storage';
import Link from 'next/link';
import {
  DocumentIcon,
  ShareIcon,
  DocumentCheckIcon,
  ArrowUpTrayIcon,
} from '@heroicons/react/24/outline';

export const dynamic = 'force-dynamic';

export default async function BlocacopDashboard() {
  const [assets, shares, ndas] = await Promise.all([
    getAllAssets(),
    getAllShares(),
    getAllNdas(),
  ]);

  const signedNdas = ndas.filter(n => n.signedAt);
  const activeShares = shares.filter(s => s.active);

  const stats = [
    {
      name: 'Protected Assets',
      value: assets.length,
      icon: DocumentIcon,
      color: 'bg-neutral-900',
      href: '/admin/blocacop',
    },
    {
      name: 'Active Share Links',
      value: activeShares.length,
      icon: ShareIcon,
      color: 'bg-blue-600',
      href: '/admin/blocacop/shares',
    },
    {
      name: 'NDAs Sent',
      value: ndas.length,
      icon: DocumentCheckIcon,
      color: 'bg-amber-600',
      href: '/admin/blocacop/ndas',
    },
    {
      name: 'NDAs Signed',
      value: signedNdas.length,
      icon: DocumentCheckIcon,
      color: 'bg-green-600',
      href: '/admin/blocacop/ndas',
    },
  ];

  const recentAssets = assets.slice(0, 5);

  function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">BLOCACOP</h1>
          <p className="mt-2 text-neutral-600">IP protection and evidence vault</p>
        </div>
        <Link
          href="/admin/blocacop/upload"
          className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition"
        >
          <ArrowUpTrayIcon className="w-4 h-4" />
          Upload Asset
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.name}
              href={stat.href}
              className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-neutral-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} rounded-lg p-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Assets */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-900">Recent Assets</h2>
          <Link href="/admin/blocacop/upload" className="text-sm text-neutral-500 hover:text-neutral-900 transition">
            + Upload new
          </Link>
        </div>
        <div className="divide-y divide-neutral-200">
          {recentAssets.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <DocumentIcon className="mx-auto h-12 w-12 text-neutral-400" />
              <p className="mt-4 text-sm text-neutral-600">No assets uploaded yet</p>
              <Link
                href="/admin/blocacop/upload"
                className="mt-4 inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition"
              >
                Upload your first asset
              </Link>
            </div>
          ) : (
            recentAssets.map((asset) => (
              <div key={asset.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-neutral-900 truncate">{asset.title}</h3>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-neutral-100 text-neutral-700">
                        {asset.assetType.replace('_', ' ')}
                      </span>
                      {asset.sealed && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                          Sealed
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-neutral-500 font-mono truncate">
                      SHA-256: {asset.sha256Hash.substring(0, 32)}…
                    </p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500">
                      <span>{asset.authorName}</span>
                      <span>·</span>
                      <span>{formatBytes(asset.fileSize)}</span>
                      <span>·</span>
                      <span>Sealed {new Date(asset.sealedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Link
                    href={`/admin/blocacop/assets/${asset.id}`}
                    className="shrink-0 text-xs text-neutral-500 hover:text-neutral-900 transition"
                  >
                    View →
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/admin/blocacop/upload"
          className="bg-neutral-900 rounded-xl p-6 text-white hover:bg-neutral-800 transition"
        >
          <ArrowUpTrayIcon className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Upload &amp; Seal Asset</h3>
          <p className="mt-1 text-sm text-neutral-400">Hash, timestamp and lock any file</p>
        </Link>

        <Link
          href="/admin/blocacop/ndas"
          className="bg-amber-600 rounded-xl p-6 text-white hover:bg-amber-700 transition"
        >
          <DocumentCheckIcon className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Send NDA</h3>
          <p className="mt-1 text-sm text-amber-100">Generate and dispatch a tracked NDA</p>
        </Link>

        <Link
          href="/admin/blocacop/shares"
          className="bg-blue-600 rounded-xl p-6 text-white hover:bg-blue-700 transition"
        >
          <ShareIcon className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Share Tracking</h3>
          <p className="mt-1 text-sm text-blue-100">View who accessed your shared assets</p>
        </Link>
      </div>
    </div>
  );
}
