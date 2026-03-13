/**
 * Database Setup Script
 * Creates database and runs initial migrations
 */

import mysql from 'mysql2/promise';
import fs from 'fs/promises';
import path from 'path';

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'mhforrest_dev';
const DB_PASSWORD = process.env.DB_PASSWORD || 'onedeV1511pq';
const DB_NAME = process.env.DB_NAME || 'mhforrest_db';

async function setupDatabase() {
  console.log('🚀 Setting up MySQL database...\n');

  let connection;

  try {
    // Connect to MySQL (without database)
    console.log('🔌 Connecting to MySQL server...');
    connection = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
    });
    console.log('✅ Connected to MySQL\n');

    // Create database if it doesn't exist
    console.log(`📦 Creating database: ${DB_NAME}...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log('✅ Database created or already exists\n');

    // Use the database
    await connection.query(`USE \`${DB_NAME}\``);

    // Read and execute SQL migration file
    console.log('📋 Running SQL migrations...');
    const sqlFile = path.join(process.cwd(), 'drizzle', '0000_elite_vampiro.sql');
    const sql = await fs.readFile(sqlFile, 'utf-8');

    // Split by statement-breakpoint and execute each statement
    const statements = sql
      .split('--> statement-breakpoint')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    for (const statement of statements) {
      if (statement && !statement.startsWith('--')) {
        await connection.query(statement);
      }
    }

    console.log('✅ Migrations executed successfully\n');

    // Verify tables
    console.log('🔍 Verifying tables...');
    const [tables] = await connection.query('SHOW TABLES');
    console.log('✅ Tables created:');
    console.log(tables);

    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('   1. Run: npx tsx scripts/migrate-json-to-mysql.ts');
    console.log('   2. Test the application');
    console.log('   3. Backup JSON files and remove them\n');

  } catch (error) {
    console.error('\n❌ Database setup failed:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

setupDatabase();
