/**
 * API endpoint for verifying 2FA token during login
 */

import { NextRequest, NextResponse } from 'next/server';
import { verifyTwoFactorToken } from '@/lib/two-factor';
import { getAdminUser } from '@/lib/storage';

export async function POST(req: NextRequest) {
  try {
    const { email, token } = await req.json();

    if (!email || !token) {
      return NextResponse.json(
        { error: 'Email and token are required' },
        { status: 400 }
      );
    }

    const adminUser = await getAdminUser();

    if (!adminUser || adminUser.email !== email) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    if (!adminUser.twoFactorEnabled || !adminUser.twoFactorSecret) {
      return NextResponse.json(
        { error: '2FA is not enabled for this user' },
        { status: 400 }
      );
    }

    const isValid = verifyTwoFactorToken(token, adminUser.twoFactorSecret);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid verification code' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      verified: true,
    });
  } catch (error) {
    console.error('2FA verification error:', error);
    return NextResponse.json(
      { error: 'Failed to verify 2FA token' },
      { status: 500 }
    );
  }
}
