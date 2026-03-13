'use client';

/**
 * NDA Viewer — tracks open, handles signature, logs download.
 */

import { useState, useEffect } from 'react';
import type { BlocacopNda } from '@/lib/types';
import { DocumentCheckIcon } from '@heroicons/react/24/outline';

export default function NdaViewer({ nda }: { nda: BlocacopNda }) {
  const [signed, setSigned] = useState(!!nda.signedAt);
  const [signatureName, setSignatureName] = useState('');
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState('');
  const [downloaded, setDownloaded] = useState(!!nda.downloadedAt);

  // Log open on mount
  useEffect(() => {
    fetch(`/api/nda/${nda.token}/open`, { method: 'POST' }).catch(() => {});
  }, [nda.token]);

  async function handleSign(e: React.FormEvent) {
    e.preventDefault();
    setSigning(true);
    setError('');

    const res = await fetch(`/api/nda/${nda.token}/sign`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ signatureName }),
    });

    setSigning(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Failed to sign');
      return;
    }

    setSigned(true);
  }

  async function handleDownload() {
    await fetch(`/api/nda/${nda.token}/download`, { method: 'POST' }).catch(() => {});
    setDownloaded(true);

    const blob = new Blob([nda.ndaContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NDA-${nda.disclosingParty}-${nda.receivingParty}.txt`.replace(/\s+/g, '-');
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center">
          <DocumentCheckIcon className="mx-auto w-10 h-10 text-neutral-700 mb-3" />
          <h1 className="text-2xl font-bold text-neutral-900">Non-Disclosure Agreement</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {nda.ndaType === 'mutual' ? 'Mutual' : 'One-Way'} · {nda.jurisdiction}
          </p>
        </div>

        {/* Parties */}
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm px-6 py-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-neutral-500 uppercase tracking-wide">Disclosing Party</p>
              <p className="font-medium text-neutral-900">{nda.disclosingParty}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 uppercase tracking-wide">Receiving Party</p>
              <p className="font-medium text-neutral-900">{nda.receivingParty}</p>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs text-neutral-500 uppercase tracking-wide">Purpose</p>
            <p className="text-sm text-neutral-700">{nda.purpose}</p>
          </div>
        </div>

        {/* NDA Text */}
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm">
          <div className="px-6 py-4 border-b border-neutral-200">
            <h2 className="text-sm font-semibold text-neutral-900">Agreement Text</h2>
          </div>
          <div className="px-6 py-4">
            <pre className="text-xs text-neutral-700 whitespace-pre-wrap font-mono leading-relaxed max-h-96 overflow-y-auto">
              {nda.ndaContent}
            </pre>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-xs text-amber-800">
          <strong>Disclaimer:</strong> This NDA has been generated for reference purposes only and does not constitute legal advice. Please seek independent legal counsel before signing.
        </div>

        {/* Signature */}
        {signed ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center space-y-3">
            <DocumentCheckIcon className="mx-auto w-8 h-8 text-green-600" />
            <p className="font-semibold text-neutral-900">NDA Signed</p>
            <p className="text-sm text-neutral-500">
              Signed on {nda.signedAt ? new Date(nda.signedAt).toUTCString() : new Date().toUTCString()}
            </p>
            <button
              onClick={handleDownload}
              className="mt-2 px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition"
            >
              {downloaded ? 'Download Again' : 'Download Signed Copy'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSign} className="bg-white rounded-xl border border-neutral-200 shadow-sm px-6 py-6 space-y-4">
            <h2 className="text-base font-semibold text-neutral-900">Sign the NDA</h2>
            <p className="text-sm text-neutral-500">
              By typing your full name and clicking Sign, you agree to the terms above.
            </p>
            <input
              type="text"
              value={signatureName}
              onChange={e => setSignatureName(e.target.value)}
              required
              placeholder={`Type your full name: ${nda.receivingParty}`}
              className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={signing || !signatureName}
              className="w-full py-3 bg-neutral-900 text-white font-medium rounded-lg hover:bg-neutral-800 transition disabled:opacity-50"
            >
              {signing ? 'Signing…' : 'I Agree & Sign'}
            </button>
            <p className="text-xs text-neutral-400 text-center">
              Your IP address and the time of signing will be recorded.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
