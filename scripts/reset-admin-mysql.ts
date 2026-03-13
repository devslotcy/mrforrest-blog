/**
 * Script to reset admin credentials in MySQL
 * Run with: npx tsx scripts/reset-admin-mysql.ts <email> <password>
 */

import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';
import { config } from 'dotenv';
import { resolve } from 'path';

// Load .env.local for local development, .env.production for production
const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.local';
config({ path: resolve(process.cwd(), envFile) });

const NEW_EMAIL = process.argv[2];
const NEW_PASSWORD = process.argv[3];

async function resetAdminCredentials() {
  let connection;

  try {
    if (!NEW_EMAIL || !NEW_PASSWORD) {
      console.error('❌ Error: Email and password are required');
      console.log('Usage: npx tsx scripts/reset-admin-mysql.ts <email> <password>');
      process.exit(1);
    }

    console.log('🔄 Connecting to MySQL database...');

    // Create database connection
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    console.log('✅ Connected to database');

    // Hash the new password
    console.log('🔐 Hashing password...');
    const passwordHash = await bcrypt.hash(NEW_PASSWORD, 10);
    console.log('✅ Password hashed successfully');

    // Check if user exists
    const [rows]: any = await connection.execute(
      'SELECT id, email FROM admin_users WHERE email = ?',
      [NEW_EMAIL]
    );

    if (rows.length > 0) {
      // Update existing user
      console.log('📝 Updating existing admin user...');
      await connection.execute(
        'UPDATE admin_users SET password_hash = ?, two_factor_enabled = 0, two_factor_secret = NULL WHERE email = ?',
        [passwordHash, NEW_EMAIL]
      );
      console.log('✅ Admin credentials updated successfully!');
    } else {
      // Create new admin user
      console.log('📝 Creating new admin user...');
      const userId = crypto.randomUUID();
      await connection.execute(
        'INSERT INTO admin_users (id, email, password_hash, two_factor_enabled) VALUES (?, ?, ?, 0)',
        [userId, NEW_EMAIL, passwordHash]
      );
      console.log('✅ Admin user created successfully!');
    }

    console.log('\n✅ SUCCESS!');
    console.log(`   Email: ${NEW_EMAIL}`);
    console.log(`   Password: ${NEW_PASSWORD}`);
    console.log('   2FA: Disabled');
    console.log('\n🎉 You can now login with these credentials!');

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

resetAdminCredentials();
