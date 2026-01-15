/**
 * Admin: Thinking texts list
 */

import Link from 'next/link';
import { getAllThinkingTexts } from '@/lib/storage';

export default async function AdminThinkingPage() {
  const texts = await getAllThinkingTexts();

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-medium tracking-tight">
            Thinking / Writing
          </h1>
          <Link
            href="/admin/thinking/new"
            className="bg-neutral-900 text-white px-4 py-2 rounded-md text-sm hover:bg-neutral-800 transition-colors"
          >
            Create New Text
          </Link>
        </div>

        {texts.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-lg p-12 text-center">
            <p className="text-neutral-500">No texts yet. Create your first one.</p>
          </div>
        ) : (
          <div className="bg-white border border-neutral-200 rounded-lg divide-y divide-neutral-200">
            {texts.map((text) => (
              <div key={text.id} className="p-6 hover:bg-neutral-50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <Link
                      href={`/admin/thinking/edit/${text.id}`}
                      className="font-medium hover:text-neutral-600 transition-colors"
                    >
                      {text.title}
                    </Link>
                    <p className="text-sm text-neutral-600 line-clamp-2">
                      {text.summary}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-neutral-500">
                      <span>Slug: {text.slug}</span>
                      <span>Order: {text.order}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/thinking/${text.slug}`}
                      target="_blank"
                      className="text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/thinking/edit/${text.id}`}
                      className="text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
