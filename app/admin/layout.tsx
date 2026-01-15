/**
 * Admin panel layout
 */

import { Metadata } from 'next';
import AdminHeader from '@/components/admin/AdminHeader';

export const metadata: Metadata = {
  title: 'Admin - MH Forrest',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <AdminHeader />
      <main>
        {children}
      </main>
    </div>
  );
}
