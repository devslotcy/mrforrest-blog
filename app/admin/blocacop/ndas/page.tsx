/**
 * BLOCACOP NDAs Admin Page
 * Lists all NDAs with send/open/sign tracking.
 */

import { getAllNdas } from '@/lib/blocacop-storage';
import Link from 'next/link';
import { ArrowLeftIcon, DocumentCheckIcon } from '@heroicons/react/24/outline';

export const dynamic = 'force-dynamic';

function statusBadge(label: string, done: boolean) {
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${done ? 'bg-green-100 text-green-700' : 'bg-neutral-100 text-neutral-500'}`}>
      {label}
    </span>
  );
}

export default async function NdasPage() {
  const ndas = await getAllNdas();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/blocacop" className="p-2 rounded-lg hover:bg-neutral-100 transition">
          <ArrowLeftIcon className="w-5 h-5 text-neutral-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">NDAs</h1>
          <p className="mt-1 text-neutral-600">{ndas.length} NDA{ndas.length !== 1 ? 's' : ''} total</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="divide-y divide-neutral-200">
          {ndas.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <DocumentCheckIcon className="mx-auto h-12 w-12 text-neutral-400" />
              <p className="mt-4 text-sm text-neutral-600">No NDAs sent yet.</p>
              <p className="mt-1 text-sm text-neutral-500">Go to an asset to send an NDA.</p>
            </div>
          ) : (
            ndas.map(nda => (
              <div key={nda.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium text-neutral-900">{nda.receivingParty}</p>
                      <span className="text-xs text-neutral-500">{nda.receivingEmail}</span>
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-neutral-100 text-neutral-600">
                        {nda.ndaType}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-500 line-clamp-1">Purpose: {nda.purpose}</p>
                    <p className="text-xs text-neutral-400">Jurisdiction: {nda.jurisdiction}</p>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      {statusBadge('Sent', !!nda.sentAt)}
                      {statusBadge('Opened', !!nda.openedAt)}
                      {statusBadge('Signed', !!nda.signedAt)}
                      {statusBadge('Downloaded', !!nda.downloadedAt)}
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-neutral-400">
                      {nda.sentAt && <span>Sent: {new Date(nda.sentAt).toLocaleString()}</span>}
                      {nda.openedAt && <span>Opened: {new Date(nda.openedAt).toLocaleString()}</span>}
                      {nda.signedAt && <span>Signed: {new Date(nda.signedAt).toLocaleString()}</span>}
                      {nda.ipAtOpen && <span>IP (open): {nda.ipAtOpen}</span>}
                    </div>
                  </div>
                  <Link
                    href={`/nda/${nda.token}`}
                    target="_blank"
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
    </div>
  );
}
