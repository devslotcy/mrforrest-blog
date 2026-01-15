/**
 * Admin dashboard - redirects to thinking management
 */

import { redirect } from 'next/navigation';

export default function AdminPage() {
  redirect('/admin/thinking');
}
