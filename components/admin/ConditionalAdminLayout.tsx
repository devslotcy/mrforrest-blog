/**
 * Conditional Admin Layout - Shows sidebar only when NOT on login page
 */

'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import AdminSidebar from './AdminSidebar';

export default function ConditionalAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  // Hide footer on admin pages
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (footer) {
      if (!isLoginPage) {
        footer.style.display = 'none';
      } else {
        footer.style.display = '';
      }
    }

    return () => {
      const footer = document.querySelector('footer');
      if (footer) {
        footer.style.display = '';
      }
    };
  }, [isLoginPage]);

  if (isLoginPage) {
    // Login page - no sidebar
    return <div className="min-h-screen bg-neutral-50">{children}</div>;
  }

  // Other admin pages - with sidebar and sticky footer
  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col ml-64 overflow-y-auto">
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-8 py-8">{children}</div>
        </main>

        {/* Sticky Footer for Admin */}
        <footer className="sticky bottom-0 bg-white border-t border-neutral-200 py-4 px-8 mt-auto">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-neutral-600">
            <p>Admin Panel - MH Forrest</p>
            <p>{new Date().getFullYear()} © All rights reserved</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
