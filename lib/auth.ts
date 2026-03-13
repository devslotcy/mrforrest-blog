/**
 * Authentication utilities
 */

import bcrypt from 'bcryptjs';
import { getAdminUser, createAdminUser } from './storage';
import { AdminUser } from './types';

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function authenticateAdmin(
  email: string,
  password: string,
  twoFactorToken?: string
): Promise<AdminUser | null> {
  const user = await getAdminUser();

  if (!user || user.email !== email) {
    return null;
  }

  const isValid = await verifyPassword(password, user.passwordHash);

  if (!isValid) {
    return null;
  }

  // If 2FA is enabled, require token verification
  if (user.twoFactorEnabled) {
    // If no token provided, return null (will be handled by check-2fa endpoint)
    if (!twoFactorToken) {
      return null;
    }

    // Verify the 2FA token
    const { verifyTwoFactorToken } = await import('./two-factor');
    const is2FAValid = user.twoFactorSecret
      ? verifyTwoFactorToken(twoFactorToken, user.twoFactorSecret)
      : false;

    if (!is2FAValid) {
      return null;
    }
  }

  return user;
}

/**
 * Initialize admin user if none exists
 * Call this during setup with environment variables
 */
export async function initializeAdminUser(email: string, password: string): Promise<void> {
  const existing = await getAdminUser();

  if (existing) {
    console.log('Admin user already exists');
    return;
  }

  const passwordHash = await hashPassword(password);
  const user: AdminUser = {
    id: crypto.randomUUID(),
    email,
    passwordHash,
    twoFactorEnabled: false,
  };

  await createAdminUser(user);
  console.log('Admin user created successfully');
}
