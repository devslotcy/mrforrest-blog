/**
 * Public API Route for Site Settings
 * GET: Fetch current settings (public access)
 */

import { NextResponse } from 'next/server';
import { getSiteSettings } from '@/lib/storage';

export async function GET() {
  try {
    const settings = await getSiteSettings();
    return NextResponse.json(settings);
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}
