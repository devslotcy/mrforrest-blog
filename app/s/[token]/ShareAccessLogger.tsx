'use client';

/**
 * Silently logs share access on page mount.
 */

import { useEffect } from 'react';

export default function ShareAccessLogger({ token }: { token: string }) {
  useEffect(() => {
    fetch(`/api/s/${token}`, { method: 'HEAD' }).catch(() => {});
  }, [token]);

  return null;
}
