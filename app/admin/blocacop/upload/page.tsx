'use client';

/**
 * BLOCACOP Upload Page
 * Upload any file — hashed, timestamped, and sealed on submit.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon, ArrowUpTrayIcon, LockClosedIcon } from '@heroicons/react/24/outline';
import type { AssetType } from '@/lib/types';

const ASSET_TYPES: { value: AssetType; label: string }[] = [
  { value: 'manuscript', label: 'Manuscript' },
  { value: 'lyrics', label: 'Lyrics' },
  { value: 'poetry', label: 'Poetry' },
  { value: 'melody', label: 'Melody / Audio' },
  { value: 'image', label: 'Image / Artwork' },
  { value: 'artwork', label: 'Visual Art' },
  { value: 'product_design', label: 'Product Design' },
  { value: 'game_concept', label: 'Game Concept' },
  { value: 'tv_format', label: 'TV Format' },
  { value: 'patent_draft', label: 'Patent Draft' },
  { value: 'architectural_concept', label: 'Architectural Concept' },
  { value: 'other', label: 'Other' },
];

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [assetType, setAssetType] = useState<AssetType>('manuscript');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ sha256Hash: string; sealedAt: string; id: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('authorName', authorName);
    formData.append('assetType', assetType);
    formData.append('description', description);

    try {
      const res = await fetch('/api/blocacop/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Upload failed');
        return;
      }

      setResult({
        sha256Hash: data.asset.sha256Hash,
        sealedAt: data.asset.sealedAt,
        id: data.asset.id,
      });
    } catch {
      setError('Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
          <LockClosedIcon className="mx-auto w-12 h-12 text-green-600 mb-4" />
          <h2 className="text-2xl font-bold text-neutral-900">Asset Sealed</h2>
          <p className="mt-2 text-neutral-600">Your file has been hashed, timestamped, and sealed.</p>

          <div className="mt-6 bg-white rounded-lg border border-green-200 p-4 text-left space-y-3">
            <div>
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">SHA-256 Hash</p>
              <p className="mt-1 text-sm font-mono text-neutral-900 break-all">{result.sha256Hash}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">Sealed At</p>
              <p className="mt-1 text-sm text-neutral-900">{new Date(result.sealedAt).toUTCString()}</p>
            </div>
          </div>

          <div className="mt-6 flex gap-3 justify-center">
            <Link
              href={`/admin/blocacop/assets/${result.id}`}
              className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition"
            >
              View Asset
            </Link>
            <button
              onClick={() => {
                setResult(null);
                setFile(null);
                setTitle('');
                setAuthorName('');
                setDescription('');
              }}
              className="px-4 py-2 border border-neutral-300 text-sm font-medium rounded-lg hover:bg-neutral-50 transition"
            >
              Upload Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/blocacop"
          className="p-2 rounded-lg hover:bg-neutral-100 transition"
        >
          <ArrowLeftIcon className="w-5 h-5 text-neutral-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Upload Asset</h1>
          <p className="mt-1 text-neutral-600">All uploads are SHA-256 hashed, timestamped, and sealed.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 space-y-6">

        {/* File drop zone */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">File</label>
          <div
            className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center hover:border-neutral-400 transition cursor-pointer"
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <ArrowUpTrayIcon className="mx-auto w-8 h-8 text-neutral-400 mb-2" />
            {file ? (
              <div>
                <p className="text-sm font-medium text-neutral-900">{file.name}</p>
                <p className="text-xs text-neutral-500 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            ) : (
              <div>
                <p className="text-sm text-neutral-600">Click to select any file</p>
                <p className="text-xs text-neutral-400 mt-1">Manuscripts, images, audio, ZIP bundles — any format</p>
              </div>
            )}
            <input
              id="file-input"
              type="file"
              className="hidden"
              onChange={e => setFile(e.target.files?.[0] || null)}
            />
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            placeholder="e.g. The Great Novel — Draft 1"
            className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          />
        </div>

        {/* Author */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">Author / Creator Name</label>
          <input
            type="text"
            value={authorName}
            onChange={e => setAuthorName(e.target.value)}
            required
            placeholder="Full legal name"
            className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          />
        </div>

        {/* Asset Type */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">Asset Type</label>
          <select
            value={assetType}
            onChange={e => setAssetType(e.target.value as AssetType)}
            className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          >
            {ASSET_TYPES.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">Description <span className="text-neutral-400">(optional)</span></label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            placeholder="Brief description of the work"
            className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent resize-none"
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="flex items-center gap-2 text-xs text-neutral-500 bg-neutral-50 rounded-lg px-4 py-3">
          <LockClosedIcon className="w-4 h-4 shrink-0" />
          <span>Once uploaded, this record is sealed and cannot be altered. A SHA-256 hash and timestamp will be recorded.</span>
        </div>

        <button
          type="submit"
          disabled={!file || !title || !authorName || loading}
          className="w-full py-3 bg-neutral-900 text-white font-medium rounded-lg hover:bg-neutral-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Hashing & Sealing…' : 'Upload & Seal Asset'}
        </button>
      </form>
    </div>
  );
}
