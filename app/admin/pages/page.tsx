/**
 * Admin: Edit static page content
 */

import Link from 'next/link';

const pages = [
  { id: 'home', name: 'Home', description: 'Portal intro text' },
  { id: 'about', name: 'About', description: 'About MH Forrest' },
  { id: 'domains', name: 'Domains', description: 'Domains and roles description' },
  { id: 'itza', name: 'ITZA', description: 'ITZA information' },
  { id: 'contact', name: 'Contact', description: 'Contact page content' },
] as const;

export default function AdminPagesPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">
            Static Pages
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Edit content for static pages. Structure is locked, only text is editable.
          </p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-lg divide-y divide-neutral-200">
          {pages.map((page) => (
            <div key={page.id} className="p-6 hover:bg-neutral-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h3 className="font-medium">{page.name}</h3>
                  <p className="text-sm text-neutral-600">{page.description}</p>
                </div>
                <Link
                  href={`/admin/pages/edit/${page.id}`}
                  className="text-sm text-neutral-600 hover:text-neutral-900"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
