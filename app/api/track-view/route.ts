/**
 * API endpoint for tracking page views
 */

import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db/connection';

export async function POST(request: NextRequest) {
  try {
    const { path } = await request.json();

    if (!path) {
      return NextResponse.json({ error: 'Path is required' }, { status: 400 });
    }

    const connection = await pool.getConnection();

    try {
      // Get visitor information
      const referrer = request.headers.get('referer') || null;
      const userAgent = request.headers.get('user-agent') || null;

      // Get IP address (works with proxies too)
      const forwarded = request.headers.get('x-forwarded-for');
      const ipAddress = forwarded ? forwarded.split(',')[0] :
                       request.headers.get('x-real-ip') ||
                       'unknown';

      // Insert page view
      await connection.execute(
        'INSERT INTO page_views (path, referrer, user_agent, ip_address) VALUES (?, ?, ?, ?)',
        [path, referrer, userAgent, ipAddress]
      );

      return NextResponse.json({ success: true });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error tracking view:', error);
    return NextResponse.json({ error: 'Failed to track view' }, { status: 500 });
  }
}
