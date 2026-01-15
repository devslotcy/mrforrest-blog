/**
 * About page
 */

import { getPageContent } from '@/lib/storage';

export default async function AboutPage() {
  const content = await getPageContent('about');

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <h1 className="text-4xl font-medium tracking-tight">
          About MH Forrest
        </h1>

        <div className="prose prose-neutral max-w-none">
          {content?.sections.main ? (
            <div dangerouslySetInnerHTML={{ __html: content.sections.main }} />
          ) : (
            <div className="space-y-4 text-neutral-600 leading-relaxed">
              <p>
                MH Forrest operates across multiple domains, bringing structured thinking
                and systematic execution to complex problems.
              </p>
              <p>
                This portal serves as a map of ongoing work and a library of developed ideas.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
