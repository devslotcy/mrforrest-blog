/**
 * Page View Tracker - Tracks page views for analytics
 */

'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Don't track admin pages
    if (pathname.startsWith('/admin')) {
      return;
    }

    // Track the page view
    const trackView = async () => {
      try {
        await fetch('/api/track-view', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            path: pathname,
          }),
        });
      } catch (error) {
        // Silent fail - don't block page load
        console.error('Failed to track view:', error);
      }
    };

    trackView();
  }, [pathname]);

  return null; // This component doesn't render anything
}
