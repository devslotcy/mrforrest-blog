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

export async function authenticateAdmin(email: string, password: string): Promise<AdminUser | null> {
  const user = await getAdminUser();

  if (!user || user.email !== email) {
    return null;
  }

  const isValid = await verifyPassword(password, user.passwordHash);

  return isValid ? user : null;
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
  };

  await createAdminUser(user);
  console.log('Admin user created successfully');
}
