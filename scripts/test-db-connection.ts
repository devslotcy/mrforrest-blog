/**
 * Test database connection
 * Run with: npx tsx scripts/test-db-connection.ts
 */

import { config } from 'dotenv';
import { resolve } from 'path';
import mysql from 'mysql2/promise';

// Load environment
const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.local';
config({ path: resolve(process.cwd(), envFile) });

async function testConnection() {
  console.log('🔍 Testing database connection...\n');

  const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  };

  console.log('Database Config:');
  console.log('  Host:', dbConfig.host);
  console.log('  User:', dbConfig.user);
  console.log('  Database:', dbConfig.database);
  console.log('  Password:', dbConfig.password ? '***' : 'NOT SET');
  console.log('');

  try {
    const connection = await mysql.createConnection(dbConfig);
    console.log('✅ Connected to database successfully!\n');

    // Test admin_users table
    const [adminRows]: any = await connection.execute('SELECT COUNT(*) as count FROM admin_users');
    console.log('✅ admin_users table:', adminRows[0].count, 'users');

    // Test thinking_texts table
    const [textRows]: any = await connection.execute('SELECT COUNT(*) as count FROM thinking_texts');
    console.log('✅ thinking_texts table:', textRows[0].count, 'texts');

    // Test static_pages table
    const [pageRows]: any = await connection.execute('SELECT COUNT(*) as count FROM static_pages');
    console.log('✅ static_pages table:', pageRows[0].count, 'pages');

    console.log('\n🎉 All checks passed!');

    await connection.end();
  } catch (error) {
    console.error('\n❌ Database connection failed:', error);
    process.exit(1);
  }
}

testConnection();
