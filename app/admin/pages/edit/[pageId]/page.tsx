/**
 * Admin: Edit static page content with Modern Editor
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { StaticPageContent } from '@/lib/types';
import PageEditor from '@/components/admin/PageEditor';

interface PageProps {
  params: Promise<{ pageId: string }>;
}

const pageConfigs: Record<string, { name: string; fields: { key: string; label: string; type: 'text' | 'textarea' }[] }> = {
  home: {
    name: 'Home',
    fields: [
      { key: 'intro', label: 'Intro Text', type: 'textarea' },
    ],
  },
  about: {
    name: 'About',
    fields: [
      { key: 'main', label: 'Main Content', type: 'textarea' },
    ],
  },
  domains: {
    name: 'Domains',
    fields: [
      { key: 'main', label: 'Main Content', type: 'textarea' },
    ],
  },
  itza: {
    name: 'ITZA',
    fields: [
      { key: 'main', label: 'Main Content', type: 'textarea' },
    ],
  },
  contact: {
    name: 'Contact',
    fields: [
      { key: 'intro', label: 'Intro Text', type: 'textarea' },
      { key: 'email', label: 'Email Address', type: 'text' },
    ],
  },
};

export default function EditPageContent({ params }: PageProps) {
  const router = useRouter();
  const [pageId, setPageId] = useState<string>('');
  const [sections, setSections] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadParams() {
      const resolvedParams = await params;
      setPageId(resolvedParams.pageId);
      loadPageContent(resolvedParams.pageId);
    }
    loadParams();
  }, [params]);

  async function loadPageContent(id: string) {
    try {
      const response = await fetch(`/api/admin/pages/${id}`);
      if (!response.ok) throw new Error('Failed to load');

      const data: StaticPageContent = await response.json();
      setSections(data.sections || {});
    } catch (err) {
      setError('Failed to load page content');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsSaving(true);

    try {
      const response = await fetch(`/api/admin/pages/${pageId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sections }),
      });

      if (!response.ok) throw new Error('Failed to save');

      router.push('/admin/pages');
      router.refresh();
    } catch (err) {
      setError('Failed to save. Please try again.');
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center text-neutral-500">Loading...</div>
      </div>
    );
  }

  const config = pageConfigs[pageId];

  if (!config) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center text-red-600">Invalid page</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-medium tracking-tight">
                  Edit {config.name} Page
                </h1>
                <p className="mt-1 text-sm text-neutral-600">
                  Use the modern editor below with live preview, rich text formatting, and content templates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => router.back()}
                className="px-4 py-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                ← Back
              </button>
            </div>
          </div>

          {/* Editor Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white border border-neutral-200 rounded-lg p-6">
              <div className="space-y-8">
                {config.fields.map((field) => (
                  <div key={field.key}>
                    {field.type === 'textarea' ? (
                      <PageEditor
                        fieldKey={field.key}
                        label={field.label}
                        value={sections[field.key] || ''}
                        onChange={(value) => setSections({ ...sections, [field.key]: value })}
                      />
                    ) : (
                      <div>
                        <label htmlFor={field.key} className="block text-sm font-medium mb-2">
                          {field.label}
                        </label>
                        <input
                          id={field.key}
                          type="text"
                          value={sections[field.key] || ''}
                          onChange={(e) => setSections({ ...sections, [field.key]: e.target.value })}
                          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Save Actions */}
            <div className="bg-white border border-neutral-200 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-neutral-600">
                  {isSaving ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Saving changes...
                    </span>
                  ) : (
                    'Make sure to save your changes before leaving'
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => router.back()}
                    disabled={isSaving}
                    className="px-5 py-2.5 border border-neutral-300 rounded-lg text-sm font-medium hover:bg-neutral-50 transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="bg-neutral-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors disabled:opacity-50 shadow-sm"
                  >
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
