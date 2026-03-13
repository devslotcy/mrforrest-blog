/**
 * Admin panel layout - Modern sidebar design (conditionally rendered)
 */

import { Metadata } from 'next';
import SessionProviderWrapper from '@/components/admin/SessionProviderWrapper';
import ConditionalAdminLayout from '@/components/admin/ConditionalAdminLayout';

export const metadata: Metadata = {
  title: 'Admin - MH Forrest',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProviderWrapper>
      <ConditionalAdminLayout>{children}</ConditionalAdminLayout>
    </SessionProviderWrapper>
  );
}
