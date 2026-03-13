'use client';

import { useState } from 'react';
import { ShareIcon } from '@heroicons/react/24/outline';

export default function ShareAssetButton({ assetId, assetTitle }: { assetId: string; assetTitle: string }) {
  const [open, setOpen] = useState(false);
  const [recipientEmail, setRecipientEmail] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [message, setMessage] = useState('');
  const [expiresInDays, setExpiresInDays] = useState('');
  const [loading, setLoading] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/blocacop/share', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        assetId,
        recipientEmail,
        recipientName: recipientName || undefined,
        message: message || undefined,
        expiresInDays: expiresInDays ? Number(expiresInDays) : undefined,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || 'Failed to create share link');
      return;
    }

    setShareUrl(data.shareUrl);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
      >
        <ShareIcon className="w-5 h-5" />
        Create Share Link
      </button>
    );
  }

  if (shareUrl) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
        <p className="text-sm font-medium text-neutral-900">Share link created</p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={shareUrl}
            readOnly
            className="flex-1 px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm font-mono"
          />
          <button
            onClick={() => navigator.clipboard.writeText(shareUrl)}
            className="px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
          >
            Copy
          </button>
        </div>
        <button
          onClick={() => { setShareUrl(''); setOpen(false); setRecipientEmail(''); setRecipientName(''); setMessage(''); setExpiresInDays(''); }}
          className="text-sm text-neutral-500 hover:text-neutral-700"
        >
          Create another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
      <p className="text-sm font-semibold text-neutral-900">Share: {assetTitle}</p>

      <input
        type="email"
        value={recipientEmail}
        onChange={e => setRecipientEmail(e.target.value)}
        required
        placeholder="Recipient email"
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
      />
      <input
        type="text"
        value={recipientName}
        onChange={e => setRecipientName(e.target.value)}
        placeholder="Recipient name (optional)"
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
      />
      <input
        type="number"
        value={expiresInDays}
        onChange={e => setExpiresInDays(e.target.value)}
        placeholder="Expires in days (optional)"
        min="1"
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm"
      />
      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Message (optional)"
        rows={2}
        className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm resize-none"
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="flex-1 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
          {loading ? 'Creating…' : 'Create Link'}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border border-neutral-300 text-sm rounded-lg hover:bg-neutral-50 transition">
          Cancel
        </button>
      </div>
    </form>
  );
}
