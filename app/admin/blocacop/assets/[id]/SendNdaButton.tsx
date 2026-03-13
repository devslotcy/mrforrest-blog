'use client';

import { useState } from 'react';
import { DocumentCheckIcon } from '@heroicons/react/24/outline';
import type { NdaType } from '@/lib/types';

const JURISDICTIONS = [
  'England and Wales',
  'Scotland',
  'Northern Ireland',
  'United States',
  'European Union',
  'Other',
];

export default function SendNdaButton({ assetId, assetTitle }: { assetId: string; assetTitle: string }) {
  const [open, setOpen] = useState(false);
  const [ndaType, setNdaType] = useState<NdaType>('one-way');
  const [jurisdiction, setJurisdiction] = useState('England and Wales');
  const [disclosingParty, setDisclosingParty] = useState('');
  const [receivingParty, setReceivingParty] = useState('');
  const [receivingEmail, setReceivingEmail] = useState('');
  const [purpose, setPurpose] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/blocacop/nda', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        assetId,
        ndaType,
        jurisdiction,
        disclosingParty,
        receivingParty,
        receivingEmail,
        purpose,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || 'Failed to send NDA');
      return;
    }

    setSuccess(true);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center justify-center gap-2 w-full py-3 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition"
      >
        <DocumentCheckIcon className="w-5 h-5" />
        Send NDA
      </button>
    );
  }

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 space-y-2">
        <p className="text-sm font-medium text-green-900">NDA sent successfully</p>
        <p className="text-xs text-green-700">The recipient will receive an email with a tracked link to review and sign.</p>
        <button
          onClick={() => { setSuccess(false); setOpen(false); }}
          className="text-sm text-neutral-500 hover:text-neutral-700"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-3">
      <p className="text-sm font-semibold text-neutral-900">Send NDA for: {assetTitle}</p>

      <div className="grid grid-cols-2 gap-2">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="radio" value="one-way" checked={ndaType === 'one-way'} onChange={() => setNdaType('one-way')} />
          One-way
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="radio" value="mutual" checked={ndaType === 'mutual'} onChange={() => setNdaType('mutual')} />
          Mutual
        </label>
      </div>

      <select
        value={jurisdiction}
        onChange={e => setJurisdiction(e.target.value)}
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
      >
        {JURISDICTIONS.map(j => <option key={j} value={j}>{j}</option>)}
      </select>

      <input
        type="text"
        value={disclosingParty}
        onChange={e => setDisclosingParty(e.target.value)}
        required
        placeholder="Disclosing party (your name / company)"
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
      />
      <input
        type="text"
        value={receivingParty}
        onChange={e => setReceivingParty(e.target.value)}
        required
        placeholder="Receiving party name"
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
      />
      <input
        type="email"
        value={receivingEmail}
        onChange={e => setReceivingEmail(e.target.value)}
        required
        placeholder="Receiving party email"
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
      />
      <textarea
        value={purpose}
        onChange={e => setPurpose(e.target.value)}
        required
        placeholder="Purpose of disclosure"
        rows={2}
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm resize-none"
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="flex-1 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition disabled:opacity-50">
          {loading ? 'Sending…' : 'Send NDA'}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border border-neutral-300 text-sm rounded-lg hover:bg-neutral-50 transition">
          Cancel
        </button>
      </div>
    </form>
  );
}
