/**
 * Admin Dashboard - Overview and Statistics
 */

import { getAllThinkingTexts, getPublishedThinkingTexts } from '@/lib/storage';
import Link from 'next/link';
import {
  DocumentTextIcon,
  EyeIcon,
  EyeSlashIcon,
  StarIcon,
} from '@heroicons/react/24/outline';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const allTexts = await getAllThinkingTexts();
  const publishedTexts = await getPublishedThinkingTexts();
  const draftTexts = allTexts.filter(t => !t.published);
  const featuredTexts = allTexts.filter(t => t.featuredOnHomepage);

  const stats = [
    {
      name: 'Total Texts',
      value: allTexts.length,
      icon: DocumentTextIcon,
      color: 'bg-blue-500',
      href: '/admin/thinking',
    },
    {
      name: 'Published',
      value: publishedTexts.length,
      icon: EyeIcon,
      color: 'bg-green-500',
      href: '/admin/thinking',
    },
    {
      name: 'Drafts',
      value: draftTexts.length,
      icon: EyeSlashIcon,
      color: 'bg-yellow-500',
      href: '/admin/thinking',
    },
    {
      name: 'Featured',
      value: featuredTexts.length,
      icon: StarIcon,
      color: 'bg-purple-500',
      href: '/admin/thinking',
    },
  ];

  // Get recent texts
  const recentTexts = allTexts
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
        <p className="mt-2 text-neutral-600">Welcome to your admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.name}
              href={stat.href}
              className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-neutral-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} rounded-lg p-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Recent Texts</h2>
        </div>
        <div className="divide-y divide-neutral-200">
          {recentTexts.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <DocumentTextIcon className="mx-auto h-12 w-12 text-neutral-400" />
              <p className="mt-4 text-sm text-neutral-600">No texts yet</p>
              <Link
                href="/admin/thinking/new"
                className="mt-4 inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition"
              >
                Create your first text
              </Link>
            </div>
          ) : (
            recentTexts.map((text) => (
              <Link
                key={text.id}
                href={`/admin/thinking/edit/${text.id}`}
                className="px-6 py-4 hover:bg-neutral-50 transition block"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-neutral-900 truncate">
                        {text.title}
                      </h3>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          text.published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {text.published ? 'Published' : 'Draft'}
                      </span>
                      {text.featuredOnHomepage && (
                        <StarIcon className="w-4 h-4 text-purple-500" />
                      )}
                    </div>
                    <p className="mt-1 text-sm text-neutral-600 line-clamp-1">
                      {text.summary}
                    </p>
                    <div className="mt-2 flex items-center gap-4 text-xs text-neutral-500">
                      <span className="inline-flex items-center">
                        <span className="px-2 py-0.5 bg-neutral-100 rounded">
                          {text.lens}
                        </span>
                      </span>
                      <span>
                        Updated {new Date(text.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/thinking/new"
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white hover:from-blue-600 hover:to-blue-700 transition"
        >
          <DocumentTextIcon className="w-8 h-8 mb-3" />
          <h3 className="text-lg font-semibold">Create New Text</h3>
          <p className="mt-1 text-sm text-blue-100">
            Write a new thinking text for your library
          </p>
        </Link>

        <Link
          href="/admin/pages"
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white hover:from-purple-600 hover:to-purple-700 transition"
        >
          <svg className="w-8 h-8 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <h3 className="text-lg font-semibold">Edit Pages</h3>
          <p className="mt-1 text-sm text-purple-100">
            Update content on your static pages
          </p>
        </Link>
      </div>
    </div>
  );
}
