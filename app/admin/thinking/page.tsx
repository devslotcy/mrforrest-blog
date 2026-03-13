/**
 * Admin: Thinking texts management
 */

import Link from 'next/link';
import { getAllThinkingTexts } from '@/lib/storage';
import ThinkingTextsTable from '@/components/admin/ThinkingTextsTable';
import { PlusIcon } from '@heroicons/react/24/outline';

export const dynamic = 'force-dynamic';

export default async function AdminThinkingPage() {
  const texts = await getAllThinkingTexts();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Thinking Texts</h1>
          <p className="mt-1 text-sm text-neutral-600">
            Manage your long-form thinking library
          </p>
        </div>
        <Link
          href="/admin/thinking/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition shadow-sm"
        >
          <PlusIcon className="w-4 h-4" />
          Create New Text
        </Link>
      </div>

      {/* Table */}
      <ThinkingTextsTable texts={texts} />
    </div>
  );
}
