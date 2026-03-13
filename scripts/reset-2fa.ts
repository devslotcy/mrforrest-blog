/**
 * Emergency script to reset 2FA for admin user
 * Run with: npx tsx scripts/reset-2fa.ts
 */

import { db } from '../lib/db/connection';
import { adminUsers } from '../lib/db/schema';
import { eq } from 'drizzle-orm';

async function reset2FA() {
  try {
    console.log('Resetting 2FA for admin user...');

    const users = await db.select().from(adminUsers).limit(1);

    if (users.length === 0) {
      console.error('No admin user found');
      process.exit(1);
    }

    const user = users[0];
    console.log(`Found admin user: ${user.email}`);
    console.log(`Current 2FA status: ${user.twoFactorEnabled ? 'Enabled' : 'Disabled'}`);

    if (!user.twoFactorEnabled) {
      console.log('2FA is already disabled. Nothing to do.');
      process.exit(0);
    }

    // Disable 2FA
    await db
      .update(adminUsers)
      .set({
        twoFactorSecret: null,
        twoFactorEnabled: false,
      })
      .where(eq(adminUsers.id, user.id));

    console.log('✅ 2FA has been successfully disabled');
    console.log('You can now log in without 2FA and set it up again if needed.');

    process.exit(0);
  } catch (error) {
    console.error('Error resetting 2FA:', error);
    process.exit(1);
  }
}

reset2FA();
