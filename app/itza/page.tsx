/**
 * ITZA page
 */

import { getPageContent } from '@/lib/storage';

export default async function ItzaPage() {
  const content = await getPageContent('itza');

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <h1 className="text-4xl font-medium tracking-tight">
          ITZA
        </h1>

        <div className="prose prose-neutral max-w-none">
          {content?.sections.main ? (
            <div dangerouslySetInnerHTML={{ __html: content.sections.main }} />
          ) : (
            <div className="space-y-4 text-neutral-600 leading-relaxed">
              <p>
                ITZA represents a specific execution layer within the broader
                MH Forrest operational framework.
              </p>
              <p>
                Focused on systematic capability development and strategic implementation.
              </p>
            </div>
          )}
        </div>

        {/* Blocacop Section */}
        <div id="blocacop" className="border-t border-neutral-200 pt-8 space-y-4">
          <h2 className="text-2xl font-medium tracking-tight">
            Blocacop
          </h2>
          <div className="prose prose-neutral max-w-none">
            <p className="text-neutral-600 leading-relaxed">
              On-chain IP timestamping and proof-of-priority infrastructure. Placeholder content — full documentation coming soon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
