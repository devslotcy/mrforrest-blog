/**
 * Form component for creating/editing thinking texts
 * Includes automatic SEO suggestions
 */

'use client';

import { useState, useEffect } from 'react';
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

// Generate automatic SEO title from title
function generateSeoTitle(title: string): string {
  if (!title) return '';
  // Keep it under 60 chars, add brand if space
  const maxLength = 60;
  const brand = ' | MH Forrest';
  if (title.length + brand.length <= maxLength) {
    return title + brand;
  }
  return title.slice(0, maxLength);
}

// Generate automatic SEO description from summary
function generateSeoDescription(summary: string): string {
  if (!summary) return '';
  // Keep it under 160 chars
  const maxLength = 160;
  if (summary.length <= maxLength) {
    return summary;
  }
  // Truncate at word boundary
  const truncated = summary.slice(0, maxLength - 3);
  const lastSpace = truncated.lastIndexOf(' ');
  return truncated.slice(0, lastSpace) + '...';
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

  // Auto-generate SEO suggestions when title/summary changes
  const [seoSuggestions, setSeoSuggestions] = useState({
    title: '',
    description: '',
  });

  useEffect(() => {
    setSeoSuggestions({
      title: generateSeoTitle(formData.title),
      description: generateSeoDescription(formData.summary),
    });
  }, [formData.title, formData.summary]);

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

  function applySeoSuggestion(field: 'seoTitle' | 'seoDescription') {
    if (field === 'seoTitle') {
      setFormData((prev) => ({ ...prev, seoTitle: seoSuggestions.title }));
    } else {
      setFormData((prev) => ({ ...prev, seoDescription: seoSuggestions.description }));
    }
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

    // Auto-fill SEO fields if empty before submit
    const dataToSubmit = {
      ...formData,
      seoTitle: formData.seoTitle || seoSuggestions.title,
      seoDescription: formData.seoDescription || seoSuggestions.description,
    };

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
        body: JSON.stringify(dataToSubmit),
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

  // SEO score calculation
  function getSeoScore(): { score: number; tips: string[] } {
    const tips: string[] = [];
    let score = 0;

    // Title checks
    const effectiveTitle = formData.seoTitle || seoSuggestions.title;
    if (effectiveTitle.length >= 30 && effectiveTitle.length <= 60) {
      score += 25;
    } else if (effectiveTitle.length > 0) {
      score += 10;
      tips.push('SEO title should be 30-60 characters');
    } else {
      tips.push('Add an SEO title');
    }

    // Description checks
    const effectiveDesc = formData.seoDescription || seoSuggestions.description;
    if (effectiveDesc.length >= 120 && effectiveDesc.length <= 160) {
      score += 25;
    } else if (effectiveDesc.length > 0) {
      score += 10;
      tips.push('SEO description should be 120-160 characters');
    } else {
      tips.push('Add an SEO description');
    }

    // Image check
    if (formData.image) {
      score += 25;
    } else {
      tips.push('Add a featured image for social sharing');
    }

    // Summary check
    if (formData.summary.length >= 100 && formData.summary.length <= 320) {
      score += 25;
    } else if (formData.summary.length > 0) {
      score += 10;
      tips.push('Summary should be 100-320 characters');
    } else {
      tips.push('Add a summary');
    }

    return { score, tips };
  }

  const seoScore = getSeoScore();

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
          <p className={`text-xs ${formData.summary.length > 320 ? 'text-amber-600' : formData.summary.length > 0 ? 'text-green-600' : 'text-neutral-500'}`}>
            {formData.summary.length}/320 characters
          </p>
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
                JPEG, PNG, or WebP. Max 5MB. Recommended: 1200x630px (for Open Graph)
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

      {/* SEO Section with Auto-suggestions */}
      <div className="border-t border-neutral-200 pt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium">SEO Settings</h3>
          <div className="flex items-center gap-2">
            <div
              className={`text-xs px-2 py-1 rounded-full ${
                seoScore.score >= 75
                  ? 'bg-green-100 text-green-700'
                  : seoScore.score >= 50
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              SEO Score: {seoScore.score}/100
            </div>
          </div>
        </div>

        {seoScore.tips.length > 0 && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
            <p className="text-xs font-medium text-amber-800 mb-1">Tips to improve:</p>
            <ul className="text-xs text-amber-700 space-y-1">
              {seoScore.tips.map((tip, i) => (
                <li key={i}>• {tip}</li>
              ))}
            </ul>
          </div>
        )}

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
              placeholder={seoSuggestions.title}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            />
            <div className="mt-1 flex items-center justify-between">
              <p className={`text-xs ${(formData.seoTitle || seoSuggestions.title).length > 60 ? 'text-red-600' : 'text-neutral-500'}`}>
                {(formData.seoTitle || seoSuggestions.title).length}/60 characters
              </p>
              {!formData.seoTitle && seoSuggestions.title && (
                <button
                  type="button"
                  onClick={() => applySeoSuggestion('seoTitle')}
                  className="text-xs text-blue-600 hover:text-blue-700"
                >
                  Use suggestion
                </button>
              )}
            </div>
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
              placeholder={seoSuggestions.description}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            />
            <div className="mt-1 flex items-center justify-between">
              <p className={`text-xs ${(formData.seoDescription || seoSuggestions.description).length > 160 ? 'text-red-600' : 'text-neutral-500'}`}>
                {(formData.seoDescription || seoSuggestions.description).length}/160 characters
              </p>
              {!formData.seoDescription && seoSuggestions.description && (
                <button
                  type="button"
                  onClick={() => applySeoSuggestion('seoDescription')}
                  className="text-xs text-blue-600 hover:text-blue-700"
                >
                  Use suggestion
                </button>
              )}
            </div>
          </div>

          {/* SEO Preview */}
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-md">
            <p className="text-xs font-medium text-neutral-500 mb-2">Google Search Preview:</p>
            <div className="space-y-1">
              <p className="text-blue-700 text-lg leading-tight truncate">
                {formData.seoTitle || seoSuggestions.title || formData.title || 'Page Title'}
              </p>
              <p className="text-green-700 text-sm">
                mhforrest.com/thinking/{formData.slug || 'your-slug'}
              </p>
              <p className="text-sm text-neutral-600 line-clamp-2">
                {formData.seoDescription || seoSuggestions.description || formData.summary || 'Page description will appear here...'}
              </p>
            </div>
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
