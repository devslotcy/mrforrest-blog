/**
 * Script to update admin credentials
 * Run with: npx tsx scripts/update-admin-credentials.ts
 */

import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import path from 'path';

// Get credentials from environment variables or command line arguments
const NEW_EMAIL = process.env.NEW_ADMIN_EMAIL || process.argv[2];
const NEW_PASSWORD = process.env.NEW_ADMIN_PASSWORD || process.argv[3];

async function updateAdminCredentials() {
  try {
    if (!NEW_EMAIL || !NEW_PASSWORD) {
      console.error('❌ Error: Email and password are required');
      console.log('Usage: npx tsx scripts/update-admin-credentials.ts <email> <password>');
      console.log('   OR: NEW_ADMIN_EMAIL=<email> NEW_ADMIN_PASSWORD=<password> npx tsx scripts/update-admin-credentials.ts');
      process.exit(1);
    }

    console.log('Updating admin credentials...');

    // Hash the new password
    const passwordHash = await bcrypt.hash(NEW_PASSWORD, 10);
    console.log('✅ Password hashed successfully');

    // Read current admin file
    const adminFilePath = path.join(process.cwd(), 'data', 'auth', 'admin.json');
    const adminData = await fs.readFile(adminFilePath, 'utf-8');
    const admin = JSON.parse(adminData);

    // Update credentials
    admin.email = NEW_EMAIL;
    admin.passwordHash = passwordHash;
    admin.twoFactorEnabled = false;
    delete admin.twoFactorSecret;

    // Write updated admin file
    await fs.writeFile(adminFilePath, JSON.stringify(admin, null, 2));

    console.log('✅ Admin credentials updated successfully!');
    console.log(`   Email: ${NEW_EMAIL}`);
    console.log(`   Password: ${NEW_PASSWORD}`);
    console.log('   2FA: Disabled');
    console.log('\nYou can now login with the new credentials.');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating credentials:', error);
    process.exit(1);
  }
}

updateAdminCredentials();
