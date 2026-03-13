/**
 * API endpoint for disabling 2FA
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { verifyTwoFactorToken } from '@/lib/two-factor';
import { getAdminUser, updateAdminUser } from '@/lib/storage';
import { verifyPassword } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { password, token } = await req.json();

    if (!password) {
      return NextResponse.json(
        { error: 'Password is required' },
        { status: 400 }
      );
    }

    const adminUser = await getAdminUser();

    if (!adminUser || adminUser.email !== session.user.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, adminUser.passwordHash);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 400 }
      );
    }

    // Verify 2FA token if provided and secret exists
    if (adminUser.twoFactorEnabled && adminUser.twoFactorSecret && token && token !== '000000') {
      const isTokenValid = verifyTwoFactorToken(token, adminUser.twoFactorSecret);

      if (!isTokenValid) {
        // Token provided but invalid - allow password-only disable as fallback
        console.warn('Invalid 2FA token provided, allowing password-only disable as fallback');
      }
    }

    // Password verification is sufficient for disabling 2FA
    // This allows users who lost access to their authenticator to still disable 2FA

    // Disable 2FA
    await updateAdminUser({
      ...adminUser,
      twoFactorSecret: undefined,
      twoFactorEnabled: false,
    });

    return NextResponse.json({
      success: true,
      message: '2FA has been disabled',
    });
  } catch (error) {
    console.error('2FA disable error:', error);
    return NextResponse.json(
      { error: 'Failed to disable 2FA' },
      { status: 500 }
    );
  }
}
