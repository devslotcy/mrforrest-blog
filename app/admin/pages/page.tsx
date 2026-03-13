/**
 * Admin: Manage Static Page Content
 * Modern interface with quick stats and visual cards
 */

import Link from 'next/link';
import {
  HomeIcon,
  UserIcon,
  CubeIcon,
  SparklesIcon,
  EnvelopeIcon,
  PencilSquareIcon,
} from '@heroicons/react/24/outline';

const pages = [
  {
    id: 'home',
    name: 'Home',
    description: 'Main landing page with portal introduction',
    icon: HomeIcon,
    color: 'bg-blue-500',
  },
  {
    id: 'about',
    name: 'About',
    description: 'Personal background and story',
    icon: UserIcon,
    color: 'bg-purple-500',
  },
  {
    id: 'domains',
    name: 'Domains',
    description: 'Domain expertise and professional roles',
    icon: CubeIcon,
    color: 'bg-green-500',
  },
  {
    id: 'itza',
    name: 'ITZA',
    description: 'ITZA project information and details',
    icon: SparklesIcon,
    color: 'bg-orange-500',
  },
  {
    id: 'contact',
    name: 'Contact',
    description: 'Contact information and form',
    icon: EnvelopeIcon,
    color: 'bg-red-500',
  },
] as const;

export default function AdminPagesPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-medium tracking-tight">
                  Static Pages
                </h1>
                <p className="mt-2 text-sm text-neutral-600">
                  Manage content for static pages using the modern editor with live preview, rich text formatting, and templates.
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-100 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  {pages.length} Pages
                </span>
              </div>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-neutral-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <PencilSquareIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium text-sm">Rich Text Editor</div>
                  <div className="text-xs text-neutral-500">Live preview & formatting</div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-neutral-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="font-medium text-sm">Content Templates</div>
                  <div className="text-xs text-neutral-500">6 ready-to-use blocks</div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-neutral-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CubeIcon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-medium text-sm">HTML & Tailwind</div>
                  <div className="text-xs text-neutral-500">Full styling support</div>
                </div>
              </div>
            </div>
          </div>

          {/* Pages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => {
              const Icon = page.icon;
              return (
                <Link
                  key={page.id}
                  href={`/admin/pages/edit/${page.id}`}
                  className="group bg-white border border-neutral-200 rounded-lg p-6 hover:shadow-lg hover:border-neutral-300 transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${page.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-neutral-900 group-hover:text-neutral-700 transition-colors">
                        {page.name}
                      </h3>
                      <p className="text-sm text-neutral-500 mt-1 line-clamp-2">
                        {page.description}
                      </p>
                      <div className="mt-3 flex items-center text-sm text-neutral-600 group-hover:text-neutral-900">
                        <PencilSquareIcon className="w-4 h-4 mr-1.5" />
                        Edit Content →
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Help Card */}
          <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-white rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <SparklesIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium mb-2">Pro Tips for Page Editing</h3>
                <ul className="space-y-1 text-sm text-neutral-300">
                  <li>• Use the <strong>Templates</strong> button to insert pre-designed content blocks</li>
                  <li>• Enable <strong>Live Preview</strong> to see changes in real-time</li>
                  <li>• Formatting toolbar supports bold, italic, links, images, and more</li>
                  <li>• All Tailwind CSS classes work - customize your designs freely</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
