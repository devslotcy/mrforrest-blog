/**
 * API endpoint for setting up 2FA
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { generateTwoFactorSecret } from '@/lib/two-factor';
import { getAdminUser } from '@/lib/storage';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const adminUser = await getAdminUser();

    if (!adminUser || adminUser.email !== session.user.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check if 2FA is already enabled
    if (adminUser.twoFactorEnabled) {
      return NextResponse.json(
        { error: '2FA is already enabled. Disable it first to regenerate.' },
        { status: 400 }
      );
    }

    const twoFactorSetup = await generateTwoFactorSecret(adminUser.email);

    return NextResponse.json({
      qrCodeUrl: twoFactorSetup.qrCodeUrl,
      manualEntryKey: twoFactorSetup.manualEntryKey,
      secret: twoFactorSetup.secret,
    });
  } catch (error) {
    console.error('2FA setup error:', error);
    return NextResponse.json(
      { error: 'Failed to generate 2FA setup' },
      { status: 500 }
    );
  }
}
