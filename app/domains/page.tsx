/**
 * Domains / Roles page
 */

import { getPageContent } from '@/lib/storage';

export default async function DomainsPage() {
  const content = await getPageContent('domains');

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-medium tracking-tight">
            Domains
          </h1>
          <p className="text-base text-neutral-600">
            Five recurring lenses through which a single body of work is expressed.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none">
          {content?.sections.main ? (
            <div dangerouslySetInnerHTML={{ __html: content.sections.main }} />
          ) : (
            <div className="space-y-6 text-neutral-600 leading-relaxed">
              <p>
                MH Forrest operates across several distinct but interconnected domains.
                Each represents a different execution layer, united by common principles
                of systematic thinking and long-term capability building.
              </p>
              <div className="space-y-4 mt-8">
                <div>
                  <h3 className="font-medium text-neutral-900 mb-1">Strategy & Systems</h3>
                  <p className="text-sm">
                    Long-term strategic planning and system design across organizations.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-neutral-900 mb-1">Technology & AI</h3>
                  <p className="text-sm">
                    Applied AI development, infrastructure design, and technical architecture.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-neutral-900 mb-1">Research & Writing</h3>
                  <p className="text-sm">
                    Long-form thinking on systems, technology, and strategic execution.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
