/**
 * Setup script to initialize admin user
 * Run with: npm run setup-admin
 */

import { initializeAdminUser } from '../lib/auth';

const email = process.env.ADMIN_EMAIL || 'admin@mhforrest.com';
const password = process.env.ADMIN_PASSWORD || 'changeme';

async function setup() {
  try {
    await initializeAdminUser(email, password);
    console.log('\nAdmin user setup complete!');
    console.log(`Email: ${email}`);
    console.log('Password: [as configured in .env.local]');
    console.log('\nPlease change the password after first login.');
  } catch (error) {
    console.error('Setup failed:', error);
    process.exit(1);
  }
}

setup();
