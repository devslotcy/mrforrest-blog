/**
 * Modern Admin Sidebar with Navigation
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  HomeIcon,
  DocumentTextIcon,
  DocumentIcon,
  ShieldCheckIcon,
  ArrowRightOnRectangleIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  LockClosedIcon,
  ShareIcon,
  DocumentCheckIcon,
  ArrowUpTrayIcon,
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: HomeIcon },
  { name: 'Thinking Texts', href: '/admin/thinking', icon: DocumentTextIcon },
  { name: 'Pages', href: '/admin/pages', icon: DocumentIcon },
  { name: 'Analytics', href: '/admin/analytics', icon: ChartBarIcon },
];

const blocacopNav = [
  { name: 'BLOCACOP', href: '/admin/blocacop', icon: LockClosedIcon },
  { name: 'Upload Asset', href: '/admin/blocacop/upload', icon: ArrowUpTrayIcon },
  { name: 'Share Tracking', href: '/admin/blocacop/shares', icon: ShareIcon },
  { name: 'NDAs', href: '/admin/blocacop/ndas', icon: DocumentCheckIcon },
];

const settings = [
  { name: '2FA Settings', href: '/admin/two-factor', icon: ShieldCheckIcon },
  { name: 'Site Settings', href: '/admin/settings', icon: Cog6ToothIcon },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === '/admin';
    }
    return pathname.startsWith(href);
  };

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-neutral-900 text-white flex flex-col">
      {/* Logo/Brand */}
      <div className="h-16 flex items-center px-6 border-b border-neutral-800">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-neutral-900 font-bold text-sm">MH</span>
          </div>
          <div>
            <div className="font-semibold text-sm">MH Forrest</div>
            <div className="text-xs text-neutral-400">Admin Panel</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-150
                  ${active
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="pt-6 pb-4">
          <div className="h-px bg-neutral-800"></div>
        </div>

        {/* BLOCACOP */}
        <div className="space-y-1">
          <div className="px-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
            BLOCACOP
          </div>
          {blocacopNav.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href) && !(item.href === '/admin/blocacop' && pathname !== '/admin/blocacop');

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-150
                  ${active
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="pt-6 pb-4">
          <div className="h-px bg-neutral-800"></div>
        </div>

        {/* Settings */}
        <div className="space-y-1">
          <div className="px-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
            Settings
          </div>
          {settings.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-150
                  ${active
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User Actions */}
      <div className="p-4 border-t border-neutral-800">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 px-3 py-2 text-sm text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition mb-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View Public Site
        </Link>

        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-neutral-800 rounded-lg transition"
        >
          <ArrowRightOnRectangleIcon className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
