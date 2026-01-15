/**
 * Admin: Create new thinking text
 */

import ThinkingForm from '@/components/admin/ThinkingForm';

export default function NewThinkingPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">
            Create New Text
          </h1>
        </div>

        <div className="bg-white border border-neutral-200 rounded-lg p-8">
          <ThinkingForm mode="create" />
        </div>
      </div>
    </div>
  );
}
