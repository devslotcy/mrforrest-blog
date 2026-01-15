/**
 * Admin: Edit thinking text
 */

import { notFound } from 'next/navigation';
import { getThinkingTextById } from '@/lib/storage';
import ThinkingForm from '@/components/admin/ThinkingForm';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditThinkingPage({ params }: PageProps) {
  const { id } = await params;
  const text = await getThinkingTextById(id);

  if (!text) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">
            Edit Text
          </h1>
        </div>

        <div className="bg-white border border-neutral-200 rounded-lg p-8">
          <ThinkingForm mode="edit" initialData={text} />
        </div>
      </div>
    </div>
  );
}
