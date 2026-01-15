/**
 * Contact page - displays professional email only
 */

import { getPageContent } from '@/lib/storage';

export default async function ContactPage() {
  const content = await getPageContent('contact');
  const email = content?.sections.email || 'contact@mhforrest.com';

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <h1 className="text-4xl font-medium tracking-tight">
          Contact
        </h1>

        <div className="space-y-6">
          {content?.sections.intro && (
            <div className="text-neutral-600 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: content.sections.intro }} />
            </div>
          )}

          <div>
            <p className="text-sm text-neutral-500 mb-2">Email</p>
            <a
              href={`mailto:${email}`}
              className="text-lg font-medium hover:text-neutral-600 transition-colors"
            >
              {email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
