/**
 * Admin panel header
 */

'use client';

import Link from 'next/link';
import { signOut } from 'next-auth/react';

export default function AdminHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900">
              ← Public Site
            </Link>

            <nav className="flex gap-6 text-sm">
              <Link href="/admin/thinking" className="font-medium hover:text-neutral-600">
                Thinking
              </Link>
              <Link href="/admin/pages" className="font-medium hover:text-neutral-600">
                Pages
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/admin/two-factor"
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              2FA Settings
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
