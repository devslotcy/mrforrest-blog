/**
 * API endpoint to check if user requires 2FA
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/storage';
import { verifyPassword } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const user = await getAdminUser();

    if (!user || user.email !== email) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, user.passwordHash);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if 2FA is enabled
    return NextResponse.json({
      requires2FA: user.twoFactorEnabled || false,
      email: user.email,
    });
  } catch (error) {
    console.error('Check 2FA error:', error);
    return NextResponse.json(
      { error: 'Failed to check 2FA status' },
      { status: 500 }
    );
  }
}
