/**
 * Admin: Edit static page content
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { StaticPageContent } from '@/lib/types';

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
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">
            Edit {config.name} Page
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Edit text content. HTML is supported.
          </p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {config.fields.map((field) => (
              <div key={field.key}>
                <label htmlFor={field.key} className="block text-sm font-medium mb-2">
                  {field.label}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={field.key}
                    value={sections[field.key] || ''}
                    onChange={(e) => setSections({ ...sections, [field.key]: e.target.value })}
                    rows={10}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent font-mono text-sm"
                  />
                ) : (
                  <input
                    id={field.key}
                    type="text"
                    value={sections[field.key] || ''}
                    onChange={(e) => setSections({ ...sections, [field.key]: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
                )}
              </div>
            ))}

            {error && (
              <div className="text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => router.back()}
                disabled={isSaving}
                className="px-4 py-2 border border-neutral-300 rounded-md text-sm hover:bg-neutral-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="bg-neutral-900 text-white px-4 py-2 rounded-md text-sm hover:bg-neutral-800 transition-colors disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
