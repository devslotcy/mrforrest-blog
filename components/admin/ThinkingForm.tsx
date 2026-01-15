/**
 * Form component for creating/editing thinking texts
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ThinkingText, Lens } from '@/lib/types';
import { slugify } from '@/lib/utils';

const LENSES: Lens[] = [
  'Off-Grid Entrepreneur',
  'Mr AI',
  'Intelligent Idealism',
  'The Meaning of Life',
  'ITZA',
];

interface ThinkingFormProps {
  initialData?: ThinkingText;
  mode: 'create' | 'edit';
}

export default function ThinkingForm({ initialData, mode }: ThinkingFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    lens: initialData?.lens || LENSES[0],
    summary: initialData?.summary || '',
    body: initialData?.body || '',
    image: initialData?.image || '',
    published: initialData?.published ?? false,
    featuredOnHomepage: initialData?.featuredOnHomepage ?? false,
    featuredOrder: initialData?.featuredOrder || 0,
    seoTitle: initialData?.seoTitle || '',
    seoDescription: initialData?.seoDescription || '',
    order: initialData?.order || 0,
  });

  function handleTitleChange(title: string) {
    setFormData((prev) => ({
      ...prev,
      title,
      slug: prev.slug || slugify(title),
    }));
  }

  function handleSlugChange(slug: string) {
    setFormData((prev) => ({
      ...prev,
      slug: slugify(slug),
    }));
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError('Only JPEG, PNG, and WebP images are allowed.');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB.');
      return;
    }

    setIsUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Upload failed');
      }

      const data = await response.json();
      setFormData((prev) => ({
        ...prev,
        image: data.url,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  }

  function handleRemoveImage() {
    setFormData((prev) => ({
      ...prev,
      image: '',
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const url = mode === 'create'
        ? '/api/admin/thinking'
        : `/api/admin/thinking/${initialData?.id}`;

      const method = mode === 'create' ? 'POST' : 'PATCH';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to save');
      }

      router.push('/admin/thinking');
      router.refresh();
    } catch (err) {
      setError('Failed to save. Please try again.');
      setIsLoading(false);
    }
  }

  async function handleDelete() {
    if (!initialData || mode !== 'edit') return;

    if (!confirm('Are you sure you want to delete this text? This cannot be undone.')) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`/api/admin/thinking/${initialData.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete');
      }

      router.push('/admin/thinking');
      router.refresh();
    } catch (err) {
      setError('Failed to delete. Please try again.');
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={formData.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          required
          className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
        />
      </div>

      <div>
        <label htmlFor="slug" className="block text-sm font-medium mb-2">
          Slug
        </label>
        <input
          id="slug"
          type="text"
          value={formData.slug}
          onChange={(e) => handleSlugChange(e.target.value)}
          required
          className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent font-mono text-sm"
        />
        <p className="mt-1 text-xs text-neutral-500">
          URL: /thinking/{formData.slug}
        </p>
      </div>

      <div>
        <label htmlFor="lens" className="block text-sm font-medium mb-2">
          Lens <span className="text-red-600">*</span>
        </label>
        <select
          id="lens"
          value={formData.lens}
          onChange={(e) => setFormData({ ...formData, lens: e.target.value as Lens })}
          required
          className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
        >
          {LENSES.map((lens) => (
            <option key={lens} value={lens}>
              {lens}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-neutral-500">
          Select the perspective/category for this text
        </p>
      </div>

      <div>
        <label htmlFor="summary" className="block text-sm font-medium mb-2">
          Summary
        </label>
        <textarea
          id="summary"
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
          required
          rows={3}
          className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
        />
        <div className="mt-2 space-y-1">
          <p className="text-xs text-neutral-600">
            <strong>Summary:</strong> 1–2 neutral sentences only (240–320 chars recommended).
          </p>
          <p className="text-xs text-neutral-600">
            No marketing, no hooks, no calls-to-action.
          </p>
          <p className="text-xs text-neutral-600">
            Purpose: clean excerpt for homepage cards + SEO fallback.
          </p>
          {formData.summary.length > 320 && (
            <p className="text-xs text-amber-600">
              ⚠ Summary is {formData.summary.length} characters (recommended: 240–320)
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-medium mb-2">
          Featured Image (Optional)
        </label>
        <div className="space-y-3">
          {formData.image ? (
            <div className="relative inline-block">
              <img
                src={formData.image}
                alt="Preview"
                className="max-w-md rounded-lg border border-neutral-200"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 transition-colors"
              >
                Remove
              </button>
            </div>
          ) : (
            <div>
              <input
                type="file"
                id="image"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={isUploading}
                className="block w-full text-sm text-neutral-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-neutral-900 file:text-white hover:file:bg-neutral-800 file:cursor-pointer disabled:opacity-50"
              />
              <p className="mt-1 text-xs text-neutral-500">
                JPEG, PNG, or WebP. Max 5MB. Recommended: 1200x630px
              </p>
              {isUploading && (
                <p className="mt-2 text-sm text-neutral-600">Uploading...</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="body" className="block text-sm font-medium mb-2">
          Body (Markdown)
        </label>
        <textarea
          id="body"
          value={formData.body}
          onChange={(e) => setFormData({ ...formData, body: e.target.value })}
          required
          rows={20}
          className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent font-mono text-sm"
        />
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h3 className="text-sm font-medium mb-4">SEO Settings (Optional)</h3>

        <div className="space-y-4">
          <div>
            <label htmlFor="seoTitle" className="block text-sm font-medium mb-2">
              SEO Title
            </label>
            <input
              id="seoTitle"
              type="text"
              value={formData.seoTitle}
              onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
              maxLength={60}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-neutral-500">
              If empty, will use the title. Max 60 characters.
            </p>
          </div>

          <div>
            <label htmlFor="seoDescription" className="block text-sm font-medium mb-2">
              SEO Description
            </label>
            <textarea
              id="seoDescription"
              value={formData.seoDescription}
              onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
              maxLength={160}
              rows={3}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-neutral-500">
              If empty, will use the summary. Max 160 characters.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h3 className="text-sm font-medium mb-4">Publishing</h3>

        <div className="space-y-4">
          <div className="flex items-center">
            <input
              id="published"
              type="checkbox"
              checked={formData.published}
              onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
              className="h-4 w-4 text-neutral-900 focus:ring-neutral-900 border-neutral-300 rounded"
            />
            <label htmlFor="published" className="ml-2 block text-sm">
              Published <span className="text-neutral-500">(visible on public site)</span>
            </label>
          </div>

          <div className="flex items-center">
            <input
              id="featuredOnHomepage"
              type="checkbox"
              checked={formData.featuredOnHomepage}
              onChange={(e) => setFormData({ ...formData, featuredOnHomepage: e.target.checked })}
              className="h-4 w-4 text-neutral-900 focus:ring-neutral-900 border-neutral-300 rounded"
            />
            <label htmlFor="featuredOnHomepage" className="ml-2 block text-sm">
              Featured on Homepage
            </label>
          </div>

          {formData.featuredOnHomepage && (
            <div>
              <label htmlFor="featuredOrder" className="block text-sm font-medium mb-2">
                Featured Order
              </label>
              <input
                id="featuredOrder"
                type="number"
                value={formData.featuredOrder}
                onChange={(e) => setFormData({ ...formData, featuredOrder: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
              />
              <p className="mt-1 text-xs text-neutral-500">
                Lower numbers appear first on homepage (1 = top)
              </p>
            </div>
          )}

          <div>
            <label htmlFor="order" className="block text-sm font-medium mb-2">
              Order
            </label>
            <input
              id="order"
              type="number"
              value={formData.order}
              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-neutral-500">
              Lower numbers appear first
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
        <div>
          {mode === 'edit' && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isLoading}
              className="text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
            >
              Delete
            </button>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            disabled={isLoading}
            className="px-4 py-2 border border-neutral-300 rounded-md text-sm hover:bg-neutral-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-neutral-900 text-white px-4 py-2 rounded-md text-sm hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </form>
  );
}
